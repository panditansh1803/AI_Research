
import React, { useState, useEffect } from 'react';
import type { Report } from '../types';
import { LoadingSpinner } from './LoadingSpinner';
import { DocumentIcon, KeyIcon, LinkIcon, SummaryIcon } from './IconComponents';


interface ReportViewProps {
  report: Report | null;
  isLoading: boolean;
}

const WelcomeScreen: React.FC = () => (
  <div className="text-center p-8 flex flex-col items-center justify-center h-full">
    <DocumentIcon className="w-16 h-16 mb-4 text-slate-400" />
    <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-200">Welcome to the AI Research Agent</h2>
    <p className="mt-2 text-slate-500 dark:text-slate-400">
      Enter a topic above to generate a new report, or select one from your history.
    </p>
  </div>
);

const loadingMessages = [
  "Searching the web for the latest information...",
  "Analyzing top sources for key insights...",
  "Synthesizing findings into a structured report...",
  "Compiling your personalized research brief...",
  "Cross-referencing data for accuracy...",
];

const LoadingScreen: React.FC = () => {
    const [message, setMessage] = useState(loadingMessages[0]);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessage(prevMessage => {
                const currentIndex = loadingMessages.indexOf(prevMessage);
                const nextIndex = (currentIndex + 1) % loadingMessages.length;
                return loadingMessages[nextIndex];
            });
        }, 2500); // Change message every 2.5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <LoadingSpinner className="w-12 h-12 mb-6 text-brand-primary" />
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Generating Your Report...</h2>
            {/* Wrapper to prevent layout shift if message length differs */}
            <div className="mt-2 h-10 flex items-center justify-center">
              <p className="text-slate-500 dark:text-slate-400">{message}</p>
            </div>
            <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">(This may take a moment)</p>
        </div>
    );
};


export const ReportView: React.FC<ReportViewProps> = ({ report, isLoading }) => {
  if (isLoading) {
    return <LoadingScreen />;
  }
  if (!report) {
    return <WelcomeScreen />;
  }

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg shadow-lg p-6 md:p-8 h-full overflow-y-auto animate-fade-in">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">{report.title}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        Query: "{report.query}" &bull; Generated on: {new Date(report.createdAt).toLocaleString()}
      </p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold flex items-center gap-3 text-slate-800 dark:text-slate-100 mb-4">
          <SummaryIcon className="w-6 h-6 text-brand-secondary" />
          Summary
        </h2>
        <div className="prose prose-lg dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
         {report.summary}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold flex items-center gap-3 text-slate-800 dark:text-slate-100 mb-4">
          <KeyIcon className="w-6 h-6 text-brand-secondary" />
          Key Points
        </h2>
        <ul className="list-disc list-inside space-y-3">
          {report.keyPoints.map((point, index) => (
            <li key={index} className="text-slate-600 dark:text-slate-300 text-lg">{point}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold flex items-center gap-3 text-slate-800 dark:text-slate-100 mb-4">
          <LinkIcon className="w-6 h-6 text-brand-secondary" />
          Sources
        </h2>
        <ul className="space-y-3">
          {report.sources.map((source, index) => (
            <li key={index}>
              <a
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/40 transition-colors"
              >
                <div className="flex-shrink-0 bg-slate-200 dark:bg-slate-700 p-2 rounded-md">
                    <LinkIcon className="w-5 h-5 text-slate-600 dark:text-slate-300"/>
                </div>
                <div className="flex-1 min-w-0">
                    <p className="font-medium text-brand-primary dark:text-blue-400 truncate group-hover:underline">{source.title}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{source.uri}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <style>{`.animate-fade-in { animation: fadeIn 0.5s ease-in-out; } @keyframes fadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }`}</style>
    </div>
  );
};
