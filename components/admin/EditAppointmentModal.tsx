import React, { useState, useEffect } from 'react';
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
  Timer,
  Edit
} from 'lucide-react';
import { Appointment, Doctor } from './types';

interface EditAppointmentModalProps {
  appointment: Appointment;
  doctors: Doctor[];
  appointments: Appointment[];
  setAppointments: (appointments: Appointment[]) => void;
  onClose: () => void;
}

interface EditAppointmentForm {
  patient: string;
  patientPhone: string;
  patientEmail: string;
  doctorId: number;
  date: Date | null;
  time: string;
  type: string;
  duration: number;
  status: string;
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

const APPOINTMENT_STATUSES = [
  { value: 'Confirmed', label: 'Confirmed', color: 'bg-green-100 text-green-800' },
  { value: 'Pending', label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'Cancelled', label: 'Cancelled', color: 'bg-red-100 text-red-800' },
  { value: 'Completed', label: 'Completed', color: 'bg-blue-100 text-blue-800' },
  { value: 'No Show', label: 'No Show', color: 'bg-gray-100 text-gray-800' }
];

const TIME_SLOTS = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00'
];

export function EditAppointmentModal({ appointment, doctors, appointments, setAppointments, onClose }: EditAppointmentModalProps) {
  const [appointmentForm, setAppointmentForm] = useState<EditAppointmentForm>({
    patient: '',
    patientPhone: '',
    patientEmail: '',
    doctorId: 1,
    date: null,
    time: '',
    type: '',
    duration: 30,
    status: '',
    notes: ''
  });

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const activeDoctors = doctors.filter(doctor => doctor.status === 'Active');
  const selectedDoctor = activeDoctors.find(doctor => doctor.id === appointmentForm.doctorId);
  const selectedAppointmentType = APPOINTMENT_TYPES.find(type => type.value === appointmentForm.type);
  const selectedStatus = APPOINTMENT_STATUSES.find(status => status.value === appointmentForm.status);

  // Initialize form with appointment data
  useEffect(() => {
    if (appointment) {
      setAppointmentForm({
        patient: appointment.patient,
        patientPhone: appointment.patientPhone,
        patientEmail: appointment.patientEmail,
        doctorId: appointment.doctorId,
        date: new Date(appointment.date),
        time: appointment.time,
        type: appointment.type,
        duration: appointment.duration,
        status: appointment.status,
        notes: appointment.notes || ''
      });
    }
  }, [appointment]);

  const validateForm = (): boolean => {
    if (!appointmentForm.patient.trim()) {
      alert('Please enter patient name');
      return false;
    }
    if (!appointmentForm.patientPhone.trim()) {
      alert('Please enter patient phone number');
      return false;
    }
    if (!appointmentForm.patientEmail.trim() || !isValidEmail(appointmentForm.patientEmail)) {
      alert('Please enter a valid email address');
      return false;
    }
    if (!appointmentForm.date) {
      alert('Please select an appointment date');
      return false;
    }
    if (!appointmentForm.time) {
      alert('Please select an appointment time');
      return false;
    }
    if (!appointmentForm.type) {
      alert('Please select an appointment type');
      return false;
    }
    if (!appointmentForm.status) {
      alert('Please select an appointment status');
      return false;
    }
    return true;
  };

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isTimeSlotAvailable = (time: string): boolean => {
    if (!appointmentForm.date) return true;
    
    const dateString = appointmentForm.date.toISOString().split('T')[0];
    return !appointments.some(apt => 
      apt.id !== appointment.id && // Exclude current appointment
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
    if (!validateForm()) return;

    if (!appointmentForm.date || !selectedDoctor) {
      alert('Please select a date and doctor');
      return;
    }

    const updatedAppointment: Appointment = {
      ...appointment,
      patient: appointmentForm.patient.trim(),
      patientPhone: appointmentForm.patientPhone.trim(),
      patientEmail: appointmentForm.patientEmail.trim(),
      doctor: selectedDoctor.name,
      doctorId: appointmentForm.doctorId,
      date: appointmentForm.date.toISOString().split('T')[0],
      time: appointmentForm.time,
      type: appointmentForm.type,
      status: appointmentForm.status,
      duration: appointmentForm.duration,
      notes: appointmentForm.notes.trim()
    };

    const updatedAppointments = appointments.map(apt => 
      apt.id === appointment.id ? updatedAppointment : apt
    );
    
    setAppointments(updatedAppointments);
    onClose();

    setTimeout(() => {
      alert(`✅ Appointment for ${appointmentForm.patient} has been successfully updated!`);
    }, 300);
  };

  return (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Edit className="w-5 h-5" />
          Edit Appointment
        </DialogTitle>
        <DialogDescription>
          Update appointment details for {appointment.patient}
        </DialogDescription>
      </DialogHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Patient Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Patient Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-patient-name">Patient Name *</Label>
                  <Input
                    id="edit-patient-name"
                    value={appointmentForm.patient}
                    onChange={(e) => setAppointmentForm(prev => ({ ...prev, patient: e.target.value }))}
                    placeholder="Enter patient's full name"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-appointment-status">Status *</Label>
                  <Select
                    value={appointmentForm.status}
                    onValueChange={(value) => setAppointmentForm(prev => ({ ...prev, status: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {APPOINTMENT_STATUSES.map((status) => (
                        <SelectItem key={status.value} value={status.value}>
                          <div className="flex items-center gap-2">
                            <Badge className={status.color} variant="outline">
                              {status.label}
                            </Badge>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit-patient-phone">Phone Number *</Label>
                  <Input
                    id="edit-patient-phone"
                    value={appointmentForm.patientPhone}
                    onChange={(e) => setAppointmentForm(prev => ({ ...prev, patientPhone: e.target.value }))}
                    placeholder="+44 123 456 7890"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-patient-email">Email Address *</Label>
                  <Input
                    id="edit-patient-email"
                    type="email"
                    value={appointmentForm.patientEmail}
                    onChange={(e) => setAppointmentForm(prev => ({ ...prev, patientEmail: e.target.value }))}
                    placeholder="patient@example.com"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Doctor & Service Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4" />
                Doctor & Service
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-doctor-select">Select Doctor *</Label>
                  <Select
                    value={appointmentForm.doctorId.toString()}
                    onValueChange={(value) => setAppointmentForm(prev => ({ ...prev, doctorId: parseInt(value) }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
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
                              <p className="text-xs text-muted-foreground">{doctor.room}</p>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="edit-appointment-type">Appointment Type *</Label>
                  <Select
                    value={appointmentForm.type}
                    onValueChange={handleAppointmentTypeChange}
                  >
                    <SelectTrigger>
                      <SelectValue />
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
                </div>
              </div>

              {selectedDoctor && (
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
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
            </CardContent>
          </Card>

          {/* Date & Time - Fixed Layout */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="w-4 h-4" />
                Date & Time
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  <Label htmlFor="edit-appointment-time">Appointment Time *</Label>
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
                            disabled={!isAvailable && time !== appointment.time}
                          >
                            <div className="flex items-center justify-between w-full">
                              <span>{time}</span>
                              {!isAvailable && time !== appointment.time && (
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
            </CardContent>
          </Card>

          {/* Notes - Fixed Layout */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Appointment Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="edit-appointment-notes">Notes</Label>
                <Textarea
                  id="edit-appointment-notes"
                  value={appointmentForm.notes}
                  onChange={(e) => setAppointmentForm(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Any additional notes, symptoms, or special requirements..."
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Summary Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Appointment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-center py-2">
                <div className="text-lg font-bold mb-2">{appointmentForm.patient || 'Patient Name'}</div>
                {selectedAppointmentType && (
                  <Badge className={selectedAppointmentType.color} variant="outline">
                    {selectedAppointmentType.value}
                  </Badge>
                )}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Doctor:</span>
                  <span className="font-medium">{selectedDoctor?.name || 'Not selected'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date:</span>
                  <span className="font-medium">
                    {appointmentForm.date ? appointmentForm.date.toDateString() : 'Not selected'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time:</span>
                  <span className="font-medium">{appointmentForm.time || 'Not selected'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-medium">{appointmentForm.duration} minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  {selectedStatus && (
                    <Badge className={selectedStatus.color} variant="outline">
                      {selectedStatus.value}
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Original Appointment Info */}
          <Card>
            <CardHeader>
              <CardTitle>Original Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Appointment ID:</span>
                <span className="font-medium">#{appointment.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Created:</span>
                <span className="font-medium">{appointment.createdDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Created By:</span>
                <span className="font-medium">{appointment.createdBy}</span>
              </div>
            </CardContent>
          </Card>

          {/* Status Information */}
          <Card>
            <CardHeader>
              <CardTitle>Status Guide</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3 text-green-600" />
                <span><strong>Confirmed:</strong> Appointment is scheduled and confirmed</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-yellow-600" />
                <span><strong>Pending:</strong> Awaiting confirmation or approval</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle className="w-3 h-3 text-red-600" />
                <span><strong>Cancelled:</strong> Appointment has been cancelled</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3 text-blue-600" />
                <span><strong>Completed:</strong> Appointment has been completed</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSubmit}>
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}