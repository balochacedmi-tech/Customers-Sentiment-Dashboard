import React from 'react';

export const BotIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.25278C12 6.25278 15.5228 5.45455 18.5 8.5C21.4772 11.5455 20.6789 15.0682 20.6789 15.0682C20.6789 15.0682 17.1561 15.8664 14.1789 12.8209C11.2018 9.77545 12 6.25278 12 6.25278Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.25278C12 6.25278 8.47715 5.45455 5.5 8.5C2.52285 11.5455 3.32111 15.0682 3.32111 15.0682C3.32111 15.0682 6.84394 15.8664 9.82111 12.8209C12.7983 9.77545 12 6.25278 12 6.25278Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.5C14.4853 18.5 16.5 16.4853 16.5 14H7.5C7.5 16.4853 9.51472 18.5 12 18.5Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 12.5C10.5 13.0523 10.0523 13.5 9.5 13.5C8.94772 13.5 8.5 13.0523 8.5 12.5C8.5 11.9477 8.94772 11.5 9.5 11.5C10.0523 11.5 10.5 11.9477 10.5 12.5Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 12.5C15.5 13.0523 15.0523 13.5 14.5 13.5C13.9477 13.5 13.5 13.0523 13.5 12.5C13.5 11.9477 13.9477 11.5 14.5 11.5C15.0523 11.5 15.5 11.9477 15.5 12.5Z" />
  </svg>
);

export const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

export const SendIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
    </svg>
);

export const SparklesIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className || "w-5 h-5"}>
    <path fillRule="evenodd" d="M10.868 2.884c.321.772.115 1.652-.479 2.228l-1.353 1.354a.5.5 0 0 1-.707 0l-1.353-1.354a1.5 1.5 0 0 1-.479-2.228C6.879 1.995 7.828 1.5 9 1.5c1.172 0 2.121.495 2.521 1.079.16.24.301.5.427.772ZM10 5a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-1.5 0V5.75A.75.75 0 0 1 10 5Zm-2.25.75a.75.75 0 0 0-1.5 0v.008a.75.75 0 0 0 1.5 0V5.75ZM12.25 5.75a.75.75 0 0 0-1.5 0v.008a.75.75 0 0 0 1.5 0V5.75ZM4.52 7.938A.75.75 0 0 0 3.47 7.938l-.008.008a.75.75 0 0 0 1.06 1.06l.008-.008a.75.75 0 0 0-1.06-1.06ZM16.53 7.938a.75.75 0 0 0-1.06 1.06l.008.008a.75.75 0 0 0 1.06-1.06l-.008-.008ZM9.25 10.75a.75.75 0 0 0-1.5 0v.008a.75.75 0 0 0 1.5 0v-.008Zm1.5 0a.75.75 0 0 0-1.5 0v.008a.75.75 0 0 0 1.5 0v-.008ZM4.953 12.214a1.5 1.5 0 0 1 2.228.479l1.353 1.353a.5.5 0 0 1 0 .707l-1.353 1.353a1.5 1.5 0 0 1-2.228.479A3.375 3.375 0 0 1 4.5 15c0-1.172.495-2.121 1.079-2.521.24-.16.5-.301.772-.427ZM15.047 12.214a1.5 1.5 0 0 1 2.228-.479c.594.576.8 1.456.479 2.228a3.375 3.375 0 0 1-1.63 2.153c-.772.321-1.652.115-2.228-.479l-1.353-1.354a.5.5 0 0 1 0-.707l1.353-1.354c.576-.594 1.456-.8 2.228-.479Z" clipRule="evenodd" />
  </svg>
);

export const DownloadIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className || "w-5 h-5"}>
        <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z" />
        <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
    </svg>
);

export const ThumbsUpIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className || "w-5 h-5"}>
      <path d="M1 8.25a1.25 1.25 0 1 1 2.5 0v7.5a1.25 1.25 0 1 1-2.5 0v-7.5ZM11 3.25a.75.75 0 0 0-1.5 0v2.532l-3.237-.952a.75.75 0 0 0-.61.11L4 6.326a.75.75 0 0 0 .5.83l2.29.673 1.217 3.043a.75.75 0 0 0 .691.428h2.32a3 3 0 0 1 3 3v2.25a3 3 0 0 0 3-3v-3.882a1.5 1.5 0 0 0-.8-1.32l-4.25-2.5a.75.75 0 0 0-.5-.178Z" />
    </svg>
);

export const ThumbsDownIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className || "w-5 h-5"}>
      <path d="M19 11.75a1.25 1.25 0 1 1-2.5 0v-7.5a1.25 1.25 0 1 1 2.5 0v7.5ZM9 16.75a.75.75 0 0 0 1.5 0v-2.532l3.237.952a.75.75 0 0 0 .61-.11L16 13.674a.75.75 0 0 0-.5-.83l-2.29-.673-1.217-3.043a.75.75 0 0 0-.691-.428H6.68a3 3 0 0 1-3-3V3.5a3 3 0 0 0-3 3v3.882a1.5 1.5 0 0 0 .8 1.32l4.25 2.5a.75.75 0 0 0 .5.178Z" />
    </svg>
);