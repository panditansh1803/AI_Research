
export interface Source {
  title: string;
  uri: string;
}

export interface ReportData {
  title: string;
  summary: string;
  keyPoints: string[];
  sources: Source[];
}


export interface Report extends ReportData {
  id: string;
  query: string;
  createdAt: string;
}
