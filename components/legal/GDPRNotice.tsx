import React from 'react';
import { LegalDocument } from '../admin/types';

interface GDPRNoticeProps {
  legalDocument: LegalDocument;
}

export function GDPRNotice({ legalDocument }: GDPRNoticeProps) {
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
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-8">
            <p className="text-purple-900 mb-0">
              Under the General Data Protection Regulation (GDPR), you have certain rights regarding your personal data. 
              This notice explains your rights and how we protect your data in compliance with GDPR requirements.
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
            <h2 className="text-2xl font-semibold mb-4">Your GDPR Rights</h2>
            <p className="text-muted-foreground mb-4">
              Under GDPR, you have the following rights:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Right to access your personal data</li>
              <li>Right to rectification of inaccurate data</li>
              <li>Right to erasure ("right to be forgotten")</li>
              <li>Right to restrict processing</li>
              <li>Right to data portability</li>
              <li>Right to object to processing</li>
              <li>Rights related to automated decision making and profiling</li>
            </ul>
          </div>

          <div className="mt-8 pt-8 border-t">
            <h2 className="text-2xl font-semibold mb-4">Contact Our Data Protection Officer</h2>
            <p className="text-muted-foreground">
              To exercise your rights or if you have any questions about GDPR compliance:
            </p>
            <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
              <li>Email: dpo@healthcareplus.com</li>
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