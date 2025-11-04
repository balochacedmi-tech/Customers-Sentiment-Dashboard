
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SentimentPoint } from '../types';

interface SentimentChartProps {
  data: SentimentPoint[];
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const sentiment = payload[0].value;
    let sentimentLabel = "Neutral";
    if (sentiment > 0.3) sentimentLabel = "Positive";
    else if (sentiment < -0.3) sentimentLabel = "Negative";
    
    return (
      <div className="bg-white dark:bg-gray-800 p-2 border border-gray-200 dark:border-gray-700 rounded shadow-lg">
        <p className="label font-bold">{`${label}`}</p>
        <p className="intro" style={{ color: payload[0].color }}>{`Sentiment: ${sentiment.toFixed(2)} (${sentimentLabel})`}</p>
      </div>
    );
  }

  return null;
};

const SentimentChart: React.FC<SentimentChartProps> = ({ data }) => {
  if(!data || data.length === 0) return null;

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 0,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
          <XAxis dataKey="name" tick={{ fill: 'currentColor' }} className="text-xs" />
          <YAxis domain={[-1, 1]} tick={{ fill: 'currentColor' }} className="text-xs" />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Line type="monotone" dataKey="sentiment" stroke="#3b82f6" strokeWidth={2} activeDot={{ r: 8 }} dot={{ r: 2 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SentimentChart;
