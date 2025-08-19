export const COMPLIANCE_REGIONS = [
  { value: 'UK', label: 'United Kingdom' },
  { value: 'EU', label: 'European Union' },
  { value: 'US', label: 'United States' },
  { value: 'IRELAND', label: 'Ireland' }
];

export const COMPLIANCE_TABS = [
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'fhir', label: 'FHIR R4' },
  { value: 'gdpr', label: 'GDPR' },
  { value: 'hipaa', label: 'HIPAA' },
  { value: 'soc2', label: 'SOC2' }
];

export const FRAMEWORK_ICONS = {
  fhir: 'Database',
  gdpr: 'Lock',
  hipaa: 'Shield',
  soc2: 'FileCheck'
};

export const FRAMEWORK_COLORS = {
  fhir: 'text-blue-600',
  gdpr: 'text-green-600',
  hipaa: 'text-purple-600',
  soc2: 'text-orange-600'
};

export const STATUS_COLORS = {
  compliant: 'bg-green-100 text-green-800 border-green-200',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'non-compliant': 'bg-red-100 text-red-800 border-red-200',
  default: 'bg-gray-100 text-gray-800 border-gray-200'
};

export const FHIR_RESOURCES = [
  'Patient', 'Practitioner', 'Appointment', 'Encounter',
  'Observation', 'DiagnosticReport', 'MedicationRequest', 'AllergyIntolerance'
];

export const GDPR_RIGHTS = [
  'Right of Access', 'Right to Rectification', 'Right to Erasure',
  'Right to Restriction', 'Right to Portability', 'Right to Object'
];

export const HIPAA_SAFEGUARDS = [
  { name: 'Administrative', items: ['Security Officer', 'Workforce Training', 'Access Management'] },
  { name: 'Physical', items: ['Facility Access', 'Workstation Security', 'Device Controls'] },
  { name: 'Technical', items: ['Access Control', 'Audit Controls', 'Integrity', 'Transmission'] }
];

export const SOC2_PRINCIPLES = [
  { name: 'Security', description: 'Information protection against unauthorized access' },
  { name: 'Availability', description: 'System availability for operation and use' },
  { name: 'Processing Integrity', description: 'Complete, valid, accurate, timely processing' },
  { name: 'Confidentiality', description: 'Designated confidential information protection' },
  { name: 'Privacy', description: 'Personal information collection and use compliance' }
];

export const MOCK_COMPLIANCE_DATA = {
  generated: new Date().toISOString(),
  region: 'UK',
  overallCompliance: 98.5,
  frameworks: {
    fhir: {
      status: 'compliant',
      version: 'R4',
      resourcesManaged: 1250,
      lastValidation: new Date().toISOString()
    },
    gdpr: {
      status: 'compliant',
      activeConsents: 1180,
      dsrProcessed: 24,
      averageResponseTime: '15 days'
    },
    hipaa: {
      status: 'compliant',
      breachIncidents: 0,
      safeguardsImplemented: ['administrative', 'physical', 'technical'],
      lastRiskAssessment: new Date().toISOString()
    },
    soc2: {
      status: 'compliant',
      trustPrinciples: ['security', 'availability', 'confidentiality', 'privacy'],
      lastAudit: '2024-Q1',
      controlsEffectiveness: 98
    }
  },
  metrics: {
    totalAuditEvents: 15420,
    activePatients: 1250,
    complianceScore: 98.5,
    riskScore: 2.1,
    incidentsThisMonth: 0
  },
  alerts: [],
  recommendations: [
    'Continue regular compliance training',
    'Schedule quarterly risk assessment',
    'Update privacy policy for new regulations'
  ]
};