import React from 'react';
import { LegalDocument } from '../admin/types';

interface PrivacyPolicyProps {
  legalDocument: LegalDocument;
}

export function PrivacyPolicy({ legalDocument }: PrivacyPolicyProps) {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">{legalDocument.title}</h1>
          <p className="text-muted-foreground">
            Version {legalDocument.version} • Effective Date: {legalDocument.lastUpdated}
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <p className="text-blue-900 mb-0">
              This privacy policy explains how HealthCare Plus collects, uses, and protects your personal information. 
              We are committed to protecting your privacy and ensuring the security of your personal data.
            </p>
          </div>

          {legalDocument.sections.map((section, index) => (
            <div key={section.id} className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                {index + 1}. {section.heading}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}

          <div className="mt-12 pt-8 border-t">
            <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
            <p className="text-muted-foreground">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
              <li>Email: privacy@healthcareplus.com</li>
              <li>Phone: +44 123 456 7890</li>
              <li>Address: 123 Medical Center Drive, Healthcare City, HC1 2AB</li>
            </ul>
          </div>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>This document was last updated on {legalDocument.lastUpdated}</p>
          </div>
        </div>
      </div>
    </div>
  );
}