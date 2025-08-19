import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';
import { Pill, Download, Mail, Save, User, Stethoscope, Calendar, Clock, Plus, Trash2, Building2, X, AlertTriangle } from 'lucide-react';

interface Medication {
  id: number;
  name: string;
  strength: string;
  form: string;
  dose: string;
  duration: string;
  quantity: string;
  instructions: string;
}

interface PrescriptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: any;
  doctor: any;
}

export function PrescriptionsModal({ isOpen, onClose, appointment, doctor }: PrescriptionsModalProps) {
  const [medications, setMedications] = useState<Medication[]>([
    {
      id: 1,
      name: '',
      strength: '',
      form: '',
      dose: '',
      duration: '',
      quantity: '',
      instructions: ''
    }
  ]);

  const [prescriptionNotes, setPrescriptionNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isSendingToPharmacy, setIsSendingToPharmacy] = useState(false);
  const [isSendingToPatient, setIsSendingToPatient] = useState(false);

  const medicationForms = [
    'Tablet', 'Capsule', 'Syrup', 'Suspension', 'Injection', 'Cream', 'Ointment', 
    'Drops', 'Inhaler', 'Patch', 'Suppository', 'Gel', 'Lotion'
  ];

  const addMedication = () => {
    const newMedication: Medication = {
      id: medications.length + 1,
      name: '',
      strength: '',
      form: '',
      dose: '',
      duration: '',
      quantity: '',
      instructions: ''
    };
    setMedications([...medications, newMedication]);
  };

  const removeMedication = (id: number) => {
    if (medications.length > 1) {
      setMedications(medications.filter(med => med.id !== id));
    }
  };

  const updateMedication = (id: number, field: keyof Medication, value: string) => {
    setMedications(medications.map(med => 
      med.id === id ? { ...med, [field]: value } : med
    ));
  };

  const handleSave = async () => {
    setIsSaving(true);
    setTimeout(() => {
      toast.success('Prescription saved successfully');
      setIsSaving(false);
    }, 1000);
  };

  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true);
    setTimeout(() => {
      toast.success('Prescription downloaded as PDF');
      setIsGeneratingPDF(false);
    }, 2000);
  };

  const handleSendToPharmacy = async () => {
    setIsSendingToPharmacy(true);
    setTimeout(() => {
      toast.success(`Prescription sent to ${appointment.patientPharmacy || 'patient pharmacy'}`);
      setIsSendingToPharmacy(false);
    }, 2000);
  };

  const handleSendToPatient = async () => {
    setIsSendingToPatient(true);
    setTimeout(() => {
      toast.success(`Prescription sent to ${appointment.patientEmail}`);
      setIsSendingToPatient(false);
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
          <DialogTitle>Electronic Prescription</DialogTitle>
          <DialogDescription>
            Create and manage patient prescriptions with pharmacy integration
          </DialogDescription>
        </DialogHeader>

        {/* Professional Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 -mx-6 -mt-6 px-6 py-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Pill className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Electronic Prescription</h1>
                <p className="text-sm text-gray-600">Create and manage patient prescriptions</p>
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
          {/* Patient, Doctor & Pharmacy Information Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                      `Age: ${new Date().getFullYear() - new Date(appointment.patientDOB).getFullYear()}`
                      : 'Age not provided'
                    }
                  </p>
                  <p className="text-blue-700">{appointment.patientPhone}</p>
                </div>
                {appointment.patientAllergies && (
                  <div className="bg-red-100 border-l-4 border-red-400 p-3 rounded-r">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <p className="font-medium text-red-800 text-xs">DRUG ALLERGIES</p>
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
                  Prescriber
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="font-medium text-green-800">{doctor.name}</p>
                  <p className="text-green-700">Reg: {doctor.licenseNumber}</p>
                  <p className="text-green-700">{doctor.phone}</p>
                </div>
              </CardContent>
            </Card>

            {/* Pharmacy Information */}
            <Card className="border-0 shadow-sm bg-purple-50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-purple-700">
                  <Building2 className="w-4 h-4" />
                  Pharmacy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="font-medium text-purple-800">
                    {appointment.patientPharmacy || 'Not specified'}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Medications List */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg text-gray-900">Prescribed Medications</CardTitle>
              <Button onClick={addMedication} size="sm" className="gap-2 bg-green-600 hover:bg-green-700">
                <Plus className="w-4 h-4" />
                Add Medication
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {medications.map((medication, index) => (
                <div key={medication.id} className="border border-gray-200 rounded-lg p-4 bg-white">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="secondary" className="bg-green-100 text-green-800 font-medium">
                      Medication {index + 1}
                    </Badge>
                    {medications.length > 1 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeMedication(medication.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 h-8 w-8 p-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor={`medication-name-${medication.id}`} className="text-sm font-semibold text-gray-800">
                        Medication Name *
                      </Label>
                      <Input
                        id={`medication-name-${medication.id}`}
                        value={medication.name}
                        onChange={(e) => updateMedication(medication.id, 'name', e.target.value)}
                        placeholder="e.g., Paracetamol"
                        className="h-10 text-sm"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`medication-strength-${medication.id}`} className="text-sm font-semibold text-gray-800">
                        Strength *
                      </Label>
                      <Input
                        id={`medication-strength-${medication.id}`}
                        value={medication.strength}
                        onChange={(e) => updateMedication(medication.id, 'strength', e.target.value)}
                        placeholder="e.g., 500mg"
                        className="h-10 text-sm"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`medication-form-${medication.id}`} className="text-sm font-semibold text-gray-800">
                        Form *
                      </Label>
                      <Select 
                        value={medication.form}
                        onValueChange={(value) => updateMedication(medication.id, 'form', value)}
                      >
                        <SelectTrigger className="h-10">
                          <SelectValue placeholder="Select form" />
                        </SelectTrigger>
                        <SelectContent>
                          {medicationForms.map((form) => (
                            <SelectItem key={form} value={form}>{form}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`medication-dose-${medication.id}`} className="text-sm font-semibold text-gray-800">
                        Dosage *
                      </Label>
                      <Input
                        id={`medication-dose-${medication.id}`}
                        value={medication.dose}
                        onChange={(e) => updateMedication(medication.id, 'dose', e.target.value)}
                        placeholder="e.g., 1 tablet twice daily"
                        className="h-10 text-sm"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`medication-duration-${medication.id}`} className="text-sm font-semibold text-gray-800">
                        Duration *
                      </Label>
                      <Input
                        id={`medication-duration-${medication.id}`}
                        value={medication.duration}
                        onChange={(e) => updateMedication(medication.id, 'duration', e.target.value)}
                        placeholder="e.g., 7 days"
                        className="h-10 text-sm"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`medication-quantity-${medication.id}`} className="text-sm font-semibold text-gray-800">
                        Quantity *
                      </Label>
                      <Input
                        id={`medication-quantity-${medication.id}`}
                        value={medication.quantity}
                        onChange={(e) => updateMedication(medication.id, 'quantity', e.target.value)}
                        placeholder="e.g., 14 tablets"
                        className="h-10 text-sm"
                        required
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <Label htmlFor={`medication-instructions-${medication.id}`} className="text-sm font-semibold text-gray-800 mb-2 block">
                      Special Instructions
                    </Label>
                    <Textarea
                      id={`medication-instructions-${medication.id}`}
                      value={medication.instructions}
                      onChange={(e) => updateMedication(medication.id, 'instructions', e.target.value)}
                      placeholder="e.g., Take with food, avoid alcohol..."
                      className="min-h-[60px] text-sm"
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Prescription Notes */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900">Additional Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <Label htmlFor="prescriptionNotes" className="text-sm font-semibold text-gray-800 mb-2 block">
                  General Instructions & Notes for Patient
                </Label>
                <Textarea
                  id="prescriptionNotes"
                  value={prescriptionNotes}
                  onChange={(e) => setPrescriptionNotes(e.target.value)}
                  placeholder="General medication advice, lifestyle recommendations, warnings..."
                  className="min-h-[100px] text-sm"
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
                onClick={handleSendToPharmacy}
                disabled={isSendingToPharmacy}
                className="h-10 px-4"
              >
                {isSendingToPharmacy ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
                ) : (
                  <Building2 className="w-4 h-4 mr-2" />
                )}
                Send to Pharmacy
              </Button>

              <Button
                variant="outline"
                onClick={handleSendToPatient}
                disabled={isSendingToPatient}
                className="h-10 px-4"
              >
                {isSendingToPatient ? (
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
              <Button onClick={handleSave} disabled={isSaving} className="h-10 px-6 bg-green-600 hover:bg-green-700">
                {isSaving ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                ) : (
                  <Save className="w-4 h-4 mr-2" />
                )}
                Save Prescription
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}