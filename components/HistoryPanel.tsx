
import React from 'react';
import type { Report } from '../types';
import { HistoryIcon, TrashIcon } from './IconComponents';

interface HistoryPanelProps {
  reports: Report[];
  currentReportId: string | null;
  onSelectReport: (id: string) => void;
  onDeleteReport: (id: string) => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ reports, currentReportId, onSelectReport, onDeleteReport }) => {
  
  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // Prevent onSelectReport from firing
    if(window.confirm('Are you sure you want to delete this report?')) {
      onDeleteReport(id);
    }
  };

  return (
    <aside className="w-1/4 max-w-sm bg-white dark:bg-dark-card border-r border-slate-200 dark:border-slate-700 flex flex-col">
      <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center gap-3">
        <HistoryIcon className="h-6 w-6 text-brand-primary" />
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Research History</h2>
      </div>
      <div className="overflow-y-auto flex-1">
        {reports.length === 0 ? (
          <div className="p-4 text-center text-slate-500 dark:text-slate-400">
            <p>No reports generated yet. Start by entering a query.</p>
          </div>
        ) : (
          <ul>
            {reports.map((report) => (
              <li key={report.id}>
                <button
                  onClick={() => onSelectReport(report.id)}
                  className={`w-full text-left p-4 group flex justify-between items-start gap-2 transition-colors duration-150 ${
                    currentReportId === report.id
                      ? 'bg-blue-100 dark:bg-blue-900/50'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold truncate ${currentReportId === report.id ? 'text-brand-primary dark:text-blue-300' : 'text-slate-700 dark:text-slate-200'}`}>{report.query}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{new Date(report.createdAt).toLocaleDateString()}</p>
                  </div>
                  <button onClick={(e) => handleDelete(e, report.id)} className="p-1 rounded-md text-slate-400 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/50 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      <TrashIcon className="w-4 h-4" />
                  </button>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
};
