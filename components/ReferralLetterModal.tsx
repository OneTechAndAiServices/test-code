import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';
import { UserCheck, Download, Mail, Save, User, Stethoscope, Calendar, Clock, Building, X, Send, AlertCircle } from 'lucide-react';

interface ReferralLetterModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: any;
  doctor: any;
}

export function ReferralLetterModal({ isOpen, onClose, appointment, doctor }: ReferralLetterModalProps) {
  const [referralData, setReferralData] = useState({
    urgency: 'routine',
    specialty: '',
    consultantName: '',
    hospitalClinic: '',
    reasonForReferral: '',
    relevantHistory: '',
    currentMedications: '',
    investigationsCompleted: '',
    patientInformed: 'yes',
    additionalNotes: ''
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isSendingEmail, setIsSendingEmail] = useState(false);

  const specialties = [
    'Cardiology', 'Dermatology', 'Endocrinology', 'Gastroenterology', 
    'Neurology', 'Oncology', 'Orthopedics', 'Psychiatry', 'Pulmonology',
    'Rheumatology', 'Urology', 'Gynecology', 'Ophthalmology', 'ENT',
    'General Surgery', 'Plastic Surgery', 'Radiology', 'Pathology'
  ];

  const handleSave = async () => {
    setIsSaving(true);
    setTimeout(() => {
      toast.success('Referral letter saved successfully');
      setIsSaving(false);
    }, 1000);
  };

  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true);
    setTimeout(() => {
      toast.success('Referral letter downloaded as PDF');
      setIsGeneratingPDF(false);
    }, 2000);
  };

  const handleEmailSpecialist = async () => {
    setIsSendingEmail(true);
    setTimeout(() => {
      toast.success(`Referral letter sent to ${referralData.specialty} department`);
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
          <DialogTitle>Referral Letter</DialogTitle>
          <DialogDescription>
            Create specialist referral letters with comprehensive patient information
          </DialogDescription>
        </DialogHeader>

        {/* Professional Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 -mx-6 -mt-6 px-6 py-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Specialist Referral Letter</h1>
                <p className="text-sm text-gray-600">Create comprehensive referral documentation</p>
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
                  <p className="text-blue-700">{appointment.patientAddress || 'Address not provided'}</p>
                  <p className="text-blue-700">{appointment.patientPhone}</p>
                  <p className="text-blue-700">{appointment.patientEmail}</p>
                </div>
                {appointment.patientAllergies && (
                  <div className="bg-red-100 border-l-4 border-red-400 p-3 rounded-r">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600" />
                      <p className="font-medium text-red-800 text-xs">KNOWN ALLERGIES</p>
                    </div>
                    <p className="text-red-700 font-medium text-sm">{appointment.patientAllergies}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Referring Doctor Information */}
            <Card className="border-0 shadow-sm bg-green-50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-green-700">
                  <Stethoscope className="w-4 h-4" />
                  Referring Doctor
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="font-medium text-green-800">{doctor.name}</p>
                  <p className="text-green-700">Reg: {doctor.licenseNumber}</p>
                  <p className="text-green-700">HealthCare Plus GP Surgery</p>
                  <p className="text-green-700">{doctor.phone}</p>
                  <p className="text-green-700">{doctor.email}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Referral Type & Urgency */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
                <Send className="w-5 h-5 text-orange-600" />
                Referral Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Urgency */}
                <div>
                  <Label className="text-sm font-semibold text-gray-800 mb-3 block">Referral Urgency</Label>
                  <RadioGroup 
                    value={referralData.urgency} 
                    onValueChange={(value) => setReferralData(prev => ({ ...prev, urgency: value }))}
                    className="space-y-2"
                  >
                    <div className="flex items-center space-x-3 border rounded-lg p-3">
                      <RadioGroupItem value="urgent" id="urgent" className="text-red-600" />
                      <Label htmlFor="urgent" className="flex-1 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-red-600 text-sm">Urgent</p>
                            <p className="text-xs text-red-500">Within 2 weeks</p>
                          </div>
                          <Badge className="bg-red-100 text-red-800 border-red-200 text-xs">Priority</Badge>
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 border rounded-lg p-3">
                      <RadioGroupItem value="soon" id="soon" className="text-orange-600" />
                      <Label htmlFor="soon" className="flex-1 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-orange-600 text-sm">Soon</p>
                            <p className="text-xs text-orange-500">Within 6 weeks</p>
                          </div>
                          <Badge className="bg-orange-100 text-orange-800 border-orange-200 text-xs">Expedited</Badge>
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 border rounded-lg p-3">
                      <RadioGroupItem value="routine" id="routine" />
                      <Label htmlFor="routine" className="flex-1 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">Routine</p>
                            <p className="text-xs text-gray-600">Within 18 weeks</p>
                          </div>
                          <Badge variant="secondary" className="text-xs">Standard</Badge>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Specialty */}
                <div>
                  <Label htmlFor="specialty" className="text-sm font-semibold text-gray-800 mb-3 block">
                    Specialty Department *
                  </Label>
                  <Select 
                    value={referralData.specialty}
                    onValueChange={(value) => setReferralData(prev => ({ ...prev, specialty: value }))}
                  >
                    <SelectTrigger className="h-10 text-sm">
                      <SelectValue placeholder="Select specialty department" />
                    </SelectTrigger>
                    <SelectContent>
                      {specialties.map((specialty) => (
                        <SelectItem key={specialty} value={specialty} className="text-sm">
                          {specialty}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              {/* Consultant and Hospital */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="consultantName" className="text-sm font-semibold text-gray-800 mb-2 block">
                    Preferred Consultant (if known)
                  </Label>
                  <Input
                    id="consultantName"
                    value={referralData.consultantName}
                    onChange={(e) => setReferralData(prev => ({ ...prev, consultantName: e.target.value }))}
                    placeholder="e.g., Dr. Smith, Mr. Jones"
                    className="h-10 text-sm"
                  />
                </div>

                <div>
                  <Label htmlFor="hospitalClinic" className="text-sm font-semibold text-gray-800 mb-2 block">
                    Hospital/Clinic
                  </Label>
                  <Input
                    id="hospitalClinic"
                    value={referralData.hospitalClinic}
                    onChange={(e) => setReferralData(prev => ({ ...prev, hospitalClinic: e.target.value }))}
                    placeholder="e.g., Royal Hospital, City Clinic"
                    className="h-10 text-sm"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Clinical Information */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900">Clinical Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Reason for Referral */}
              <div>
                <Label htmlFor="reasonForReferral" className="text-sm font-semibold text-gray-800 mb-2 block">
                  Reason for Referral *
                </Label>
                <Textarea
                  id="reasonForReferral"
                  value={referralData.reasonForReferral}
                  onChange={(e) => setReferralData(prev => ({ ...prev, reasonForReferral: e.target.value }))}
                  placeholder="Please provide a clear reason for the referral and specific questions you want answered..."
                  className="min-h-[100px] text-sm"
                  required
                />
              </div>

              {/* Relevant History */}
              <div>
                <Label htmlFor="relevantHistory" className="text-sm font-semibold text-gray-800 mb-2 block">
                  Relevant Medical History
                </Label>
                <Textarea
                  id="relevantHistory"
                  value={referralData.relevantHistory}
                  onChange={(e) => setReferralData(prev => ({ ...prev, relevantHistory: e.target.value }))}
                  placeholder="Relevant medical history, previous treatments, family history, risk factors..."
                  className="min-h-[100px] text-sm"
                />
              </div>

              {/* Current Medications */}
              <div>
                <Label htmlFor="currentMedications" className="text-sm font-semibold text-gray-800 mb-2 block">
                  Current Medications
                </Label>
                <Textarea
                  id="currentMedications"
                  value={referralData.currentMedications}
                  onChange={(e) => setReferralData(prev => ({ ...prev, currentMedications: e.target.value }))}
                  placeholder="List current medications with dosages and duration..."
                  className="min-h-[80px] text-sm"
                />
              </div>

              {/* Investigations Completed */}
              <div>
                <Label htmlFor="investigationsCompleted" className="text-sm font-semibold text-gray-800 mb-2 block">
                  Investigations Completed
                </Label>
                <Textarea
                  id="investigationsCompleted"
                  value={referralData.investigationsCompleted}
                  onChange={(e) => setReferralData(prev => ({ ...prev, investigationsCompleted: e.target.value }))}
                  placeholder="Blood tests, imaging, ECGs, etc. with dates and results..."
                  className="min-h-[100px] text-sm"
                />
              </div>
            </CardContent>
          </Card>

          {/* Patient Communication & Additional Notes */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900">Patient Communication & Notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Patient Informed */}
              <div>
                <Label className="text-sm font-semibold text-gray-800 mb-3 block">
                  Patient Informed of Referral
                </Label>
                <RadioGroup 
                  value={referralData.patientInformed} 
                  onValueChange={(value) => setReferralData(prev => ({ ...prev, patientInformed: value }))}
                  className="flex gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="informedYes" />
                    <Label htmlFor="informedYes" className="text-sm font-medium">Yes, patient has been informed</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="informedNo" />
                    <Label htmlFor="informedNo" className="text-sm font-medium">No, please inform patient</Label>
                  </div>
                </RadioGroup>
              </div>

              <Separator />

              {/* Additional Notes */}
              <div>
                <Label htmlFor="additionalNotes" className="text-sm font-semibold text-gray-800 mb-2 block">
                  Additional Notes & Information
                </Label>
                <Textarea
                  id="additionalNotes"
                  value={referralData.additionalNotes}
                  onChange={(e) => setReferralData(prev => ({ ...prev, additionalNotes: e.target.value }))}
                  placeholder="Any additional information that may be helpful for the specialist..."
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
                onClick={handleEmailSpecialist}
                disabled={isSendingEmail}
                className="h-10 px-4"
              >
                {isSendingEmail ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
                ) : (
                  <Building className="w-4 h-4 mr-2" />
                )}
                Send to Specialist
              </Button>
            </div>
            
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose} className="h-10 px-6">
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={isSaving} className="h-10 px-6 bg-orange-600 hover:bg-orange-700">
                {isSaving ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                ) : (
                  <Save className="w-4 h-4 mr-2" />
                )}
                Save Referral Letter
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}