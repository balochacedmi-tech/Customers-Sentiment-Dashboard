
import React from 'react';
import { SparklesIcon } from './icons';

interface ReviewInputProps {
  onAnalyze: (reviews: string) => void;
  isLoading: boolean;
}

const ReviewInput: React.FC<ReviewInputProps> = ({ onAnalyze, isLoading }) => {
  const [reviews, setReviews] = React.useState('');

  const handleSubmit = () => {
    if (reviews.trim()) {
      onAnalyze(reviews.trim());
    }
  };

  const placeholderText = `Paste your customer reviews here. For best results, separate each review with a new line.

Example:
The service was outstanding, and the product exceeded my expectations!
I had a terrible experience, the shipping was delayed and the item arrived damaged.
It's an okay product, not great but not bad either.
...`;

  return (
    <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Customer Reviews Input</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-4">
        Paste your raw text reviews into the box below. Our AI will analyze the sentiment, identify key topics, and provide actionable insights.
      </p>
      <textarea
        value={reviews}
        onChange={(e) => setReviews(e.target.value)}
        placeholder={placeholderText}
        className="w-full h-64 p-4 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition duration-150 ease-in-out"
        disabled={isLoading}
      />
      <button
        onClick={handleSubmit}
        disabled={isLoading || !reviews.trim()}
        className="mt-4 w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-400 disabled:cursor-not-allowed dark:focus:ring-offset-gray-800 transition-colors"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing...
          </>
        ) : (
          <>
            <SparklesIcon className="w-5 h-5 mr-2" />
            Analyze Reviews
          </>
        )}
      </button>
    </div>
  );
};

export default ReviewInput;
