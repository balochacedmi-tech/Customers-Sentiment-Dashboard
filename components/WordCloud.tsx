import React from 'react';
import { WordCloudItem } from '../types';

interface WordCloudProps {
  data: WordCloudItem[];
}

const FONT_SIZES = [
  'text-sm',
  'text-base',
  'text-lg',
  'text-xl',
  'text-2xl',
  'text-3xl',
  'text-4xl',
  'text-5xl',
];

const WordCloud = React.forwardRef<HTMLDivElement, WordCloudProps>(({ data }, ref) => {
  if(!data || data.length === 0) return null;

  const frequencies = data.map(item => item.value);
  const minFreq = Math.min(...frequencies);
  const maxFreq = Math.max(...frequencies);

  const getFontSizeClass = (value: number) => {
    if (maxFreq === minFreq) return 'text-lg';
    const range = maxFreq - minFreq;
    const normalized = (value - minFreq) / range;
    const index = Math.floor(normalized * (FONT_SIZES.length -1));
    return FONT_SIZES[index];
  };

  const shuffledData = React.useMemo(() => [...data].sort(() => Math.random() - 0.5), [data]);

  return (
    <div ref={ref} className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 p-4">
      {shuffledData.map((word, index) => (
        <span
          key={`${word.text}-${index}`}
          className={`${getFontSizeClass(word.value)} font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-200 transition-colors`}
        >
          {word.text}
        </span>
      ))}
    </div>
  );
});

export default WordCloud;