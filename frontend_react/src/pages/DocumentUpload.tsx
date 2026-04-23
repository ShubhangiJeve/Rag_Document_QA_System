import React, { useState } from 'react';
import axios from 'axios';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/Card';
import { Button } from '../components/Button';
import Dropzone from '../components/Dropzone';
import { Alert, AlertDescription } from '../components/Alert';
import LoadingSpinner from '../components/LoadingSpinner';
import { Badge } from '../components/Badge';

const DocumentUpload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setUploadStatus(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setUploadStatus({ type: 'error', message: 'Please select a file first.' });
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setIsUploading(true);
    setUploadStatus({ type: 'info', message: 'Uploading and processing document...' });

    try {
      const response = await axios.post('/api/process-document/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setUploadStatus({
        type: 'success',
        message: `Document processed successfully! Created ${response.data.num_chunks} chunks.`,
      });
    } catch (error: any) {
      setUploadStatus({
        type: 'error',
        message: `Error: ${error.response?.data?.detail || error.message}`,
      });
    } finally {
      setIsUploading(false);
    }
  };

  const getFileTypeBadgeVariant = (fileType: string) => {
    switch (fileType.toLowerCase()) {
      case 'pdf':
        return 'destructive';
      case 'txt':
        return 'info';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Upload Document</h1>
      
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Select Document</CardTitle>
        </CardHeader>
        <CardContent>
          <Dropzone onFileSelect={handleFileSelect} />
          
          {file && (
            <div className="mt-4 p-4 bg-gray-100 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-gray-700">
                  <span className="font-medium">Selected file:</span> {file.name}
                </p>
                <p className="text-gray-600 text-sm">
                  Size: {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <div className="mt-2 sm:mt-0">
                <Badge variant={getFileTypeBadgeVariant(file.name.split('.').pop() || '')}>
                  {file.name.split('.').pop()?.toUpperCase() || 'FILE'}
                </Badge>
              </div>
            </div>
          )}
          
          {uploadStatus && (
            <Alert variant={uploadStatus.type === 'success' ? 'success' : uploadStatus.type === 'error' ? 'destructive' : 'info'} className="mt-6">
              <AlertDescription>{uploadStatus.message}</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter className="flex justify-center">
          <Button 
            onClick={handleUpload}
            disabled={isUploading || !file}
            className="w-full max-w-xs"
          >
            {isUploading ? (
              <span className="flex items-center">
                <LoadingSpinner className="text-white mr-2" size="sm" />
                Processing...
              </span>
            ) : (
              'Process Document'
            )}
          </Button>
        </CardFooter>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Supported Formats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="bg-red-100 p-3 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-800">PDF Documents</h3>
                <p className="text-gray-600 text-sm">Portable Document Format files with text content</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Text Files</h3>
                <p className="text-gray-600 text-sm">Plain text (.txt) files with readable content</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DocumentUpload;