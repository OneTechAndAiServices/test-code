import React, { useState } from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  Plus, 
  Save, 
  Eye, 
  Edit, 
  Trash2, 
  FileText, 
  Calendar, 
  Upload, 
  AlertCircle,
  CheckCircle,
  Shield,
  Cookie,
  Scale,
  Lock,
  BookOpen,
  Globe,
  Download
} from 'lucide-react';
import { LegalDocuments, LegalDocument, LegalDocumentSection } from './types';

interface LegalDocumentsModalProps {
  legalDocuments: LegalDocuments;
  setLegalDocuments: (documents: LegalDocuments) => void;
  onClose: () => void;
}

const DOCUMENT_TYPES = [
  {
    key: 'privacyPolicy',
    title: 'Privacy Policy',
    icon: Shield,
    description: 'How you collect, use, and protect user data',
    color: 'text-blue-600'
  },
  {
    key: 'termsOfService',
    title: 'Terms of Service',
    icon: Scale,
    description: 'Legal agreement between you and your users',
    color: 'text-green-600'
  },
  {
    key: 'cookiePolicy',
    title: 'Cookie Policy',
    icon: Cookie,
    description: 'How you use cookies and tracking technologies',
    color: 'text-orange-600'
  },
  {
    key: 'gdprNotice',
    title: 'GDPR Compliance',
    icon: Lock,
    description: 'European data protection compliance notice',
    color: 'text-purple-600'
  }
] as const;

export function LegalDocumentsModal({ legalDocuments, setLegalDocuments, onClose }: LegalDocumentsModalProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [editingDocument, setEditingDocument] = useState<keyof LegalDocuments | null>(null);
  const [editingSection, setEditingSection] = useState<number | null>(null);
  const [previewDocument, setPreviewDocument] = useState<keyof LegalDocuments | null>(null);
  
  // Form states for editing
  const [documentTitle, setDocumentTitle] = useState('');
  const [documentVersion, setDocumentVersion] = useState('');
  const [sectionHeading, setSectionHeading] = useState('');
  const [sectionContent, setSectionContent] = useState('');
  const [sections, setSections] = useState<LegalDocumentSection[]>([]);

  const handleEditDocument = (docType: keyof LegalDocuments) => {
    const document = legalDocuments[docType];
    setEditingDocument(docType);
    setDocumentTitle(document.title);
    setDocumentVersion(document.version);
    setSections([...document.sections]);
    setActiveTab('editor');
  };

  const handleAddSection = () => {
    if (!sectionHeading.trim() || !sectionContent.trim()) {
      alert('Please enter both heading and content for the section');
      return;
    }

    const newSection: LegalDocumentSection = {
      id: Math.max(...sections.map(s => s.id), 0) + 1,
      heading: sectionHeading.trim(),
      content: sectionContent.trim()
    };

    setSections([...sections, newSection]);
    setSectionHeading('');
    setSectionContent('');
  };

  const handleEditSection = (sectionId: number) => {
    const section = sections.find(s => s.id === sectionId);
    if (section) {
      setSectionHeading(section.heading);
      setSectionContent(section.content);
      setEditingSection(sectionId);
    }
  };

  const handleUpdateSection = () => {
    if (!editingSection || !sectionHeading.trim() || !sectionContent.trim()) {
      alert('Please enter both heading and content for the section');
      return;
    }

    const updatedSections = sections.map(section => 
      section.id === editingSection 
        ? { ...section, heading: sectionHeading.trim(), content: sectionContent.trim() }
        : section
    );

    setSections(updatedSections);
    setSectionHeading('');
    setSectionContent('');
    setEditingSection(null);
  };

  const handleDeleteSection = (sectionId: number) => {
    const section = sections.find(s => s.id === sectionId);
    if (section && confirm(`Are you sure you want to delete the section "${section.heading}"?`)) {
      setSections(sections.filter(s => s.id !== sectionId));
    }
  };

  const handleSaveDocument = () => {
    if (!editingDocument || !documentTitle.trim()) {
      alert('Please enter a document title');
      return;
    }

    if (sections.length === 0) {
      alert('Please add at least one section to the document');
      return;
    }

    const updatedDocument: LegalDocument = {
      ...legalDocuments[editingDocument],
      title: documentTitle.trim(),
      version: documentVersion.trim() || '1.0',
      lastUpdated: new Date().toISOString().split('T')[0],
      sections: [...sections]
    };

    const updatedDocuments = {
      ...legalDocuments,
      [editingDocument]: updatedDocument
    };

    setLegalDocuments(updatedDocuments);
    
    // Reset form
    setEditingDocument(null);
    setDocumentTitle('');
    setDocumentVersion('');
    setSections([]);
    setActiveTab('overview');

    setTimeout(() => {
      alert(`✅ ${documentTitle} has been updated successfully!`);
    }, 300);
  };

  const handleToggleDocumentStatus = (docType: keyof LegalDocuments) => {
    const document = legalDocuments[docType];
    const updatedDocument = {
      ...document,
      isActive: !document.isActive,
      lastUpdated: new Date().toISOString().split('T')[0]
    };

    const updatedDocuments = {
      ...legalDocuments,
      [docType]: updatedDocument
    };

    setLegalDocuments(updatedDocuments);

    const statusText = document.isActive ? 'deactivated' : 'activated';
    setTimeout(() => {
      alert(`✅ ${document.title} has been ${statusText}!`);
    }, 200);
  };

  const handlePreviewDocument = (docType: keyof LegalDocuments) => {
    setPreviewDocument(docType);
    setActiveTab('preview');
  };

  const handleCreateNewDocument = () => {
    const newDocType = prompt('Enter document type (privacyPolicy, termsOfService, cookiePolicy, gdprNotice):');
    if (!newDocType || !DOCUMENT_TYPES.find(dt => dt.key === newDocType)) {
      alert('Invalid document type');
      return;
    }

    const newTitle = prompt('Enter document title:');
    if (!newTitle?.trim()) {
      alert('Document title is required');
      return;
    }

    // For simplicity, we'll use the existing document types
    // In a real application, you might want to allow custom document types
    alert('For this demo, please edit existing document types. Custom document creation would be implemented in a full system.');
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{Object.values(legalDocuments).length}</div>
            <p className="text-sm text-muted-foreground">Total Documents</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {Object.values(legalDocuments).filter(doc => doc.isActive).length}
            </div>
            <p className="text-sm text-muted-foreground">Active Documents</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {Math.max(...Object.values(legalDocuments).map(doc => 
                new Date(doc.lastUpdated).getTime()
              )) === new Date(new Date().toISOString().split('T')[0]).getTime() ? '1' : '0'}
            </div>
            <p className="text-sm text-muted-foreground">Updated Today</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {Object.values(legalDocuments).reduce((total, doc) => total + doc.sections.length, 0)}
            </div>
            <p className="text-sm text-muted-foreground">Total Sections</p>
          </CardContent>
        </Card>
      </div>

      {/* Documents List */}
      <div className="space-y-4">
        {DOCUMENT_TYPES.map((docType) => {
          const document = legalDocuments[docType.key];
          const IconComponent = docType.icon;
          
          return (
            <Card key={docType.key}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg bg-gray-100 ${docType.color}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg">{document.title}</h3>
                        <Badge variant={document.isActive ? 'default' : 'outline'}>
                          {document.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{docType.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Version: {document.version}</span>
                        <span>Last Updated: {document.lastUpdated}</span>
                        <span>{document.sections.length} sections</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={document.isActive}
                      onCheckedChange={() => handleToggleDocumentStatus(docType.key)}
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handlePreviewDocument(docType.key)}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      Preview
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEditDocument(docType.key)}
                    >
                      <Edit className="w-3 h-3 mr-1" />
                      Edit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" onClick={handleCreateNewDocument}>
              <Plus className="w-4 h-4 mr-2" />
              Create New Document
            </Button>
            <Button variant="outline" onClick={() => alert('Export functionality would be implemented here')}>
              <Download className="w-4 h-4 mr-2" />
              Export All Documents
            </Button>
            <Button variant="outline" onClick={() => alert('Import functionality would be implemented here')}>
              <Upload className="w-4 h-4 mr-2" />
              Import Documents
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderEditor = () => {
    if (!editingDocument) return null;
    const document = legalDocuments[editingDocument];
    const docType = DOCUMENT_TYPES.find(dt => dt.key === editingDocument);
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Editing: {document.title}</h3>
            <p className="text-sm text-muted-foreground">Last updated: {document.lastUpdated}</p>
          </div>
          <Button onClick={handleSaveDocument}>
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>

        {/* Document Metadata */}
        <Card>
          <CardHeader>
            <CardTitle>Document Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="doc-title">Document Title</Label>
                <Input
                  id="doc-title"
                  value={documentTitle}
                  onChange={(e) => setDocumentTitle(e.target.value)}
                  placeholder="Enter document title"
                />
              </div>
              <div>
                <Label htmlFor="doc-version">Version</Label>
                <Input
                  id="doc-version"
                  value={documentVersion}
                  onChange={(e) => setDocumentVersion(e.target.value)}
                  placeholder="e.g., 1.0, 2.1"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Add/Edit Section */}
        <Card>
          <CardHeader>
            <CardTitle>
              {editingSection ? 'Edit Section' : 'Add New Section'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="section-heading">Section Heading</Label>
              <Input
                id="section-heading"
                value={sectionHeading}
                onChange={(e) => setSectionHeading(e.target.value)}
                placeholder="Enter section heading"
              />
            </div>
            <div>
              <Label htmlFor="section-content">Section Content</Label>
              <Textarea
                id="section-content"
                value={sectionContent}
                onChange={(e) => setSectionContent(e.target.value)}
                placeholder="Enter section content"
                rows={6}
              />
            </div>
            <div className="flex gap-2">
              {editingSection ? (
                <>
                  <Button onClick={handleUpdateSection}>
                    <Save className="w-4 h-4 mr-2" />
                    Update Section
                  </Button>
                  <Button variant="outline" onClick={() => {
                    setEditingSection(null);
                    setSectionHeading('');
                    setSectionContent('');
                  }}>
                    Cancel
                  </Button>
                </>
              ) : (
                <Button onClick={handleAddSection}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Section
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Existing Sections */}
        <Card>
          <CardHeader>
            <CardTitle>Document Sections ({sections.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {sections.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No sections added yet</p>
                <p className="text-sm">Add sections using the form above</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sections.map((section, index) => (
                  <div key={section.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{index + 1}</Badge>
                        <h4 className="font-medium">{section.heading}</h4>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditSection(section.id)}
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeleteSection(section.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{section.content}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderPreview = () => {
    if (!previewDocument) return null;
    const document = legalDocuments[previewDocument];
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Preview: {document.title}</h3>
            <p className="text-sm text-muted-foreground">Version {document.version} • Last updated: {document.lastUpdated}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => window.print()}>
              <Download className="w-4 h-4 mr-2" />
              Print/PDF
            </Button>
            <Button onClick={() => handleEditDocument(previewDocument)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Document
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2">{document.title}</h1>
                <p className="text-muted-foreground">
                  Version {document.version} • Effective Date: {document.lastUpdated}
                </p>
              </div>

              <div className="space-y-8">
                {document.sections.map((section, index) => (
                  <div key={section.id}>
                    <h2 className="text-xl font-semibold mb-4">
                      {index + 1}. {section.heading}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                <p>This document was last updated on {document.lastUpdated}</p>
                <p>For questions about this policy, please contact us at legal@healthcareplus.com</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <BookOpen className="w-5 h-5" />
          Legal Documents Management
        </DialogTitle>
        <DialogDescription>
          Create, edit, and manage your legal documents including privacy policies, terms of service, and compliance notices
        </DialogDescription>
      </DialogHeader>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="editor">Editor</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {renderOverview()}
        </TabsContent>

        <TabsContent value="editor" className="space-y-4">
          {editingDocument ? renderEditor() : (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No Document Selected</h3>
              <p className="text-muted-foreground mb-4">Select a document from the overview to start editing</p>
              <Button onClick={() => setActiveTab('overview')}>
                Go to Overview
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="preview" className="space-y-4">
          {previewDocument ? renderPreview() : (
            <div className="text-center py-12">
              <Eye className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No Document Selected</h3>
              <p className="text-muted-foreground mb-4">Select a document from the overview to preview it</p>
              <Button onClick={() => setActiveTab('overview')}>
                Go to Overview
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>

      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}