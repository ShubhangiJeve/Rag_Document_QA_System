import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/Card';
import { Button } from '../components/Button';
import { Textarea } from '../components/Textarea';
import { Alert, AlertDescription } from '../components/Alert';
import LoadingSpinner from '../components/LoadingSpinner';

const QuestionAnswer: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [isAsking, setIsAsking] = useState(false);
  const [answer, setAnswer] = useState<{ answer: string; source_documents: string[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Document selection state
  const [documents, setDocuments] = useState<any[]>([]);
  const [selectedDocument, setSelectedDocument] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStatus, setProcessingStatus] = useState<string>('');

  // Load available documents on component mount
  useEffect(() => {
    const loadDocuments = async () => {
      try {
        const response = await axios.get('/api/documents/');
        setDocuments(response.data);
      } catch (err) {
        console.error('Error loading documents:', err);
        setError('Failed to load documents');
      }
    };

    loadDocuments();
  }, []);

  const handleDocumentSelect = async (documentId: string) => {
    if (!documentId) {
      setSelectedDocument('');
      setAnswer(null);
      setError(null);
      return;
    }
    
    setSelectedDocument(documentId);
    setAnswer(null);
    setError(null);
    
    // Trigger document processing
    setIsProcessing(true);
    setProcessingStatus('Loading document...');
    
    try {
      const response = await axios.post(`/api/select-document/${documentId}`);
      setProcessingStatus(response.data.message);
      
      // Small delay to show the success message
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error processing document');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAskQuestion = async () => {
    if (!question.trim()) {
      setError('Please enter a question.');
      return;
    }

    if (!selectedDocument) {
      setError('Please select a document first.');
      return;
    }

    setIsAsking(true);
    setError(null);
    setAnswer(null);

    try {
      const response = await axios.post('/api/ask-question/', { question });
      setAnswer(response.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'An error occurred while processing your question.');
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Question & Answer</h1>
      
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Document Selection</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <label htmlFor="document-select" className="block text-gray-700 text-sm font-bold mb-2">
              Select Document
            </label>
            <select
              id="document-select"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={selectedDocument}
              onChange={(e) => handleDocumentSelect(e.target.value)}
              disabled={isProcessing}
            >
              <option value="">Choose a document...</option>
              {documents.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.name} ({doc.status})
                </option>
              ))}
            </select>
          </div>
          
          {isProcessing && (
            <Alert variant="info" className="mt-4">
              <AlertDescription className="flex items-center">
                <LoadingSpinner className="text-blue-600 mr-2" size="sm" />
                <span>{processingStatus}</span>
              </AlertDescription>
            </Alert>
          )}
          
          {error && !isProcessing && (
            <Alert variant="destructive" className="mt-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
      
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Ask a Question</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <label htmlFor="question" className="block text-gray-700 text-sm font-bold mb-2">
              Enter your question
            </label>
            <Textarea
              id="question"
              rows={4}
              placeholder="Ask a question about your document..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={!selectedDocument || isAsking || isProcessing}
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Button
            onClick={handleAskQuestion}
            disabled={!selectedDocument || isAsking || isProcessing || !question.trim()}
            className="w-full max-w-xs"
          >
            {isAsking ? (
              <span className="flex items-center">
                <LoadingSpinner className="text-white mr-2" size="sm" />
                Generating Answer...
              </span>
            ) : (
              'Get Answer'
            )}
          </Button>
        </CardFooter>
      </Card>
      
      {answer && (
        <Card>
          <CardHeader>
            <CardTitle>Answer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose max-w-none mb-6">
              <p className="text-gray-700 whitespace-pre-wrap">{answer.answer}</p>
            </div>
            
            {answer.source_documents && answer.source_documents.length > 0 && (
              <div className="mt-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Source Context</h3>
                <div className="space-y-4">
                  {answer.source_documents.map((doc, index) => (
                    <Card key={index} className="border border-gray-200">
                      <CardContent className="p-4">
                        <h4 className="font-bold text-gray-800 mb-2">Source {index + 1}</h4>
                        <p className="text-gray-700 whitespace-pre-wrap">{doc}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default QuestionAnswer;