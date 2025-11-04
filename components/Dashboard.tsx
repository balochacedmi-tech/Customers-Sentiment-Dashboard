
import React, { useRef } from 'react';
import { ReviewAnalysisResult, SentimentPoint } from '../types';
import SentimentChart from './SentimentChart';
import WordCloud from './WordCloud';
import Summary from './Summary';
import { DownloadIcon } from './icons';
import Feedback from './Feedback';

interface DashboardProps {
  result: ReviewAnalysisResult;
}

const Dashboard: React.FC<DashboardProps> = ({ result }) => {
  const wordCloudRef = useRef<HTMLDivElement>(null);
  const sentimentData: SentimentPoint[] = result.sentimentTrend.map((score, index) => ({
    name: `Review ${index + 1}`,
    sentiment: score,
  }));

  const handleExportCsv = () => {
    if (!sentimentData || sentimentData.length === 0) return;

    const headers = ['Review Number', 'Sentiment Score'];
    const rows = sentimentData.map(item => [item.name.replace('Review ', ''), item.sentiment.toFixed(4)]);
  
    let csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");
  
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "sentiment_trend.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPng = () => {
    const element = wordCloudRef.current;
    if (!element) return;

    // FIX: By explicitly typing the result of querySelectorAll to `HTMLSpanElement`,
    // we ensure TypeScript knows the type of each `span` in the loop,
    // which resolves the errors about properties not existing on type 'unknown'.
    const spans = element.querySelectorAll<HTMLSpanElement>('span');
    const containerRect = element.getBoundingClientRect();
    
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("xmlns", svgNS);
    svg.setAttribute("width", String(containerRect.width));
    svg.setAttribute("height", String(containerRect.height));
    
    const parentCard = element.closest<HTMLElement>('.bg-white, .dark\\:bg-gray-800');
    const bgColor = parentCard ? window.getComputedStyle(parentCard).backgroundColor : 'transparent';

    const backgroundRect = document.createElementNS(svgNS, 'rect');
    backgroundRect.setAttribute('width', '100%');
    backgroundRect.setAttribute('height', '100%');
    backgroundRect.setAttribute('fill', bgColor);
    svg.appendChild(backgroundRect);

    for (const span of spans) {
        const style = window.getComputedStyle(span);
        const rect = span.getBoundingClientRect();
        const x = rect.left - containerRect.left;
        const y = (rect.top - containerRect.top) + rect.height / 2;

        const textElement = document.createElementNS(svgNS, 'text');
        textElement.setAttribute('x', String(x));
        textElement.setAttribute('y', String(y));
        textElement.setAttribute('font-family', style.fontFamily);
        textElement.setAttribute('font-size', style.fontSize);
        textElement.setAttribute('font-weight', style.fontWeight);
        textElement.setAttribute('fill', style.color);
        textElement.style.dominantBaseline = "middle";
        
        textElement.textContent = span.textContent;
        svg.appendChild(textElement);
    }

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svg);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();

    img.onload = () => {
        const canvas = document.createElement('canvas');
        const dpr = window.devicePixelRatio || 1;
        canvas.width = containerRect.width * dpr;
        canvas.height = containerRect.height * dpr;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.scale(dpr, dpr);
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);

        const pngUrl = canvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = 'keyword-cloud.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };
    
    img.onerror = () => {
        console.error("Failed to load SVG image for PNG conversion.");
        URL.revokeObjectURL(url);
        alert('Sorry, there was an error exporting the image.');
    };

    img.src = url;
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white">Sentiment Analysis Report</h2>
      
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Executive Summary & Actionable Insights</h3>
        <Summary summary={result.summary} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">Sentiment Trend</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Sentiment score from -1 (Negative) to 1 (Positive) for each review in order.</p>
            </div>
            <button
              onClick={handleExportCsv}
              className="bg-primary-100 dark:bg-primary-900/50 hover:bg-primary-200 dark:hover:bg-primary-900/40 p-2 rounded-lg text-primary-700 dark:text-primary-300 transition text-sm inline-flex items-center gap-2 font-semibold flex-shrink-0"
              aria-label="Export sentiment data as CSV"
              title="Export as CSV"
            >
              <DownloadIcon className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>
          <SentimentChart data={sentimentData} />
        </div>
        
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">Keyword Cloud</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Most frequent topics mentioned in the reviews.</p>
            </div>
             <button
              onClick={handleExportPng}
              className="bg-primary-100 dark:bg-primary-900/50 hover:bg-primary-200 dark:hover:bg-primary-900/40 p-2 rounded-lg text-primary-700 dark:text-primary-300 transition text-sm inline-flex items-center gap-2 font-semibold flex-shrink-0"
              aria-label="Export keyword cloud as PNG"
              title="Export as PNG"
            >
              <DownloadIcon className="w-4 h-4" />
              <span>Export PNG</span>
            </button>
          </div>
          <div className="flex-grow flex items-center justify-center">
            <WordCloud ref={wordCloudRef} data={result.wordCloud} />
          </div>
        </div>
      </div>
      <Feedback />
    </div>
  );
};

export default Dashboard;