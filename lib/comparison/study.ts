export interface ComparisonStudy {
  title: string;
  question: string;
  answer: string;
  method: string;
  limit: string;
  read: string;
  columns: string[];
  rows: { id: string; name: string; values: (string | number)[] }[];
  sources: { sourceId: string; citedFor: string }[];
  journal: string;
}
