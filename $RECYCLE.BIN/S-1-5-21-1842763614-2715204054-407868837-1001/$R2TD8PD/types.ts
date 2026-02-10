export interface Vulnerability {
  id: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low' | 'Info';
  title: string;
  description: string;
  location: string;
  recommendation: string;
  cvssScore: number;
  status: 'Open' | 'In Progress' | 'Fixed' | 'False Positive';
}

export interface ScanResult {
  id: string;
  timestamp: string;
  target: string;
  status: 'In Progress' | 'Completed' | 'Failed';
  vulnerabilities: Vulnerability[];
  progress: number;
}