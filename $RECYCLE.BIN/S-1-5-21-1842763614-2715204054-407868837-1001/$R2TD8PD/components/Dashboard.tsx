import React, { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, Clock, Activity } from 'lucide-react';
import { ScanResult, Vulnerability } from '../types';

// Function to generate mock vulnerabilities
const generateMockVulnerabilities = (url: string): Vulnerability[] => {
  const vulnerabilities: Vulnerability[] = [
    {
      id: `vuln-${Date.now()}-1`,
      severity: 'High',
      title: 'SQL Injection Vulnerability',
      description: `Potential SQL injection point detected in login form at ${url}/login`,
      location: `${url}/login`,
      recommendation: 'Implement proper input validation and parameterized queries',
      cvssScore: 8.5,
      status: 'Open'
    },
    {
      id: `vuln-${Date.now()}-2`,
      severity: 'Medium',
      title: 'Cross-Site Scripting (XSS)',
      description: `Reflected XSS vulnerability in search functionality at ${url}/search`,
      location: `${url}/search?q=`,
      recommendation: 'Implement proper output encoding',
      cvssScore: 6.5,
      status: 'Open'
    },
    {
      id: `vuln-${Date.now()}-3`,
      severity: 'Critical',
      title: 'Insecure Direct Object References',
      description: `IDOR vulnerability detected at ${url}/api/user/profile`,
      location: `${url}/api/user/profile`,
      recommendation: 'Implement proper access controls and user authentication',
      cvssScore: 9.1,
      status: 'Open'
    }
  ];

  return vulnerabilities;
};

function Dashboard() {
  const [scanResult, setScanResult] = useState<ScanResult>({
    id: '0',
    timestamp: new Date().toISOString(),
    target: '',
    status: 'Completed',
    progress: 100,
    vulnerabilities: []
  });
  const [scanning, setScanning] = useState(false);
  const [targetUrl, setTargetUrl] = useState('');
  const [progress, setProgress] = useState(0);

  const startNewScan = () => {
    if (!targetUrl) {
      alert('Please enter a target URL');
      return;
    }

    setScanning(true);
    setProgress(0);
    
    // Reset scan result
    setScanResult({
      id: `scan-${Date.now()}`,
      timestamp: new Date().toISOString(),
      target: targetUrl,
      status: 'In Progress',
      progress: 0,
      vulnerabilities: []
    });

    // Simulate scanning progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 300);

    // Simulate scan completion
    setTimeout(() => {
      setScanning(false);
      clearInterval(interval);
      setProgress(100);
      
      // Generate mock vulnerabilities for the scanned URL
      const vulnerabilities = generateMockVulnerabilities(targetUrl);
      
      setScanResult(prev => ({
        ...prev,
        status: 'Completed',
        progress: 100,
        vulnerabilities
      }));
    }, 3000);
  };

  const getSeverityColor = (severity: Vulnerability['severity']) => {
    switch (severity) {
      case 'Critical': return 'text-red-600';
      case 'High': return 'text-orange-500';
      case 'Medium': return 'text-yellow-500';
      case 'Low': return 'text-blue-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-red-100 text-red-800';
      case 'In Progress': return 'bg-yellow-100 text-yellow-800';
      case 'Fixed': return 'bg-green-100 text-green-800';
      case 'False Positive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Calculate statistics
  const criticalHighCount = scanResult.vulnerabilities.filter(v => 
    v.severity === 'Critical' || v.severity === 'High'
  ).length;
  const mediumCount = scanResult.vulnerabilities.filter(v => 
    v.severity === 'Medium'
  ).length;
  const fixedCount = scanResult.vulnerabilities.filter(v => 
    v.status === 'Fixed'
  ).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-indigo-600" />
              <h1 className="text-2xl font-bold text-gray-900">Web Vulnerability Scanner</h1>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
              <input
                type="url"
                placeholder="Enter target URL (e.g., https://example.com)"
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                className="flex-grow px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
              <button
                onClick={startNewScan}
                disabled={scanning}
                className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {scanning ? (
                  <>
                    <Activity className="animate-spin -ml-1 mr-2 h-4 w-4" />
                    Scanning...
                  </>
                ) : (
                  'Start New Scan'
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar (visible only during scanning) */}
        {scanning && (
          <div className="mb-8">
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Scanning in progress...</span>
                <span className="text-sm font-medium text-gray-700">{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-4 mb-8">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Critical/High</dt>
                    <dd className="text-lg font-medium text-gray-900">{criticalHighCount}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Medium</dt>
                    <dd className="text-lg font-medium text-gray-900">{mediumCount}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Fixed</dt>
                    <dd className="text-lg font-medium text-gray-900">{fixedCount}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Activity className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Total Scans</dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {scanResult.id === '0' ? 0 : 1}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vulnerabilities Table */}
        {scanResult.vulnerabilities.length > 0 && (
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:px-6">
              <h2 className="text-lg font-medium text-gray-900">Latest Scan Results</h2>
              <p className="mt-1 text-sm text-gray-500">
                Target: {scanResult.target} | Scan ID: {scanResult.id}
              </p>
            </div>
            <div className="border-t border-gray-200">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Severity
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Title
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Location
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        CVSS Score
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {scanResult.vulnerabilities.map((vuln) => (
                      <tr key={vuln.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSeverityColor(vuln.severity)}`}>
                            {vuln.severity}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{vuln.title}</div>
                          <div className="text-sm text-gray-500">{vuln.description}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {vuln.location}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {vuln.cvssScore}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(vuln.status)}`}>
                            {vuln.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;