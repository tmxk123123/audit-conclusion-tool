// /types/index.ts
export interface AuditData {
  clientName: string;
  periodEnd: string; // 格式：YYYY-MM-DD
  endingBalance: number | null;
  exceptionFound: 'yes' | 'no';
  exceptionDetail: string;
  riskLevel: 'low' | 'moderate' | 'high';
  allowanceForDoubtful: number | null;
}