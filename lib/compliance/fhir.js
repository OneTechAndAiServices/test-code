// FHIR R4 Compliance Module
// Fast Healthcare Interoperability Resources implementation

import { COMPLIANCE_FRAMEWORKS, DATA_CLASSIFICATIONS } from './config.js';

export class FHIRCompliance {
  constructor() {
    this.version = COMPLIANCE_FRAMEWORKS.FHIR.version;
    this.baseUrl = COMPLIANCE_FRAMEWORKS.FHIR.baseUrl;
  }

  // FHIR Patient Resource Structure
  createPatientResource(patientData) {
    const resource = {
      resourceType: 'Patient',
      id: patientData.id,
      meta: {
        versionId: '1',
        lastUpdated: new Date().toISOString(),
        security: [{
          system: 'http://terminology.hl7.org/CodeSystem/v3-Confidentiality',
          code: patientData.confidentiality || 'N',
          display: this.getConfidentialityDisplay(patientData.confidentiality || 'N')
        }]
      },
      identifier: [{
        use: 'usual',
        type: {
          coding: [{
            system: 'http://terminology.hl7.org/CodeSystem/v2-0203',
            code: 'MR',
            display: 'Medical record number'
          }]
        },
        system: 'http://gpsurgery.local/patient-id',
        value: patientData.medicalRecordNumber
      }],
      active: patientData.active !== false,
      name: [{
        use: 'official',
        family: patientData.lastName,
        given: [patientData.firstName],
        prefix: patientData.title ? [patientData.title] : undefined
      }],
      telecom: [
        ...(patientData.phone ? [{
          system: 'phone',
          value: patientData.phone,
          use: 'mobile'
        }] : []),
        ...(patientData.email ? [{
          system: 'email',
          value: patientData.email,
          use: 'home'
        }] : [])
      ],
      gender: this.mapGender(patientData.gender),
      birthDate: patientData.dateOfBirth,
      address: patientData.address ? [{
        use: 'home',
        type: 'physical',
        line: [patientData.address.street],
        city: patientData.address.city,
        postalCode: patientData.address.postalCode,
        country: patientData.address.country || 'UK'
      }] : [],
      contact: patientData.emergencyContact ? [{
        relationship: [{
          coding: [{
            system: 'http://terminology.hl7.org/CodeSystem/v2-0131',
            code: 'C',
            display: 'Emergency Contact'
          }]
        }],
        name: {
          family: patientData.emergencyContact.lastName,
          given: [patientData.emergencyContact.firstName]
        },
        telecom: [{
          system: 'phone',
          value: patientData.emergencyContact.phone
        }]
      }] : [],
      generalPractitioner: patientData.primaryPhysician ? [{
        reference: `Practitioner/${patientData.primaryPhysician}`,
        display: patientData.primaryPhysicianName
      }] : []
    };

    return this.validateResource(resource, 'Patient');
  }

  // FHIR Practitioner Resource Structure
  createPractitionerResource(doctorData) {
    const resource = {
      resourceType: 'Practitioner',
      id: doctorData.id,
      meta: {
        versionId: '1',
        lastUpdated: new Date().toISOString()
      },
      identifier: [{
        use: 'official',
        type: {
          coding: [{
            system: 'http://terminology.hl7.org/CodeSystem/v2-0203',
            code: 'PRN',
            display: 'Provider number'
          }]
        },
        system: 'http://gmc-uk.org',
        value: doctorData.gmcNumber
      }],
      active: doctorData.active !== false,
      name: [{
        use: 'official',
        family: doctorData.lastName,
        given: [doctorData.firstName],
        prefix: doctorData.title ? [doctorData.title] : undefined
      }],
      telecom: [
        ...(doctorData.phone ? [{
          system: 'phone',
          value: doctorData.phone,
          use: 'work'
        }] : []),
        ...(doctorData.email ? [{
          system: 'email',
          value: doctorData.email,
          use: 'work'
        }] : [])
      ],
      qualification: doctorData.qualifications ? doctorData.qualifications.map(qual => ({
        identifier: [{
          value: qual.number
        }],
        code: {
          coding: [{
            system: 'http://terminology.hl7.org/CodeSystem/v2-0360',
            code: qual.type,
            display: qual.name
          }]
        },
        period: {
          start: qual.dateObtained
        },
        issuer: {
          display: qual.institution
        }
      })) : []
    };

    return this.validateResource(resource, 'Practitioner');
  }

  // FHIR Appointment Resource Structure
  createAppointmentResource(appointmentData) {
    const resource = {
      resourceType: 'Appointment',
      id: appointmentData.id,
      meta: {
        versionId: '1',
        lastUpdated: new Date().toISOString()
      },
      status: this.mapAppointmentStatus(appointmentData.status),
      serviceCategory: [{
        coding: [{
          system: 'http://terminology.hl7.org/CodeSystem/service-category',
          code: '17',
          display: 'General Practice'
        }]
      }],
      serviceType: [{
        coding: [{
          system: 'http://terminology.hl7.org/CodeSystem/service-type',
          code: appointmentData.serviceType || '124',
          display: appointmentData.serviceTypeName || 'General Consultation'
        }]
      }],
      appointmentType: {
        coding: [{
          system: 'http://terminology.hl7.org/CodeSystem/v2-0276',
          code: appointmentData.type === 'emergency' ? 'EMERGENCY' : 'ROUTINE',
          display: appointmentData.type === 'emergency' ? 'Emergency' : 'Routine'
        }]
      },
      description: appointmentData.description,
      start: appointmentData.startTime,
      end: appointmentData.endTime,
      minutesDuration: appointmentData.duration || 15,
      participant: [
        {
          actor: {
            reference: `Patient/${appointmentData.patientId}`,
            display: appointmentData.patientName
          },
          required: 'required',
          status: 'accepted'
        },
        {
          actor: {
            reference: `Practitioner/${appointmentData.doctorId}`,
            display: appointmentData.doctorName
          },
          required: 'required',
          status: 'accepted'
        }
      ],
      reasonCode: appointmentData.reasonCode ? [{
        coding: [{
          system: 'http://snomed.info/sct',
          code: appointmentData.reasonCode,
          display: appointmentData.reasonText
        }]
      }] : []
    };

    return this.validateResource(resource, 'Appointment');
  }

  // Resource Validation
  validateResource(resource, resourceType) {
    const errors = [];
    
    if (!resource.resourceType) {
      errors.push('Missing required resourceType');
    }
    
    if (resource.resourceType !== resourceType) {
      errors.push(`Invalid resourceType. Expected ${resourceType}, got ${resource.resourceType}`);
    }
    
    if (!resource.id) {
      errors.push('Missing required id');
    }

    // Resource-specific validation
    switch (resourceType) {
      case 'Patient':
        if (!resource.name || resource.name.length === 0) {
          errors.push('Patient must have at least one name');
        }
        break;
      case 'Practitioner':
        if (!resource.name || resource.name.length === 0) {
          errors.push('Practitioner must have at least one name');
        }
        break;
      case 'Appointment':
        if (!resource.status) {
          errors.push('Appointment must have a status');
        }
        if (!resource.start) {
          errors.push('Appointment must have a start time');
        }
        break;
    }

    if (errors.length > 0) {
      throw new Error(`FHIR Resource Validation Failed: ${errors.join(', ')}`);
    }

    return {
      ...resource,
      meta: {
        ...resource.meta,
        profile: [`${this.baseUrl}/StructureDefinition/${resourceType}`]
      }
    };
  }

  // Utility Methods
  mapGender(gender) {
    const genderMap = {
      'male': 'male',
      'female': 'female',
      'other': 'other',
      'unknown': 'unknown'
    };
    return genderMap[gender?.toLowerCase()] || 'unknown';
  }

  mapAppointmentStatus(status) {
    const statusMap = {
      'scheduled': 'booked',
      'confirmed': 'booked',
      'cancelled': 'cancelled',
      'completed': 'fulfilled',
      'no-show': 'noshow'
    };
    return statusMap[status] || 'proposed';
  }

  getConfidentialityDisplay(code) {
    const displays = {
      'U': 'Unrestricted',
      'L': 'Low',
      'M': 'Moderate',
      'N': 'Normal',
      'R': 'Restricted',
      'V': 'Very restricted'
    };
    return displays[code] || 'Normal';
  }

  // FHIR Bundle Creation for batch operations
  createBundle(resources, type = 'collection') {
    return {
      resourceType: 'Bundle',
      id: `bundle-${Date.now()}`,
      meta: {
        lastUpdated: new Date().toISOString()
      },
      type: type,
      entry: resources.map(resource => ({
        resource: resource,
        fullUrl: `${this.baseUrl}/${resource.resourceType}/${resource.id}`
      }))
    };
  }

  // Search Parameters for FHIR queries
  buildSearchParams(resourceType, filters) {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value);
      }
    });

    return params.toString();
  }
}

export const fhirCompliance = new FHIRCompliance();