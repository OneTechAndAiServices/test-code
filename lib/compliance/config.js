// Medical-Grade Compliance Configuration
// FHIR R4, GDPR, HIPAA, and SOC2 compliance framework

export const COMPLIANCE_FRAMEWORKS = {
  FHIR: {
    version: 'R4',
    baseUrl: 'http://hl7.org/fhir',
    resourceTypes: [
      'Patient', 'Practitioner', 'Appointment', 'Encounter',
      'Observation', 'DiagnosticReport', 'MedicationRequest',
      'AllergyIntolerance', 'Condition', 'Procedure'
    ],
    securityLabels: {
      restricted: 'R',
      normal: 'N',
      unrestricted: 'U'
    }
  },
  GDPR: {
    lawfulBases: [
      'consent', 'contract', 'legal_obligation',
      'vital_interests', 'public_task', 'legitimate_interests'
    ],
    dataSubjectRights: [
      'access', 'rectification', 'erasure', 'restrict_processing',
      'data_portability', 'object', 'automated_decision_making'
    ],
    retentionPeriods: {
      medical_records: 25 * 365, // 25 years in days
      appointment_data: 7 * 365, // 7 years
      audit_logs: 6 * 365, // 6 years
      consent_records: 3 * 365 // 3 years after withdrawal
    }
  },
  HIPAA: {
    safeguards: {
      administrative: [
        'security_officer', 'workforce_training', 'access_management',
        'incident_procedures', 'contingency_plan', 'security_awareness'
      ],
      physical: [
        'facility_access', 'workstation_security', 'device_controls',
        'media_controls'
      ],
      technical: [
        'access_control', 'audit_controls', 'integrity',
        'person_authentication', 'transmission_security'
      ]
    },
    breachThresholds: {
      notification_time: 60, // minutes for internal notification
      hhs_reporting_time: 60 * 24, // days for HHS reporting
      individual_notification_time: 60 * 24, // days for individual notification
      media_notification_threshold: 500 // affected individuals
    }
  },
  SOC2: {
    trustPrinciples: [
      'security', 'availability', 'processing_integrity',
      'confidentiality', 'privacy'
    ],
    controls: {
      cc1: 'control_environment',
      cc2: 'communication_information',
      cc3: 'risk_assessment',
      cc4: 'monitoring_activities',
      cc5: 'control_activities',
      cc6: 'logical_physical_access',
      cc7: 'system_operations',
      cc8: 'change_management',
      cc9: 'risk_mitigation'
    }
  }
};

export const DATA_CLASSIFICATIONS = {
  PHI: 'protected_health_information',
  PII: 'personally_identifiable_information',
  SENSITIVE: 'sensitive_personal_data',
  CLINICAL: 'clinical_data',
  FINANCIAL: 'financial_information',
  PUBLIC: 'public_information'
};

export const ENCRYPTION_REQUIREMENTS = {
  at_rest: {
    algorithm: 'AES-256-GCM',
    key_rotation: 90, // days
    required_classifications: ['PHI', 'PII', 'SENSITIVE', 'CLINICAL', 'FINANCIAL']
  },
  in_transit: {
    protocol: 'TLS 1.3',
    cipher_suites: [
      'TLS_AES_256_GCM_SHA384',
      'TLS_CHACHA20_POLY1305_SHA256'
    ],
    certificate_validation: true
  },
  in_use: {
    memory_encryption: true,
    secure_enclaves: true,
    key_escrow: false
  }
};

export const AUDIT_REQUIREMENTS = {
  events: [
    'user_login', 'user_logout', 'data_access', 'data_modification',
    'data_deletion', 'export_request', 'consent_change', 'breach_detection',
    'system_configuration', 'backup_restore', 'user_creation', 'role_change'
  ],
  retention: 7 * 365, // 7 years in days
  integrity_protection: true,
  real_time_monitoring: true
};

export const COMPLIANCE_REGIONS = {
  UK: ['GDPR', 'UK_DPA', 'NHS_DSP'],
  EU: ['GDPR', 'MDR', 'NIS2'],
  US: ['HIPAA', 'HITECH', 'SOC2'],
  IRELAND: ['GDPR', 'DPA_2018', 'HSE_GUIDELINES'],
  INTERNATIONAL: ['ISO27001', 'ISO13485', 'SOC2']
};