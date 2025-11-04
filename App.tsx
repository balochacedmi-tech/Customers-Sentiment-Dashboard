
import React, { useState } from 'react';
import { ReviewAnalysisResult } from './types';
import { analyzeReviews } from './services/geminiService';
import ReviewInput from './components/ReviewInput';
import Dashboard from './components/Dashboard';
import ChatBot from './components/ChatBot';

function App() {
  const [analysisResult, setAnalysisResult] = useState<ReviewAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (reviews: string) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    try {
      const result = await analyzeReviews(reviews);
      setAnalysisResult(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <header className="bg-white dark:bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-primary-600 dark:text-primary-400">Customer Sentiment Dashboard</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ReviewInput onAnalyze={handleAnalyze} isLoading={isLoading} />

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md shadow-lg mb-8" role="alert">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {analysisResult && (
          <div className="mt-8">
            <Dashboard result={analysisResult} />
          </div>
        )}
        
        <ChatBot />
      </main>
      
      <footer className="text-center py-4 mt-8 text-gray-500 dark:text-gray-400 text-sm">
        <p>Powered by Gemini API</p>
      </footer>
    </div>
  );
}

export default App;
