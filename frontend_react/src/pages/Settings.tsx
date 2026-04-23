import React, { useState } from 'react';

const Settings: React.FC = () => {
  const [settings, setSettings] = useState({
    chunkSize: 1000,
    chunkOverlap: 200,
    temperature: 0.3,
    model: 'gemini-2.5-flash',
    apiKey: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: name === 'chunkSize' || name === 'chunkOverlap' ? parseInt(value) : 
              name === 'temperature' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would save settings to the backend
    alert('Settings saved successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Settings</h1>
      
      <div className="bg-white rounded-xl shadow-lg p-8">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-6">Document Processing</h2>
              
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="chunkSize">
                  Chunk Size
                </label>
                <input
                  type="number"
                  id="chunkSize"
                  name="chunkSize"
                  value={settings.chunkSize}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  min="100"
                  max="5000"
                />
                <p className="text-gray-600 text-xs mt-1">Number of characters per chunk (default: 1000)</p>
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="chunkOverlap">
                  Chunk Overlap
                </label>
                <input
                  type="number"
                  id="chunkOverlap"
                  name="chunkOverlap"
                  value={settings.chunkOverlap}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  min="0"
                  max="1000"
                />
                <p className="text-gray-600 text-xs mt-1">Number of overlapping characters between chunks (default: 200)</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-6">AI Model</h2>
              
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="model">
                  Model
                </label>
                <select
                  id="model"
                  name="model"
                  value={settings.model}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                >
                  <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
                  <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                  <option value="gemini-1.0-pro">Gemini 1.0 Pro</option>
                </select>
                <p className="text-gray-600 text-xs mt-1">Select the AI model for question answering</p>
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="temperature">
                  Temperature
                </label>
                <input
                  type="range"
                  id="temperature"
                  name="temperature"
                  min="0"
                  max="1"
                  step="0.1"
                  value={settings.temperature}
                  onChange={handleChange}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Precise (0.0)</span>
                  <span>Balanced ({settings.temperature})</span>
                  <span>Creative (1.0)</span>
                </div>
                <p className="text-gray-600 text-xs mt-1">Controls randomness in AI responses (default: 0.3)</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-6 mt-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">API Configuration</h2>
            
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="apiKey">
                Google API Key
              </label>
              <input
                type="password"
                id="apiKey"
                name="apiKey"
                value={settings.apiKey}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter your Google API key"
              />
              <p className="text-gray-600 text-xs mt-1">
                Your API key is stored locally and never sent to any server except Google's API
              </p>
            </div>
          </div>
          
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-2 px-6 rounded-lg focus:outline-none focus:shadow-outline transition-colors"
            >
              Save Settings
            </button>
          </div>
        </form>
      </div>
      
      <div className="mt-8 bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">System Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-gray-800 mb-2">Technology Stack</h3>
            <ul className="text-gray-600 text-sm space-y-1">
              <li>• FastAPI Backend</li>
              <li>• React Frontend</li>
              <li>• Google Gemini AI</li>
              <li>• ChromaDB Vector Store</li>
            </ul>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-gray-800 mb-2">Current Configuration</h3>
            <ul className="text-gray-600 text-sm space-y-1">
              <li>• Chunk Size: {settings.chunkSize}</li>
              <li>• Chunk Overlap: {settings.chunkOverlap}</li>
              <li>• Model: {settings.model}</li>
              <li>• Temperature: {settings.temperature}</li>
            </ul>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-gray-800 mb-2">Storage</h3>
            <ul className="text-gray-600 text-sm space-y-1">
              <li>• Vector Database: ChromaDB</li>
              <li>• Embedding Model: sentence-transformers</li>
              <li>• Local Models: Cached</li>
              <li>• Data Persistence: Enabled</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;