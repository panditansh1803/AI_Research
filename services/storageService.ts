
import type { Report } from '../types';

const STORAGE_KEY = 'ai_reports';

export const getReports = (): Report[] => {
  try {
    const storedReports = localStorage.getItem(STORAGE_KEY);
    if (storedReports) {
      const reports = JSON.parse(storedReports) as Report[];
      // Sort by newest first
      return reports.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return [];
  } catch (error) {
    console.error("Error loading reports from localStorage:", error);
    return [];
  }
};

export const saveReport = (newReport: Report): void => {
  try {
    const existingReports = getReports();
    const updatedReports = [newReport, ...existingReports];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReports));
  } catch (error) {
    console.error("Error saving report to localStorage:", error);
  }
};
