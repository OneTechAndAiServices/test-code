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
import { AlertTriangle, Download, Mail, Save, User, Stethoscope, Calendar, Clock, Building, X, Phone, Zap, AlertCircle } from 'lucide-react';

interface EmergencyReferralModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: any;
  doctor: any;
}

export function EmergencyReferralModal({ isOpen, onClose, appointment, doctor }: EmergencyReferralModalProps) {
  const [referralData, setReferralData] = useState({
    urgencyLevel: 'immediate',
    specialty: '',
    consultantName: '',
    hospitalClinic: '',
    emergencyReason: '',
    vitalSigns: '',
    clinicalPresentation: '',
    immediateActions: '',
    stabilizingMeasures: '',
    transportMethod: 'ambulance',
    patientInformed: 'yes',
    familyContacted: 'no',
    emergencyContact: '',
    additionalNotes: ''
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isSendingUrgent, setIsSendingUrgent] = useState(false);

  const emergencySpecialties = [
    'Emergency Medicine', 'Cardiology', 'Neurology', 'General Surgery', 
    'Trauma Surgery', 'Intensive Care', 'Respiratory Medicine', 'Gastroenterology',
    'Nephrology', 'Endocrinology', 'Hematology', 'Oncology', 'Infectious Diseases',
    'Psychiatry', 'Obstetrics & Gynecology', 'Pediatrics', 'Orthopedics'
  ];

  const transportMethods = [
    'Emergency Ambulance', 'Air Ambulance', 'Police Escort', 'Private Transport (Urgent)', 'Patient Transport Service'
  ];

  const handleSave = async () => {
    setIsSaving(true);
    setTimeout(() => {
      toast.success('Emergency referral saved successfully');
      setIsSaving(false);
    }, 1000);
  };

  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true);
    setTimeout(() => {
      toast.success('Emergency referral downloaded as PDF');
      setIsGeneratingPDF(false);
    }, 2000);
  };

  const handleSendUrgent = async () => {
    setIsSendingUrgent(true);
    setTimeout(() => {
      toast.success(`URGENT: Emergency referral sent to ${referralData.specialty} department and emergency services`);
      setIsSendingUrgent(false);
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
          <DialogTitle>Emergency Referral</DialogTitle>
          <DialogDescription>
            Create urgent emergency referral for immediate specialist intervention
          </DialogDescription>
        </DialogHeader>

        {/* Emergency Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-red-50 to-red-100 border-b-2 border-red-300 -mx-6 -mt-6 px-6 py-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center animate-pulse">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-red-900 flex items-center gap-2">
                  EMERGENCY REFERRAL
                  <Zap className="w-5 h-5 text-red-600" />
                </h1>
                <p className="text-sm text-red-700 font-medium">URGENT - Immediate specialist intervention required</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-red-600 text-white text-xs px-3 py-1 animate-pulse">
                <AlertTriangle className="w-3 h-3 mr-1" />
                EMERGENCY
              </Badge>
              <Badge variant="outline" className="bg-red-50 border-red-300 text-red-700 text-xs px-2 py-1">
                <Calendar className="w-3 h-3 mr-1" />
                {formatDate(appointment.date)}
              </Badge>
              <Badge variant="outline" className="bg-red-50 border-red-300 text-red-700 text-xs px-2 py-1">
                <Clock className="w-3 h-3 mr-1" />
                {formatTime(appointment.time)}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="rounded-full w-8 h-8 p-0 hover:bg-red-100"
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
            <Card className="border-2 border-red-200 shadow-sm bg-red-50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-red-800">
                  <User className="w-4 h-4" />
                  Patient Details - EMERGENCY
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="font-semibold text-red-900">{appointment.patientName || appointment.patient}</p>
                  <p className="text-red-800">
                    {appointment.patientDOB ? 
                      `${formatDate(appointment.patientDOB)} (Age: ${new Date().getFullYear() - new Date(appointment.patientDOB).getFullYear()})`
                      : 'DOB not provided'
                    }
                  </p>
                  <p className="text-red-800">{appointment.patientAddress || 'Address not provided'}</p>
                  <p className="text-red-800 font-medium flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    {appointment.patientPhone}
                  </p>
                  <p className="text-red-800">{appointment.patientEmail}</p>
                </div>
                {appointment.patientAllergies && (
                  <div className="bg-red-200 border-l-4 border-red-600 p-3 rounded-r">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-800" />
                      <p className="font-bold text-red-900 text-xs">CRITICAL ALLERGIES</p>
                    </div>
                    <p className="text-red-800 font-bold text-sm">{appointment.patientAllergies}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Referring Doctor Information */}
            <Card className="border-2 border-green-200 shadow-sm bg-green-50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-green-800">
                  <Stethoscope className="w-4 h-4" />
                  Referring Doctor
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="font-semibold text-green-900">{doctor.name}</p>
                  <p className="text-green-800">Reg: {doctor.licenseNumber}</p>
                  <p className="text-green-800">HealthCare Plus GP Surgery</p>
                  <p className="text-green-800 font-medium flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    {doctor.phone}
                  </p>
                  <p className="text-green-800">{doctor.email}</p>
                  <p className="text-green-800 text-xs font-medium">
                    Referral Time: {new Date().toLocaleTimeString('en-GB')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Emergency Priority & Department */}
          <Card className="border-2 border-orange-200 shadow-sm bg-orange-50">
            <CardHeader>
              <CardTitle className="text-lg text-orange-900 flex items-center gap-2">
                <Zap className="w-5 h-5 text-orange-700" />
                Emergency Classification
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Urgency Level */}
                <div>
                  <Label className="text-sm font-semibold text-orange-900 mb-3 block">Emergency Priority Level</Label>
                  <RadioGroup 
                    value={referralData.urgencyLevel} 
                    onValueChange={(value) => setReferralData(prev => ({ ...prev, urgencyLevel: value }))}
                    className="space-y-2"
                  >
                    <div className="flex items-center space-x-3 border-2 border-red-300 bg-red-100 rounded-lg p-3">
                      <RadioGroupItem value="immediate" id="immediate" className="text-red-700" />
                      <Label htmlFor="immediate" className="flex-1 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-bold text-red-800 text-sm">IMMEDIATE</p>
                            <p className="text-xs text-red-700">Life-threatening - within minutes</p>
                          </div>
                          <Badge className="bg-red-700 text-white text-xs animate-pulse">CRITICAL</Badge>
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 border-2 border-orange-300 bg-orange-100 rounded-lg p-3">
                      <RadioGroupItem value="urgent" id="emergencyUrgent" className="text-orange-700" />
                      <Label htmlFor="emergencyUrgent" className="flex-1 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-bold text-orange-800 text-sm">URGENT</p>
                            <p className="text-xs text-orange-700">Within 1 hour</p>
                          </div>
                          <Badge className="bg-orange-700 text-white text-xs">HIGH</Badge>
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 border-2 border-yellow-300 bg-yellow-100 rounded-lg p-3">
                      <RadioGroupItem value="emergency" id="emergency" className="text-yellow-700" />
                      <Label htmlFor="emergency" className="flex-1 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-bold text-yellow-800 text-sm">EMERGENCY</p>
                            <p className="text-xs text-yellow-700">Within 4 hours</p>
                          </div>
                          <Badge className="bg-yellow-700 text-white text-xs">MEDIUM</Badge>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Emergency Specialty */}
                <div>
                  <Label htmlFor="specialty" className="text-sm font-semibold text-orange-900 mb-3 block">
                    Emergency Specialty Department *
                  </Label>
                  <Select 
                    value={referralData.specialty}
                    onValueChange={(value) => setReferralData(prev => ({ ...prev, specialty: value }))}
                  >
                    <SelectTrigger className="h-10 text-sm border-2 border-orange-300">
                      <SelectValue placeholder="Select emergency department" />
                    </SelectTrigger>
                    <SelectContent>
                      {emergencySpecialties.map((specialty) => (
                        <SelectItem key={specialty} value={specialty} className="text-sm">
                          {specialty}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              {/* Hospital and Transport */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hospitalClinic" className="text-sm font-semibold text-orange-900 mb-2 block">
                    Receiving Hospital/Emergency Unit *
                  </Label>
                  <Input
                    id="hospitalClinic"
                    value={referralData.hospitalClinic}
                    onChange={(e) => setReferralData(prev => ({ ...prev, hospitalClinic: e.target.value }))}
                    placeholder="e.g., City General A&E, Regional Trauma Center"
                    className="h-10 text-sm border-2 border-orange-300"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="transportMethod" className="text-sm font-semibold text-orange-900 mb-2 block">
                    Transport Method *
                  </Label>
                  <Select 
                    value={referralData.transportMethod}
                    onValueChange={(value) => setReferralData(prev => ({ ...prev, transportMethod: value }))}
                  >
                    <SelectTrigger className="h-10 border-2 border-orange-300">
                      <SelectValue placeholder="Select transport method" />
                    </SelectTrigger>
                    <SelectContent>
                      {transportMethods.map((method) => (
                        <SelectItem key={method} value={method} className="text-sm">
                          {method}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Clinical Information */}
          <Card className="border-2 border-red-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-red-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Emergency Clinical Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Emergency Reason */}
              <div>
                <Label htmlFor="emergencyReason" className="text-sm font-semibold text-red-900 mb-2 block">
                  Emergency Reason & Chief Complaint *
                </Label>
                <Textarea
                  id="emergencyReason"
                  value={referralData.emergencyReason}
                  onChange={(e) => setReferralData(prev => ({ ...prev, emergencyReason: e.target.value }))}
                  placeholder="URGENT: Describe the emergency situation requiring immediate intervention..."
                  className="min-h-[100px] text-sm border-2 border-red-300 focus:border-red-500"
                  required
                />
              </div>

              {/* Vital Signs */}
              <div>
                <Label htmlFor="vitalSigns" className="text-sm font-semibold text-red-900 mb-2 block">
                  Current Vital Signs & Observations *
                </Label>
                <Textarea
                  id="vitalSigns"
                  value={referralData.vitalSigns}
                  onChange={(e) => setReferralData(prev => ({ ...prev, vitalSigns: e.target.value }))}
                  placeholder="BP, HR, RR, O2 Sats, Temp, GCS, Pain Score, Blood Glucose..."
                  className="min-h-[80px] text-sm border-2 border-red-300 focus:border-red-500"
                  required
                />
              </div>

              {/* Clinical Presentation */}
              <div>
                <Label htmlFor="clinicalPresentation" className="text-sm font-semibold text-red-900 mb-2 block">
                  Clinical Presentation & Examination Findings
                </Label>
                <Textarea
                  id="clinicalPresentation"
                  value={referralData.clinicalPresentation}
                  onChange={(e) => setReferralData(prev => ({ ...prev, clinicalPresentation: e.target.value }))}
                  placeholder="Current clinical status, examination findings, neurological status..."
                  className="min-h-[100px] text-sm border-2 border-red-300 focus:border-red-500"
                />
              </div>

              {/* Immediate Actions */}
              <div>
                <Label htmlFor="immediateActions" className="text-sm font-semibold text-red-900 mb-2 block">
                  Immediate Actions Taken
                </Label>
                <Textarea
                  id="immediateActions"
                  value={referralData.immediateActions}
                  onChange={(e) => setReferralData(prev => ({ ...prev, immediateActions: e.target.value }))}
                  placeholder="Emergency treatments administered, medications given, interventions performed..."
                  className="min-h-[80px] text-sm border-2 border-red-300 focus:border-red-500"
                />
              </div>

              {/* Stabilizing Measures */}
              <div>
                <Label htmlFor="stabilizingMeasures" className="text-sm font-semibold text-red-900 mb-2 block">
                  Current Stabilizing Measures
                </Label>
                <Textarea
                  id="stabilizingMeasures"
                  value={referralData.stabilizingMeasures}
                  onChange={(e) => setReferralData(prev => ({ ...prev, stabilizingMeasures: e.target.value }))}
                  placeholder="Ongoing treatments, monitoring, supportive care being provided..."
                  className="min-h-[80px] text-sm border-2 border-red-300 focus:border-red-500"
                />
              </div>
            </CardContent>
          </Card>

          {/* Communication & Contact */}
          <Card className="border-2 border-blue-200 shadow-sm bg-blue-50">
            <CardHeader>
              <CardTitle className="text-lg text-blue-900">Emergency Communication</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Communication Status */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm font-semibold text-blue-900 mb-3 block">
                    Patient Informed of Emergency Referral
                  </Label>
                  <RadioGroup 
                    value={referralData.patientInformed} 
                    onValueChange={(value) => setReferralData(prev => ({ ...prev, patientInformed: value }))}
                    className="flex gap-6"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="yes" id="patientInformedYes" />
                      <Label htmlFor="patientInformedYes" className="text-sm font-medium">Yes, informed</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="no" id="patientInformedNo" />
                      <Label htmlFor="patientInformedNo" className="text-sm font-medium">Unable to inform</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <Label className="text-sm font-semibold text-blue-900 mb-3 block">
                    Family/Next of Kin Contacted
                  </Label>
                  <RadioGroup 
                    value={referralData.familyContacted} 
                    onValueChange={(value) => setReferralData(prev => ({ ...prev, familyContacted: value }))}
                    className="flex gap-6"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="yes" id="familyContactedYes" />
                      <Label htmlFor="familyContactedYes" className="text-sm font-medium">Yes, contacted</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="no" id="familyContactedNo" />
                      <Label htmlFor="familyContactedNo" className="text-sm font-medium">Not yet contacted</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              <div>
                <Label htmlFor="emergencyContact" className="text-sm font-semibold text-blue-900 mb-2 block">
                  Emergency Contact Details
                </Label>
                <Input
                  id="emergencyContact"
                  value={referralData.emergencyContact}
                  onChange={(e) => setReferralData(prev => ({ ...prev, emergencyContact: e.target.value }))}
                  placeholder="Next of kin name and contact number..."
                  className="h-10 text-sm border-2 border-blue-300"
                />
              </div>

              <Separator />

              {/* Additional Emergency Notes */}
              <div>
                <Label htmlFor="additionalNotes" className="text-sm font-semibold text-blue-900 mb-2 block">
                  Additional Emergency Information
                </Label>
                <Textarea
                  id="additionalNotes"
                  value={referralData.additionalNotes}
                  onChange={(e) => setReferralData(prev => ({ ...prev, additionalNotes: e.target.value }))}
                  placeholder="Any other critical information for receiving team..."
                  className="min-h-[80px] text-sm border-2 border-blue-300"
                />
              </div>
            </CardContent>
          </Card>

          {/* Emergency Action Buttons */}
          <div className="bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-200 rounded-lg p-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={handleDownloadPDF}
                  disabled={isGeneratingPDF}
                  className="h-10 px-4 border-red-300 hover:border-red-400"
                >
                  {isGeneratingPDF ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
                  ) : (
                    <Download className="w-4 h-4 mr-2" />
                  )}
                  Download PDF
                </Button>
                
                <Button
                  onClick={handleSendUrgent}
                  disabled={isSendingUrgent}
                  className="h-10 px-4 bg-orange-600 hover:bg-orange-700 animate-pulse"
                >
                  {isSendingUrgent ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  ) : (
                    <Zap className="w-4 h-4 mr-2" />
                  )}
                  SEND URGENT ALERT
                </Button>
              </div>
              
              <div className="flex gap-3">
                <Button variant="outline" onClick={onClose} className="h-10 px-6 border-red-300">
                  Cancel
                </Button>
                <Button onClick={handleSave} disabled={isSaving} className="h-10 px-6 bg-red-600 hover:bg-red-700">
                  {isSaving ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  SAVE EMERGENCY REFERRAL
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}