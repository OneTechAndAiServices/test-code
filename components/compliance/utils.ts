import { CheckCircle, AlertTriangle, XCircle, Clock } from 'lucide-react';
import { STATUS_COLORS } from './constants';

export const getStatusIcon = (status: string) => {
  switch (status) {
    case 'compliant':
      return CheckCircle;
    case 'warning':
      return AlertTriangle;
    case 'non-compliant':
      return XCircle;
    default:
      return Clock;
  }
};

export const getStatusColor = (status: string) => {
  return STATUS_COLORS[status as keyof typeof STATUS_COLORS] || STATUS_COLORS.default;
};

export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const fetchComplianceData = async (region: string, projectId: string, token: string) => {
  const response = await fetch(
    `https://${projectId}.supabase.co/functions/v1/make-server-d5d2eeb8/compliance/dashboard?region=${region}`,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }
  );

  if (!response.ok) {
    throw new Error(`Compliance data fetch failed: ${response.statusText}`);
  }

  return response.json();
};

export const getApplicableFrameworks = (region: string) => {
  const frameworks = ['fhir', 'soc2']; // Always applicable
  
  if (['UK', 'EU', 'IRELAND'].includes(region)) {
    frameworks.push('gdpr');
  }
  
  if (region === 'US') {
    frameworks.push('hipaa');
  }
  
  return frameworks;
};

export const calculateRiskLevel = (score: number) => {
  if (score <= 2) return { level: 'Low', color: 'text-green-600' };
  if (score <= 4) return { level: 'Medium', color: 'text-yellow-600' };
  return { level: 'High', color: 'text-red-600' };
};

export const getComplianceGrade = (score: number) => {
  if (score >= 95) return { grade: 'A+', color: 'text-green-600' };
  if (score >= 90) return { grade: 'A', color: 'text-green-600' };
  if (score >= 85) return { grade: 'B+', color: 'text-blue-600' };
  if (score >= 80) return { grade: 'B', color: 'text-blue-600' };
  if (score >= 75) return { grade: 'C+', color: 'text-yellow-600' };
  if (score >= 70) return { grade: 'C', color: 'text-yellow-600' };
  return { grade: 'D', color: 'text-red-600' };
};

export const formatMetricValue = (value: number | string, type: 'number' | 'percentage' | 'days' = 'number') => {
  switch (type) {
    case 'percentage':
      return `${value}%`;
    case 'days':
      return `${value} days`;
    default:
      return typeof value === 'number' ? value.toLocaleString() : value;
  }
};