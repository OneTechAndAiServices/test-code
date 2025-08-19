import React from 'react';
import { LegalDocument } from '../admin/types';

interface CookiePolicyProps {
  legalDocument: LegalDocument;
}

export function CookiePolicy({ legalDocument }: CookiePolicyProps) {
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
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-8">
            <p className="text-orange-900 mb-0">
              This cookie policy explains how HealthCare Plus uses cookies and similar technologies to recognize you when you visit our website. 
              It explains what these technologies are and why we use them, as well as your rights to control our use of them.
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
              If you have any questions about our use of cookies, please contact us:
            </p>
            <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
              <li>Email: cookies@healthcareplus.com</li>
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