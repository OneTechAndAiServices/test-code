import React, { useState } from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { 
  Plus, 
  Save, 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  Stethoscope,
  AlertCircle,
  CheckCircle,
  Timer
} from 'lucide-react';
import { Appointment, Doctor } from './types';

interface NewAppointmentModalProps {
  doctors: Doctor[];
  appointments: Appointment[];
  setAppointments: (appointments: Appointment[]) => void;
  onClose: () => void;
}

interface NewAppointmentForm {
  patient: string;
  patientPhone: string;
  patientEmail: string;
  doctorId: number | null;
  date: Date | null;
  time: string;
  type: string;
  duration: number;
  notes: string;
}

const APPOINTMENT_TYPES = [
  { value: 'General Consultation', label: 'General Consultation', duration: 30, color: 'bg-blue-100 text-blue-800' },
  { value: 'Follow-up', label: 'Follow-up Appointment', duration: 20, color: 'bg-green-100 text-green-800' },
  { value: 'Health Check', label: 'Health Check', duration: 45, color: 'bg-purple-100 text-purple-800' },
  { value: 'Vaccination', label: 'Vaccination', duration: 15, color: 'bg-orange-100 text-orange-800' },
  { value: 'Minor Surgery', label: 'Minor Surgery', duration: 60, color: 'bg-red-100 text-red-800' },
  { value: 'Emergency', label: 'Emergency Consultation', duration: 30, color: 'bg-red-100 text-red-800' },
  { value: 'Chronic Disease', label: 'Chronic Disease Management', duration: 40, color: 'bg-indigo-100 text-indigo-800' },
  { value: 'Mental Health', label: 'Mental Health Consultation', duration: 50, color: 'bg-pink-100 text-pink-800' }
];

const TIME_SLOTS = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00'
];

export function NewAppointmentModal({ doctors, appointments, setAppointments, onClose }: NewAppointmentModalProps) {
  const [appointmentForm, setAppointmentForm] = useState<NewAppointmentForm>({
    patient: '',
    patientPhone: '',
    patientEmail: '',
    doctorId: null,
    date: null,
    time: '',
    type: '',
    duration: 30,
    notes: ''
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const activeDoctors = doctors.filter(doctor => doctor.status === 'Active');
  const selectedDoctor = activeDoctors.find(doctor => doctor.id === appointmentForm.doctorId);
  const selectedAppointmentType = APPOINTMENT_TYPES.find(type => type.value === appointmentForm.type);

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return (
          appointmentForm.patient.trim() !== '' &&
          appointmentForm.patientPhone.trim() !== '' &&
          appointmentForm.patientEmail.trim() !== '' &&
          isValidEmail(appointmentForm.patientEmail) &&
          isValidPhone(appointmentForm.patientPhone)
        );
      case 2:
        return appointmentForm.doctorId !== null && appointmentForm.type !== '';
      case 3:
        return appointmentForm.date !== null && appointmentForm.time !== '';
      default:
        return true;
    }
  };

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidPhone = (phone: string): boolean => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s+/g, ''));
  };

  const isTimeSlotAvailable = (time: string): boolean => {
    if (!appointmentForm.date || !appointmentForm.doctorId) return true;
    
    const dateString = appointmentForm.date.toISOString().split('T')[0];
    return !appointments.some(apt => 
      apt.doctorId === appointmentForm.doctorId &&
      apt.date === dateString &&
      apt.time === time &&
      apt.status !== 'Cancelled'
    );
  };

  const handleAppointmentTypeChange = (type: string) => {
    const appointmentType = APPOINTMENT_TYPES.find(at => at.value === type);
    setAppointmentForm(prev => ({
      ...prev,
      type,
      duration: appointmentType?.duration || 30
    }));
  };

  const handleSubmit = () => {
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) {
      alert('Please fill in all required fields correctly');
      return;
    }

    if (!appointmentForm.date || !selectedDoctor) {
      alert('Please select a date and doctor');
      return;
    }

    const newAppointment: Appointment = {
      id: Math.max(...appointments.map(apt => apt.id), 0) + 1,
      patient: appointmentForm.patient.trim(),
      patientPhone: appointmentForm.patientPhone.trim(),
      patientEmail: appointmentForm.patientEmail.trim(),
      doctor: selectedDoctor.name,
      doctorId: appointmentForm.doctorId!,
      date: appointmentForm.date.toISOString().split('T')[0],
      time: appointmentForm.time,
      type: appointmentForm.type,
      status: 'Confirmed',
      duration: appointmentForm.duration,
      notes: appointmentForm.notes.trim(),
      createdDate: new Date().toISOString().split('T')[0],
      createdBy: 'Admin'
    };

    setAppointments([...appointments, newAppointment]);
    onClose();

    setTimeout(() => {
      alert(`✅ Appointment for ${appointmentForm.patient} has been successfully scheduled!`);
    }, 300);
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-6">
      {[1, 2, 3, 4].map((step) => (
        <div key={step} className="flex items-center">
          <div className={`
            w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
            ${currentStep >= step 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-200 text-gray-600'
            }
          `}>
            {step}
          </div>
          {step < 4 && (
            <div className={`
              w-12 h-1 mx-2
              ${currentStep > step ? 'bg-blue-600' : 'bg-gray-200'}
            `} />
          )}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-medium mb-2">Patient Information</h3>
        <p className="text-sm text-muted-foreground">Enter the patient's contact details</p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="patient-name">Patient Name *</Label>
          <Input
            id="patient-name"
            value={appointmentForm.patient}
            onChange={(e) => setAppointmentForm(prev => ({ ...prev, patient: e.target.value }))}
            placeholder="Enter patient's full name"
          />
        </div>

        <div>
          <Label htmlFor="patient-phone">Phone Number *</Label>
          <Input
            id="patient-phone"
            value={appointmentForm.patientPhone}
            onChange={(e) => setAppointmentForm(prev => ({ ...prev, patientPhone: e.target.value }))}
            placeholder="+44 123 456 7890"
          />
          {appointmentForm.patientPhone && !isValidPhone(appointmentForm.patientPhone) && (
            <p className="text-xs text-red-600 mt-1">Please enter a valid phone number</p>
          )}
        </div>

        <div>
          <Label htmlFor="patient-email">Email Address *</Label>
          <Input
            id="patient-email"
            type="email"
            value={appointmentForm.patientEmail}
            onChange={(e) => setAppointmentForm(prev => ({ ...prev, patientEmail: e.target.value }))}
            placeholder="patient@example.com"
          />
          {appointmentForm.patientEmail && !isValidEmail(appointmentForm.patientEmail) && (
            <p className="text-xs text-red-600 mt-1">Please enter a valid email address</p>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-medium mb-2">Doctor & Service</h3>
        <p className="text-sm text-muted-foreground">Select the doctor and appointment type</p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="doctor-select">Select Doctor *</Label>
          <Select
            value={appointmentForm.doctorId?.toString() || ''}
            onValueChange={(value) => setAppointmentForm(prev => ({ ...prev, doctorId: parseInt(value) }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Choose a doctor" />
            </SelectTrigger>
            <SelectContent>
              {activeDoctors.map((doctor) => (
                <SelectItem key={doctor.id} value={doctor.id.toString()}>
                  <div className="flex items-center gap-2">
                    <img
                      src={doctor.profileImage}
                      alt={doctor.name}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium">{doctor.name}</p>
                      <p className="text-xs text-muted-foreground">{doctor.specializations.join(', ')}</p>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {selectedDoctor && (
            <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-3">
                <img
                  src={selectedDoctor.profileImage}
                  alt={selectedDoctor.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium">{selectedDoctor.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedDoctor.room}</p>
                  <p className="text-xs text-blue-600">Fee: £{selectedDoctor.consultationFee}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div>
          <Label htmlFor="appointment-type">Appointment Type *</Label>
          <Select
            value={appointmentForm.type}
            onValueChange={handleAppointmentTypeChange}
          >
            <SelectTrigger>
              <SelectValue placeholder="Choose appointment type" />
            </SelectTrigger>
            <SelectContent>
              {APPOINTMENT_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  <div className="flex items-center gap-2">
                    <Timer className="w-4 h-4" />
                    <div>
                      <p className="font-medium">{type.label}</p>
                      <p className="text-xs text-muted-foreground">{type.duration} minutes</p>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {selectedAppointmentType && (
            <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{selectedAppointmentType.label}</p>
                  <p className="text-sm text-muted-foreground">Duration: {selectedAppointmentType.duration} minutes</p>
                </div>
                <Badge className={selectedAppointmentType.color} variant="outline">
                  {selectedAppointmentType.value}
                </Badge>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-medium mb-2">Date & Time</h3>
        <p className="text-sm text-muted-foreground">Select the appointment date and time</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label>Appointment Date *</Label>
          <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {appointmentForm.date ? appointmentForm.date.toDateString() : 'Select date'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={appointmentForm.date || undefined}
                onSelect={(date) => {
                  setAppointmentForm(prev => ({ ...prev, date: date || null }));
                  setIsCalendarOpen(false);
                }}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div>
          <Label htmlFor="appointment-time">Appointment Time *</Label>
          <Select
            value={appointmentForm.time}
            onValueChange={(value) => setAppointmentForm(prev => ({ ...prev, time: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select time" />
            </SelectTrigger>
            <SelectContent>
              {TIME_SLOTS.map((time) => {
                const isAvailable = isTimeSlotAvailable(time);
                return (
                  <SelectItem 
                    key={time} 
                    value={time}
                    disabled={!isAvailable}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span>{time}</span>
                      {!isAvailable && (
                        <Badge variant="destructive" className="ml-2 text-xs">
                          Booked
                        </Badge>
                      )}
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>
      </div>

      {appointmentForm.date && appointmentForm.time && selectedDoctor && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="font-medium text-green-800">Appointment Summary</span>
          </div>
          <div className="text-sm text-green-700 space-y-1">
            <p><strong>Patient:</strong> {appointmentForm.patient}</p>
            <p><strong>Doctor:</strong> {selectedDoctor.name}</p>
            <p><strong>Date:</strong> {appointmentForm.date.toDateString()}</p>
            <p><strong>Time:</strong> {appointmentForm.time}</p>
            <p><strong>Type:</strong> {appointmentForm.type}</p>
            <p><strong>Duration:</strong> {appointmentForm.duration} minutes</p>
          </div>
        </div>
      )}
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-medium mb-2">Additional Notes</h3>
        <p className="text-sm text-muted-foreground">Add any additional information or special instructions</p>
      </div>

      <div>
        <Label htmlFor="appointment-notes">Notes (Optional)</Label>
        <Textarea
          id="appointment-notes"
          value={appointmentForm.notes}
          onChange={(e) => setAppointmentForm(prev => ({ ...prev, notes: e.target.value }))}
          placeholder="Any additional notes, symptoms, or special requirements..."
          rows={4}
        />
      </div>

      {/* Final Review */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Appointment Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Patient:</p>
              <p className="font-medium">{appointmentForm.patient}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Phone:</p>
              <p className="font-medium">{appointmentForm.patientPhone}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Email:</p>
              <p className="font-medium">{appointmentForm.patientEmail}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Doctor:</p>
              <p className="font-medium">{selectedDoctor?.name}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Date:</p>
              <p className="font-medium">{appointmentForm.date?.toDateString()}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Time:</p>
              <p className="font-medium">{appointmentForm.time}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Type:</p>
              <p className="font-medium">{appointmentForm.type}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Duration:</p>
              <p className="font-medium">{appointmentForm.duration} minutes</p>
            </div>
          </div>
          {appointmentForm.notes && (
            <div className="pt-3 border-t">
              <p className="text-muted-foreground text-sm">Notes:</p>
              <p className="text-sm">{appointmentForm.notes}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Schedule New Appointment
        </DialogTitle>
        <DialogDescription>
          Book a new appointment for a patient with step-by-step guidance
        </DialogDescription>
      </DialogHeader>

      {renderStepIndicator()}

      <div className="min-h-[400px]">
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
        {currentStep === 4 && renderStep4()}
      </div>

      <DialogFooter>
        <div className="flex justify-between w-full">
          <div>
            {currentStep > 1 && (
              <Button
                variant="outline"
                onClick={() => setCurrentStep(prev => prev - 1)}
              >
                Previous
              </Button>
            )}
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            
            {currentStep < 4 ? (
              <Button
                onClick={() => setCurrentStep(prev => prev + 1)}
                disabled={!validateStep(currentStep)}
              >
                Next
              </Button>
            ) : (
              <Button onClick={handleSubmit}>
                <Save className="w-4 h-4 mr-2" />
                Book Appointment
              </Button>
            )}
          </div>
        </div>
      </DialogFooter>
    </DialogContent>
  );
}