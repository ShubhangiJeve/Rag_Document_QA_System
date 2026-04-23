import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">RAG QA System</h3>
            <p className="text-gray-300">
              An AI-powered document question answering system using Retrieval-Augmented Generation.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="/upload" className="text-gray-300 hover:text-white transition-colors">Upload Document</a></li>
              <li><a href="/qa" className="text-gray-300 hover:text-white transition-colors">Question & Answer</a></li>
              <li><a href="/documents" className="text-gray-300 hover:text-white transition-colors">Document Management</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Technology Stack</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• FastAPI Backend</li>
              <li>• React Frontend</li>
              <li>• Google Gemini AI</li>
              <li>• ChromaDB Vector Store</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} RAG Document QA System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;