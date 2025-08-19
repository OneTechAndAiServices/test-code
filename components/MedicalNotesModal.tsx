import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';
import { FileText, Download, Mail, Save, User, Stethoscope, Calendar, Clock, X, AlertCircle } from 'lucide-react';

interface MedicalNotesModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: any;
  doctor: any;
}

export function MedicalNotesModal({ isOpen, onClose, appointment, doctor }: MedicalNotesModalProps) {
  const [medicalNotes, setMedicalNotes] = useState({
    chiefComplaint: '',
    historyPresentIllness: '',
    pastMedicalHistory: '',
    physicalExamination: '',
    investigations: '',
    diagnosis: '',
    managementPlan: '',
    followUp: '',
    additionalNotes: ''
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isSendingEmail, setIsSendingEmail] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    setTimeout(() => {
      toast.success('Medical notes saved successfully');
      setIsSaving(false);
    }, 1000);
  };

  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true);
    setTimeout(() => {
      toast.success('Medical notes downloaded as PDF');
      setIsGeneratingPDF(false);
    }, 2000);
  };

  const handleEmailPatient = async () => {
    setIsSendingEmail(true);
    setTimeout(() => {
      toast.success(`Medical notes sent to ${appointment.patientEmail}`);
      setIsSendingEmail(false);
    }, 2000);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour24 = parseInt(hours);
    const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
    const ampm = hour24 >= 12 ? 'PM' : 'AM';
    return `${hour12}:${minutes} ${ampm}`;
  };

  if (!appointment || !doctor) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="sr-only">
          <DialogTitle>Medical Notes</DialogTitle>
          <DialogDescription>
            Record comprehensive medical notes for patient consultation
          </DialogDescription>
        </DialogHeader>

        {/* Professional Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 -mx-6 -mt-6 px-6 py-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Medical Notes</h1>
                <p className="text-sm text-gray-600">Comprehensive patient consultation record</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-blue-50 border-blue-200 text-blue-700 text-xs px-2 py-1">
                <Calendar className="w-3 h-3 mr-1" />
                {formatDate(appointment.date)}
              </Badge>
              <Badge variant="outline" className="bg-green-50 border-green-200 text-green-700 text-xs px-2 py-1">
                <Clock className="w-3 h-3 mr-1" />
                {formatTime(appointment.time)}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="rounded-full w-8 h-8 p-0"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="space-y-6">
          {/* Patient & Doctor Information Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Patient Information */}
            <Card className="border-0 shadow-sm bg-blue-50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-blue-700">
                  <User className="w-4 h-4" />
                  Patient Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="font-medium text-blue-800">{appointment.patientName || appointment.patient}</p>
                  <p className="text-blue-700">
                    {appointment.patientDOB ? 
                      `${formatDate(appointment.patientDOB)} (Age: ${new Date().getFullYear() - new Date(appointment.patientDOB).getFullYear()})`
                      : 'DOB not provided'
                    }
                  </p>
                  <p className="text-blue-700">{appointment.patientPhone}</p>
                  <p className="text-blue-700">{appointment.patientEmail}</p>
                </div>
                {appointment.patientAllergies && (
                  <div className="bg-red-100 border-l-4 border-red-400 p-3 rounded-r">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600" />
                      <p className="font-medium text-red-800 text-xs">ALLERGIES</p>
                    </div>
                    <p className="text-red-700 font-medium text-sm">{appointment.patientAllergies}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Doctor Information */}
            <Card className="border-0 shadow-sm bg-green-50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-green-700">
                  <Stethoscope className="w-4 h-4" />
                  Attending Doctor
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="font-medium text-green-800">{doctor.name}</p>
                  <p className="text-green-700">Reg: {doctor.licenseNumber}</p>
                  <p className="text-green-700">{doctor.phone}</p>
                  <p className="text-green-700">{doctor.email}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chief Complaint & History */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900">Chief Complaint & History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="chiefComplaint" className="text-sm font-semibold text-gray-800 mb-2 block">
                  Chief Complaint
                </Label>
                <Textarea
                  id="chiefComplaint"
                  value={medicalNotes.chiefComplaint}
                  onChange={(e) => setMedicalNotes(prev => ({ ...prev, chiefComplaint: e.target.value }))}
                  placeholder="Patient's primary complaint and presenting symptoms..."
                  className="min-h-[80px] text-sm"
                />
              </div>

              <div>
                <Label htmlFor="historyPresentIllness" className="text-sm font-semibold text-gray-800 mb-2 block">
                  History of Present Illness
                </Label>
                <Textarea
                  id="historyPresentIllness"
                  value={medicalNotes.historyPresentIllness}
                  onChange={(e) => setMedicalNotes(prev => ({ ...prev, historyPresentIllness: e.target.value }))}
                  placeholder="Detailed history of current illness, onset, duration, associated symptoms..."
                  className="min-h-[100px] text-sm"
                />
              </div>

              <div>
                <Label htmlFor="pastMedicalHistory" className="text-sm font-semibold text-gray-800 mb-2 block">
                  Past Medical History
                </Label>
                <Textarea
                  id="pastMedicalHistory"
                  value={medicalNotes.pastMedicalHistory}
                  onChange={(e) => setMedicalNotes(prev => ({ ...prev, pastMedicalHistory: e.target.value }))}
                  placeholder="Previous medical conditions, surgeries, hospitalizations..."
                  className="min-h-[80px] text-sm"
                />
              </div>
            </CardContent>
          </Card>

          {/* Physical Examination */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900">Physical Examination</CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <Label htmlFor="physicalExamination" className="text-sm font-semibold text-gray-800 mb-2 block">
                  Examination Findings
                </Label>
                <Textarea
                  id="physicalExamination"
                  value={medicalNotes.physicalExamination}
                  onChange={(e) => setMedicalNotes(prev => ({ ...prev, physicalExamination: e.target.value }))}
                  placeholder="Vital signs, general appearance, system examination findings..."
                  className="min-h-[100px] text-sm"
                />
              </div>
            </CardContent>
          </Card>

          {/* Investigations & Diagnosis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg text-gray-900">Investigations</CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <Label htmlFor="investigations" className="text-sm font-semibold text-gray-800 mb-2 block">
                    Tests & Results
                  </Label>
                  <Textarea
                    id="investigations"
                    value={medicalNotes.investigations}
                    onChange={(e) => setMedicalNotes(prev => ({ ...prev, investigations: e.target.value }))}
                    placeholder="Laboratory tests, imaging, other investigations..."
                    className="min-h-[100px] text-sm"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg text-gray-900">Diagnosis</CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <Label htmlFor="diagnosis" className="text-sm font-semibold text-gray-800 mb-2 block">
                    Clinical Diagnosis
                  </Label>
                  <Textarea
                    id="diagnosis"
                    value={medicalNotes.diagnosis}
                    onChange={(e) => setMedicalNotes(prev => ({ ...prev, diagnosis: e.target.value }))}
                    placeholder="Primary diagnosis, secondary diagnoses..."
                    className="min-h-[100px] text-sm"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Management Plan */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900">Treatment Plan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="managementPlan" className="text-sm font-semibold text-gray-800 mb-2 block">
                  Management Plan
                </Label>
                <Textarea
                  id="managementPlan"
                  value={medicalNotes.managementPlan}
                  onChange={(e) => setMedicalNotes(prev => ({ ...prev, managementPlan: e.target.value }))}
                  placeholder="Treatment plan, medications, lifestyle advice..."
                  className="min-h-[100px] text-sm"
                />
              </div>

              <div>
                <Label htmlFor="followUp" className="text-sm font-semibold text-gray-800 mb-2 block">
                  Follow-up Instructions
                </Label>
                <Textarea
                  id="followUp"
                  value={medicalNotes.followUp}
                  onChange={(e) => setMedicalNotes(prev => ({ ...prev, followUp: e.target.value }))}
                  placeholder="Follow-up appointments, monitoring requirements..."
                  className="min-h-[80px] text-sm"
                />
              </div>

              <div>
                <Label htmlFor="additionalNotes" className="text-sm font-semibold text-gray-800 mb-2 block">
                  Additional Notes
                </Label>
                <Textarea
                  id="additionalNotes"
                  value={medicalNotes.additionalNotes}
                  onChange={(e) => setMedicalNotes(prev => ({ ...prev, additionalNotes: e.target.value }))}
                  placeholder="Any additional observations, notes, or comments..."
                  className="min-h-[80px] text-sm"
                />
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={handleDownloadPDF}
                disabled={isGeneratingPDF}
                className="h-10 px-4"
              >
                {isGeneratingPDF ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
                ) : (
                  <Download className="w-4 h-4 mr-2" />
                )}
                Download PDF
              </Button>
              
              <Button
                variant="outline"
                onClick={handleEmailPatient}
                disabled={isSendingEmail}
                className="h-10 px-4"
              >
                {isSendingEmail ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
                ) : (
                  <Mail className="w-4 h-4 mr-2" />
                )}
                Email Patient
              </Button>
            </div>
            
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose} className="h-10 px-6">
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={isSaving} className="h-10 px-6 bg-blue-600 hover:bg-blue-700">
                {isSaving ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                ) : (
                  <Save className="w-4 h-4 mr-2" />
                )}
                Save Notes
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}