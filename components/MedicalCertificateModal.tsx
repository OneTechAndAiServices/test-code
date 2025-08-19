import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';
import { Award, Download, Mail, Save, User, Stethoscope, Calendar as CalendarIcon, Clock, X, FileCheck } from 'lucide-react';
import { cn } from './ui/utils';

interface MedicalCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: any;
  doctor: any;
}

export function MedicalCertificateModal({ isOpen, onClose, appointment, doctor }: MedicalCertificateModalProps) {
  const [certificateType, setCertificateType] = useState<'sickLeave' | 'fitness' | 'workCapacity'>('sickLeave');
  const [certificateData, setCertificateData] = useState({
    startDate: new Date(),
    endDate: new Date(),
    condition: '',
    recommendations: '',
    workLimitations: '',
    followUpRequired: 'no',
    additionalNotes: ''
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [startDateOpen, setStartDateOpen] = useState(false);
  const [endDateOpen, setEndDateOpen] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    setTimeout(() => {
      toast.success('Medical certificate saved successfully');
      setIsSaving(false);
    }, 1000);
  };

  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true);
    setTimeout(() => {
      toast.success('Medical certificate downloaded as PDF');
      setIsGeneratingPDF(false);
    }, 2000);
  };

  const handleEmailPatient = async () => {
    setIsSendingEmail(true);
    setTimeout(() => {
      toast.success(`Medical certificate sent to ${appointment.patientEmail}`);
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
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="sr-only">
          <DialogTitle>Medical Certificate</DialogTitle>
          <DialogDescription>
            Issue medical certificates for sick leave, fitness, or work capacity assessments
          </DialogDescription>
        </DialogHeader>

        {/* Professional Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 -mx-6 -mt-6 px-6 py-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Medical Certificate</h1>
                <p className="text-sm text-gray-600">Issue official medical certificates</p>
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
                </div>
              </CardContent>
            </Card>

            {/* Doctor Information */}
            <Card className="border-0 shadow-sm bg-green-50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-green-700">
                  <Stethoscope className="w-4 h-4" />
                  Certifying Doctor
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="font-medium text-green-800">{doctor.name}</p>
                  <p className="text-green-700">Reg: {doctor.licenseNumber}</p>
                  <p className="text-green-700">HealthCare Plus GP Surgery</p>
                  <p className="text-green-700">{doctor.phone}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Certificate Type Selection */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-purple-600" />
                Certificate Type
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup 
                value={certificateType} 
                onValueChange={(value: 'sickLeave' | 'fitness' | 'workCapacity') => setCertificateType(value)}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <div className="flex items-center space-x-3 border-2 rounded-lg p-4 hover:bg-gray-50">
                  <RadioGroupItem value="sickLeave" id="sickLeave" className="text-purple-600" />
                  <Label htmlFor="sickLeave" className="flex-1 cursor-pointer">
                    <div>
                      <p className="font-semibold text-sm text-gray-900">Sick Leave Certificate</p>
                      <p className="text-xs text-gray-600 mt-1">For employee sick leave from work</p>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-3 border-2 rounded-lg p-4 hover:bg-gray-50">
                  <RadioGroupItem value="fitness" id="fitness" className="text-purple-600" />
                  <Label htmlFor="fitness" className="flex-1 cursor-pointer">
                    <div>
                      <p className="font-semibold text-sm text-gray-900">Fitness Certificate</p>
                      <p className="text-xs text-gray-600 mt-1">Return to work/activity clearance</p>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-3 border-2 rounded-lg p-4 hover:bg-gray-50">
                  <RadioGroupItem value="workCapacity" id="workCapacity" className="text-purple-600" />
                  <Label htmlFor="workCapacity" className="flex-1 cursor-pointer">
                    <div>
                      <p className="font-semibold text-sm text-gray-900">Work Capacity</p>
                      <p className="text-xs text-gray-600 mt-1">Modified duties assessment</p>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Certificate Details */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900">
                {certificateType === 'sickLeave' && 'Sick Leave Details'}
                {certificateType === 'fitness' && 'Fitness Assessment'}
                {certificateType === 'workCapacity' && 'Work Capacity Assessment'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Date Range */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 text-sm">Certificate Validity Period</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-800">
                      {certificateType === 'sickLeave' && 'Sick Leave Start Date'}
                      {certificateType === 'fitness' && 'Fitness Valid From'}
                      {certificateType === 'workCapacity' && 'Assessment Valid From'}
                    </Label>
                    <Popover open={startDateOpen} onOpenChange={setStartDateOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal h-10 text-sm",
                            !certificateData.startDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {certificateData.startDate ? certificateData.startDate.toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          }) : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={certificateData.startDate}
                          onSelect={(date) => {
                            setCertificateData(prev => ({ ...prev, startDate: date || new Date() }));
                            setStartDateOpen(false);
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-800">
                      {certificateType === 'sickLeave' && 'Sick Leave End Date'}
                      {certificateType === 'fitness' && 'Fitness Valid Until'}
                      {certificateType === 'workCapacity' && 'Assessment Valid Until'}
                    </Label>
                    <Popover open={endDateOpen} onOpenChange={setEndDateOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal h-10 text-sm",
                            !certificateData.endDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {certificateData.endDate ? certificateData.endDate.toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          }) : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={certificateData.endDate}
                          onSelect={(date) => {
                            setCertificateData(prev => ({ ...prev, endDate: date || new Date() }));
                            setEndDateOpen(false);
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Medical Assessment */}
              <div>
                <Label htmlFor="condition" className="text-sm font-semibold text-gray-800 mb-2 block">
                  {certificateType === 'sickLeave' && 'Medical Condition/Illness'}
                  {certificateType === 'fitness' && 'Medical Assessment'}
                  {certificateType === 'workCapacity' && 'Medical Condition & Assessment'}
                </Label>
                <Textarea
                  id="condition"
                  value={certificateData.condition}
                  onChange={(e) => setCertificateData(prev => ({ ...prev, condition: e.target.value }))}
                  placeholder={
                    certificateType === 'sickLeave' 
                      ? "Brief description of medical condition requiring sick leave..."
                      : certificateType === 'fitness'
                      ? "Assessment of patient's fitness for work/activity..."
                      : "Assessment of work capacity and any limitations..."
                  }
                  className="min-h-[100px] text-sm"
                />
              </div>

              {/* Work Limitations (for work capacity certificates) */}
              {certificateType === 'workCapacity' && (
                <>
                  <Separator />
                  <div>
                    <Label htmlFor="workLimitations" className="text-sm font-semibold text-gray-800 mb-2 block">
                      Work Limitations & Modifications Required
                    </Label>
                    <Textarea
                      id="workLimitations"
                      value={certificateData.workLimitations}
                      onChange={(e) => setCertificateData(prev => ({ ...prev, workLimitations: e.target.value }))}
                      placeholder="Specific work limitations, modified duties, restrictions..."
                      className="min-h-[80px] text-sm"
                    />
                  </div>
                </>
              )}

              <Separator />

              {/* Recommendations */}
              <div>
                <Label htmlFor="recommendations" className="text-sm font-semibold text-gray-800 mb-2 block">
                  {certificateType === 'sickLeave' && 'Recovery Recommendations'}
                  {certificateType === 'fitness' && 'Fitness Recommendations'}
                  {certificateType === 'workCapacity' && 'Work Recommendations'}
                </Label>
                <Textarea
                  id="recommendations"
                  value={certificateData.recommendations}
                  onChange={(e) => setCertificateData(prev => ({ ...prev, recommendations: e.target.value }))}
                  placeholder={
                    certificateType === 'sickLeave'
                      ? "Recommendations for recovery, rest requirements..."
                      : certificateType === 'fitness'
                      ? "Recommendations for maintaining fitness, precautions..."
                      : "Recommendations for work modifications, support needed..."
                  }
                  className="min-h-[80px] text-sm"
                />
              </div>

              <Separator />

              {/* Follow-up Required */}
              <div>
                <Label className="text-sm font-semibold text-gray-800 mb-3 block">
                  Follow-up Medical Review Required
                </Label>
                <RadioGroup 
                  value={certificateData.followUpRequired} 
                  onValueChange={(value) => setCertificateData(prev => ({ ...prev, followUpRequired: value }))}
                  className="flex gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="followUpYes" />
                    <Label htmlFor="followUpYes" className="text-sm font-medium">Yes, follow-up required</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="followUpNo" />
                    <Label htmlFor="followUpNo" className="text-sm font-medium">No follow-up needed</Label>
                  </div>
                </RadioGroup>
              </div>

              <Separator />

              {/* Additional Notes */}
              <div>
                <Label htmlFor="additionalNotes" className="text-sm font-semibold text-gray-800 mb-2 block">
                  Additional Notes & Comments
                </Label>
                <Textarea
                  id="additionalNotes"
                  value={certificateData.additionalNotes}
                  onChange={(e) => setCertificateData(prev => ({ ...prev, additionalNotes: e.target.value }))}
                  placeholder="Any additional notes, special instructions, or relevant information..."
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
              <Button onClick={handleSave} disabled={isSaving} className="h-10 px-6 bg-purple-600 hover:bg-purple-700">
                {isSaving ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                ) : (
                  <Save className="w-4 h-4 mr-2" />
                )}
                Save Certificate
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}