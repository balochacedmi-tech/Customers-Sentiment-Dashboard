import React, { useState } from 'react';
import { ThumbsUpIcon, ThumbsDownIcon } from './icons';

type Rating = 'good' | 'bad' | null;

const Feedback: React.FC = () => {
    const [rating, setRating] = useState<Rating>(null);
    const [comment, setComment] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!rating) return;
        
        // In a real application, you would send this data to a server.
        console.log('Feedback submitted:', { rating, comment });
        
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 text-center">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">Thank you for your feedback!</h3>
                <p className="text-gray-600 dark:text-gray-300 mt-2">We appreciate you helping us improve our analysis.</p>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <form onSubmit={handleSubmit}>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Rate this Analysis</h3>
                <div className="mb-4">
                    <p className="text-gray-600 dark:text-gray-300 mb-2">Was this analysis helpful?</p>
                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={() => setRating('good')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-md border-2 transition-colors ${
                                rating === 'good'
                                ? 'bg-green-100 dark:bg-green-900 border-green-500 text-green-700 dark:text-green-300'
                                : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-green-400'
                            }`}
                        >
                            <ThumbsUpIcon className="w-5 h-5" />
                            <span>Yes</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setRating('bad')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-md border-2 transition-colors ${
                                rating === 'bad'
                                ? 'bg-red-100 dark:bg-red-900 border-red-500 text-red-700 dark:text-red-300'
                                : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-red-400'
                            }`}
                        >
                            <ThumbsDownIcon className="w-5 h-5" />
                            <span>No</span>
                        </button>
                    </div>
                </div>
                
                <div className="mb-4">
                    <label htmlFor="feedback-comment" className="block text-gray-600 dark:text-gray-300 mb-2">
                        Any suggestions for improvement? (Optional)
                    </label>
                    <textarea
                        id="feedback-comment"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Tell us what you think..."
                        className="w-full h-24 p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition duration-150 ease-in-out"
                    />
                </div>

                <button
                    type="submit"
                    disabled={!rating}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-400 disabled:cursor-not-allowed dark:focus:ring-offset-gray-800 transition-colors"
                >
                    Submit Feedback
                </button>
            </form>
        </div>
    );
};

export default Feedback;
