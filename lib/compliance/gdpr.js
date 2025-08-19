// GDPR Compliance Module
// General Data Protection Regulation implementation for EU/UK

import { COMPLIANCE_FRAMEWORKS } from './config.js';

export class GDPRCompliance {
  constructor() {
    this.lawfulBases = COMPLIANCE_FRAMEWORKS.GDPR.lawfulBases;
    this.dataSubjectRights = COMPLIANCE_FRAMEWORKS.GDPR.dataSubjectRights;
    this.retentionPeriods = COMPLIANCE_FRAMEWORKS.GDPR.retentionPeriods;
  }

  // Consent Management
  createConsentRecord(consentData) {
    const consent = {
      id: consentData.id || `consent_${Date.now()}`,
      dataSubjectId: consentData.dataSubjectId,
      timestamp: new Date().toISOString(),
      version: consentData.version || '1.0',
      lawfulBasis: consentData.lawfulBasis || 'consent',
      purposes: consentData.purposes || [],
      categories: consentData.categories || [],
      recipients: consentData.recipients || [],
      retentionPeriod: consentData.retentionPeriod,
      source: consentData.source || 'web_form',
      ipAddress: consentData.ipAddress,
      userAgent: consentData.userAgent,
      language: consentData.language || 'en',
      status: 'active',
      withdrawalDate: null,
      withdrawalReason: null,
      metadata: {
        processingActivities: consentData.processingActivities || [],
        dataTransfers: consentData.dataTransfers || [],
        automatedDecisionMaking: consentData.automatedDecisionMaking || false,
        profilingActivities: consentData.profilingActivities || []
      }
    };

    return this.validateConsent(consent);
  }

  // Data Subject Rights Management
  async processDataSubjectRequest(requestData) {
    const request = {
      id: `dsr_${Date.now()}`,
      requestType: requestData.type,
      dataSubjectId: requestData.dataSubjectId,
      requestDate: new Date().toISOString(),
      status: 'received',
      deadline: this.calculateDeadline(requestData.type),
      description: requestData.description,
      verificationStatus: 'pending',
      assignedTo: null,
      completionDate: null,
      responseData: null,
      metadata: {
        contactMethod: requestData.contactMethod,
        urgency: requestData.urgency || 'normal',
        dataCategories: requestData.dataCategories || [],
        processingActivities: requestData.processingActivities || []
      }
    };

    // Validate request
    this.validateDataSubjectRequest(request);

    // Process based on request type
    switch (request.requestType) {
      case 'access':
        return this.processAccessRequest(request);
      case 'rectification':
        return this.processRectificationRequest(request);
      case 'erasure':
        return this.processErasureRequest(request);
      case 'restrict_processing':
        return this.processRestrictionRequest(request);
      case 'data_portability':
        return this.processPortabilityRequest(request);
      case 'object':
        return this.processObjectionRequest(request);
      default:
        throw new Error(`Unsupported request type: ${request.requestType}`);
    }
  }

  // Right of Access (Article 15)
  async processAccessRequest(request) {
    const dataSubject = await this.getDataSubjectData(request.dataSubjectId);
    
    const accessReport = {
      requestId: request.id,
      dataSubjectId: request.dataSubjectId,
      generatedAt: new Date().toISOString(),
      personalData: {
        patientRecords: dataSubject.patientData || {},
        appointments: dataSubject.appointments || [],
        medicalHistory: dataSubject.medicalHistory || [],
        communications: dataSubject.communications || [],
        billingInformation: dataSubject.billing || {}
      },
      processingActivities: [
        {
          purpose: 'Healthcare provision',
          lawfulBasis: 'vital_interests',
          categories: ['health_data', 'contact_information'],
          recipients: ['healthcare_providers', 'emergency_services'],
          retentionPeriod: this.retentionPeriods.medical_records
        },
        {
          purpose: 'Appointment scheduling',
          lawfulBasis: 'contract',
          categories: ['contact_information', 'scheduling_preferences'],
          recipients: ['practice_staff'],
          retentionPeriod: this.retentionPeriods.appointment_data
        }
      ],
      thirdPartySharing: dataSubject.thirdPartySharing || [],
      automaticDecisionMaking: {
        exists: dataSubject.automatedProcessing || false,
        logic: dataSubject.automatedLogic || 'N/A',
        significance: dataSubject.automatedSignificance || 'N/A'
      },
      dataSource: dataSubject.dataSource || 'direct_collection',
      storageLocation: 'EU/UK servers',
      encryptionStatus: 'encrypted_at_rest_and_in_transit'
    };

    return {
      ...request,
      status: 'completed',
      completionDate: new Date().toISOString(),
      responseData: accessReport
    };
  }

  // Right to Rectification (Article 16)
  async processRectificationRequest(request) {
    // Implementation for data correction
    return {
      ...request,
      status: 'in_progress',
      notes: 'Data rectification request being processed by data controller'
    };
  }

  // Right to Erasure (Article 17)
  async processErasureRequest(request) {
    const erasureAssessment = this.assessErasureRequest(request);
    
    if (!erasureAssessment.canErase) {
      return {
        ...request,
        status: 'rejected',
        rejectionReason: erasureAssessment.reason,
        completionDate: new Date().toISOString()
      };
    }

    // Proceed with erasure
    return {
      ...request,
      status: 'approved',
      notes: 'Data erasure approved and scheduled for execution',
      scheduledErasureDate: erasureAssessment.scheduledDate
    };
  }

  // Data Portability (Article 20)
  async processPortabilityRequest(request) {
    const portableData = await this.generatePortableData(request.dataSubjectId);
    
    return {
      ...request,
      status: 'completed',
      completionDate: new Date().toISOString(),
      responseData: {
        format: 'JSON',
        encoding: 'UTF-8',
        data: portableData,
        downloadUrl: `https://secure-download.gpsurgery.com/export/${request.id}`,
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days
      }
    };
  }

  // Privacy Impact Assessment
  conductPIA(processingActivity) {
    const pia = {
      id: `pia_${Date.now()}`,
      activityName: processingActivity.name,
      conductedBy: processingActivity.conductor,
      date: new Date().toISOString(),
      dataTypes: processingActivity.dataTypes,
      purposes: processingActivity.purposes,
      lawfulBasis: processingActivity.lawfulBasis,
      riskAssessment: {
        likelihood: this.assessRiskLikelihood(processingActivity),
        severity: this.assessRiskSeverity(processingActivity),
        overallRisk: null // calculated below
      },
      mitigationMeasures: [
        'Data encryption at rest and in transit',
        'Access controls and authentication',
        'Regular security audits',
        'Staff training on data protection',
        'Incident response procedures',
        'Data backup and recovery procedures'
      ],
      stakeholderConsultation: processingActivity.stakeholderInput || [],
      dpoReview: {
        reviewed: false,
        reviewer: null,
        reviewDate: null,
        recommendations: []
      }
    };

    // Calculate overall risk
    pia.riskAssessment.overallRisk = this.calculateOverallRisk(
      pia.riskAssessment.likelihood,
      pia.riskAssessment.severity
    );

    return pia;
  }

  // Data Protection Officer Functions
  createDPOReport() {
    return {
      reportId: `dpo_report_${Date.now()}`,
      reportingPeriod: {
        start: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(),
        end: new Date().toISOString()
      },
      dataSubjectRequests: {
        total: 0, // To be populated from database
        byType: {
          access: 0,
          rectification: 0,
          erasure: 0,
          restriction: 0,
          portability: 0,
          objection: 0
        },
        responseTime: {
          average: 0,
          withinDeadline: 0
        }
      },
      breachIncidents: {
        total: 0,
        reported: 0,
        resolved: 0
      },
      complianceActivities: [
        'GDPR training for all staff',
        'Privacy policy updates',
        'Data mapping exercise',
        'Vendor due diligence',
        'Security assessment'
      ],
      recommendations: [
        'Continue regular GDPR training',
        'Update data retention schedules',
        'Review third-party data sharing agreements',
        'Implement additional technical safeguards'
      ]
    };
  }

  // Validation Methods
  validateConsent(consent) {
    const errors = [];

    if (!consent.dataSubjectId) errors.push('Data subject ID is required');
    if (!consent.lawfulBasis) errors.push('Lawful basis is required');
    if (!consent.purposes || consent.purposes.length === 0) {
      errors.push('At least one processing purpose is required');
    }

    if (errors.length > 0) {
      throw new Error(`Consent validation failed: ${errors.join(', ')}`);
    }

    return consent;
  }

  validateDataSubjectRequest(request) {
    const validTypes = this.dataSubjectRights;
    
    if (!validTypes.includes(request.requestType)) {
      throw new Error(`Invalid request type: ${request.requestType}`);
    }

    if (!request.dataSubjectId) {
      throw new Error('Data subject ID is required');
    }

    return true;
  }

  // Utility Methods
  calculateDeadline(requestType) {
    const baseDeadline = 30; // days
    const urgentTypes = ['erasure', 'restrict_processing'];
    
    const deadline = urgentTypes.includes(requestType) ? 
      new Date(Date.now() + 15 * 24 * 60 * 60 * 1000) :
      new Date(Date.now() + baseDeadline * 24 * 60 * 60 * 1000);
    
    return deadline.toISOString();
  }

  assessErasureRequest(request) {
    // Reasons that may prevent erasure (Article 17.3)
    const exemptions = [
      'freedom_of_expression',
      'legal_obligation',
      'public_health',
      'archiving_purposes',
      'legal_claims'
    ];

    // For medical data, special considerations apply
    const canErase = !this.hasLegalRetentionRequirement(request.dataSubjectId);
    
    return {
      canErase,
      reason: canErase ? null : 'Medical data retention required by law',
      scheduledDate: canErase ? 
        new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() : 
        null
    };
  }

  hasLegalRetentionRequirement(dataSubjectId) {
    // In healthcare, medical records typically must be retained
    // This would check active treatments, ongoing care, etc.
    return true; // Simplified for example
  }

  assessRiskLikelihood(activity) {
    // Risk likelihood assessment logic
    const factors = [
      activity.dataVolume || 'low',
      activity.sensitivity || 'medium',
      activity.automation || 'low'
    ];
    
    return 'medium'; // Simplified
  }

  assessRiskSeverity(activity) {
    // Risk severity assessment logic
    return activity.dataTypes.includes('health_data') ? 'high' : 'medium';
  }

  calculateOverallRisk(likelihood, severity) {
    const riskMatrix = {
      'low': { 'low': 'low', 'medium': 'low', 'high': 'medium' },
      'medium': { 'low': 'low', 'medium': 'medium', 'high': 'high' },
      'high': { 'low': 'medium', 'medium': 'high', 'high': 'high' }
    };
    
    return riskMatrix[likelihood][severity];
  }

  async getDataSubjectData(dataSubjectId) {
    // This would integrate with the database to retrieve all data
    // for the data subject across all systems
    return {
      patientData: {},
      appointments: [],
      medicalHistory: [],
      communications: [],
      billing: {}
    };
  }

  async generatePortableData(dataSubjectId) {
    const data = await this.getDataSubjectData(dataSubjectId);
    
    // Format data in structured, machine-readable format
    return {
      dataSubject: {
        id: dataSubjectId,
        exportDate: new Date().toISOString(),
        format: 'GDPR_Article_20_Compliant'
      },
      personalData: data,
      metadata: {
        dataController: 'GP Surgery Practice',
        retentionPolicy: 'https://gpsurgery.com/privacy-policy',
        contactDPO: 'dpo@gpsurgery.com'
      }
    };
  }
}

export const gdprCompliance = new GDPRCompliance();