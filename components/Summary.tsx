
import React from 'react';

// A simple markdown to HTML converter for lists
const renderMarkdown = (text: string) => {
    const lines = text.split('\n');
    const elements = lines.map((line, index) => {
        if (line.match(/^(\d+\.|-|\*)\s/)) {
            return <li key={index} className="ml-5 list-disc">{line.replace(/^(\d+\.|-|\*)\s/, '')}</li>;
        }
        return <p key={index} className="mb-2">{line}</p>;
    });

    // Group list items
    const groupedElements: React.ReactNode[] = [];
    let listItems: React.ReactNode[] = [];

    elements.forEach((el, index) => {
        if (el.type === 'li') {
            listItems.push(el);
        } else {
            if (listItems.length > 0) {
                groupedElements.push(<ul key={`ul-${index}`} className="mb-2">{listItems}</ul>);
                listItems = [];
            }
            groupedElements.push(el);
        }
    });

    if (listItems.length > 0) {
        groupedElements.push(<ul key="ul-end">{listItems}</ul>);
    }

    return groupedElements;
};


interface SummaryProps {
  summary: string;
}

const Summary: React.FC<SummaryProps> = ({ summary }) => {
  if(!summary) return null;

  return (
    <div className="prose prose-blue dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
      {renderMarkdown(summary)}
    </div>
  );
};

export default Summary;
