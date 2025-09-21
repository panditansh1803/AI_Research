
import React, { useState, useEffect, useCallback } from 'react';
import { HistoryPanel } from './components/HistoryPanel';
import { QueryForm } from './components/QueryForm';
import { ReportView } from './components/ReportView';
import type { Report } from './types';
import { getReports, saveReport } from './services/storageService';
import { generateReport } from './services/geminiService';
import { LogoIcon } from './components/IconComponents';

const App: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [currentReportId, setCurrentReportId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadedReports = getReports();
    setReports(loadedReports);
    if (loadedReports.length > 0) {
      setCurrentReportId(loadedReports[0].id);
    }
  }, []);

  const handleGenerateReport = useCallback(async (query: string) => {
    setIsLoading(true);
    setError(null);
    setCurrentReportId(null);

    try {
      const reportData = await generateReport(query);
      const newReport: Report = {
        ...reportData,
        id: `rep_${new Date().getTime()}`,
        query,
        createdAt: new Date().toISOString(),
      };
      
      saveReport(newReport);
      const updatedReports = [newReport, ...reports];
      setReports(updatedReports);
      setCurrentReportId(newReport.id);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [reports]);

  const handleSelectReport = (id: string) => {
    setCurrentReportId(id);
  };
  
  const handleDeleteReport = (id: string) => {
    const updatedReports = reports.filter(report => report.id !== id);
    setReports(updatedReports);
    localStorage.setItem('ai_reports', JSON.stringify(updatedReports));

    if (currentReportId === id) {
      setCurrentReportId(updatedReports.length > 0 ? updatedReports[0].id : null);
    }
  };

  const currentReport = reports.find(report => report.id === currentReportId) || null;

  return (
    <div className="flex h-screen font-sans text-slate-800 dark:text-dark-text bg-light-bg dark:bg-dark-bg">
      <HistoryPanel
        reports={reports}
        currentReportId={currentReportId}
        onSelectReport={handleSelectReport}
        onDeleteReport={handleDeleteReport}
      />
      <main className="flex-1 flex flex-col p-4 md:p-8 overflow-y-auto">
        <header className="flex items-center gap-4 mb-6">
          <LogoIcon className="h-10 w-10 text-brand-primary" />
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">AI Research Agent</h1>
            <p className="text-slate-500 dark:text-slate-400">Your intelligent assistant for discovery and summarization.</p>
          </div>
        </header>

        <div className="mb-6">
          <QueryForm onSubmit={handleGenerateReport} isLoading={isLoading} />
        </div>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <div className="flex-1 min-h-0">
          <ReportView report={currentReport} isLoading={isLoading} />
        </div>
      </main>
    </div>
  );
};

export default App;
