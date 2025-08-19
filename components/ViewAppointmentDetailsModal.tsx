import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { MedicalNotesModal } from './MedicalNotesModal';
import { PrescriptionsModal } from './PrescriptionsModal';
import { MedicalCertificateModal } from './MedicalCertificateModal';
import { ReferralLetterModal } from './ReferralLetterModal';
import { User, Calendar, Clock, FileText, Phone, Mail, MapPin, Stethoscope, AlertTriangle, Pill, Award, UserCheck } from 'lucide-react';

interface ViewAppointmentDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: any;
  doctor: any;
}

export function ViewAppointmentDetailsModal({ isOpen, onClose, appointment, doctor }: ViewAppointmentDetailsModalProps) {
  const [isMedicalNotesOpen, setIsMedicalNotesOpen] = useState(false);
  const [isPrescriptionsOpen, setIsPrescriptionsOpen] = useState(false);
  const [isMedicalCertificateOpen, setIsMedicalCertificateOpen] = useState(false);
  const [isReferralLetterOpen, setIsReferralLetterOpen] = useState(false);

  if (!appointment) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled': return 'bg-blue-100 text-blue-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour24 = parseInt(hours);
    const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
    const ampm = hour24 >= 12 ? 'PM' : 'AM';
    return `${hour12}:${minutes} ${ampm}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Appointment Details
          </DialogTitle>
          <DialogDescription>
            Complete information for this appointment
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Appointment Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Appointment Overview
                </span>
                <Badge className={getStatusColor(appointment.status)}>
                  {appointment.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Date</p>
                    <p className="font-medium">{new Date(appointment.date).toLocaleDateString('en-GB', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Time</p>
                    <p className="font-medium">{formatTime(appointment.time)}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Appointment Type</p>
                    <p className="font-medium">{appointment.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-medium">{doctor?.room || 'Room TBD'}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Patient Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Patient Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Patient Header */}
              <div className="flex items-start gap-4 pb-4 border-b">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900">{appointment.patientName || appointment.patient}</h3>
                  <p className="text-gray-600 flex items-center gap-2 mt-1">
                    <Mail className="w-4 h-4" />
                    {appointment.patientEmail}
                  </p>
                  <p className="text-gray-600 flex items-center gap-2 mt-1">
                    <Phone className="w-4 h-4" />
                    {appointment.patientPhone}
                  </p>
                </div>
              </div>

              {/* Personal Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Personal Details
                    </h4>
                    <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                      <div>
                        <p className="text-sm text-gray-600">Date of Birth</p>
                        <p className="font-medium">
                          {appointment.patientDOB ? 
                            new Date(appointment.patientDOB).toLocaleDateString('en-GB', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric'
                            }) + 
                            ` (Age: ${new Date().getFullYear() - new Date(appointment.patientDOB).getFullYear()})`
                            : 'Not provided'
                          }
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Address</p>
                        <p className="font-medium">{appointment.patientAddress || 'Not provided'}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Pharmacy Information
                    </h4>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-medium">{appointment.patientPharmacy || 'Not specified'}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      Medical Information
                    </h4>
                    <div className="space-y-3 bg-red-50 p-4 rounded-lg border border-red-200">
                      <div>
                        <p className="text-sm text-red-700 font-medium">Known Allergies</p>
                        <p className="text-red-800 font-medium">
                          {appointment.patientAllergies || 'None reported'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                      <Stethoscope className="w-4 h-4" />
                      Current Symptoms
                    </h4>
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <p className="text-blue-800">{appointment.patientSymptoms || 'No symptoms reported'}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Reason for Visit */}
              {appointment.reason && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Reason for Visit
                  </h4>
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <p className="text-green-800">{appointment.reason}</p>
                  </div>
                </div>
              )}

              {/* Additional Notes */}
              {appointment.notes && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Additional Notes
                  </h4>
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <p className="text-yellow-800">{appointment.notes}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Doctor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="w-5 h-5" />
                Assigned Doctor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="font-medium text-green-600">
                    {doctor?.name?.split(' ').map((n: string) => n[0]).join('') || 'DR'}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold">{doctor?.name || 'Doctor Name'}</h3>
                  <p className="text-gray-600">{doctor?.title || 'Medical Professional'}</p>
                  <p className="text-sm text-gray-500">{doctor?.email}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Medical Documentation Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Medical Documentation</CardTitle>
              <p className="text-sm text-gray-600">Create and manage patient medical documents</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Button 
                  variant="outline" 
                  className="justify-start h-auto p-4"
                  onClick={() => setIsMedicalNotesOpen(true)}
                >
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="text-left">
                      <p className="font-medium">Medical Notes</p>
                      <p className="text-xs text-gray-600">History, examination & management plan</p>
                    </div>
                  </div>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="justify-start h-auto p-4"
                  onClick={() => setIsPrescriptionsOpen(true)}
                >
                  <div className="flex items-start gap-3">
                    <Pill className="w-5 h-5 text-green-600 mt-0.5" />
                    <div className="text-left">
                      <p className="font-medium">Prescriptions</p>
                      <p className="text-xs text-gray-600">Create & send to pharmacy</p>
                    </div>
                  </div>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="justify-start h-auto p-4"
                  onClick={() => setIsMedicalCertificateOpen(true)}
                >
                  <div className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-purple-600 mt-0.5" />
                    <div className="text-left">
                      <p className="font-medium">Medical Certificate</p>
                      <p className="text-xs text-gray-600">Sick leave & fitness certificates</p>
                    </div>
                  </div>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="justify-start h-auto p-4"
                  onClick={() => setIsReferralLetterOpen(true)}
                >
                  <div className="flex items-start gap-3">
                    <UserCheck className="w-5 h-5 text-orange-600 mt-0.5" />
                    <div className="text-left">
                      <p className="font-medium">Referral Letter</p>
                      <p className="text-xs text-gray-600">Specialist referrals</p>
                    </div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <Button variant="outline" className="justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Reschedule
                </Button>
                <Button variant="outline" className="justify-start">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Patient
                </Button>
                <Button variant="outline" className="justify-start">
                  <Mail className="w-4 h-4 mr-2" />
                  Email Patient
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button>
            Mark as Completed
          </Button>
        </DialogFooter>
      </DialogContent>

      {/* Medical Documentation Modals */}
      <MedicalNotesModal
        isOpen={isMedicalNotesOpen}
        onClose={() => setIsMedicalNotesOpen(false)}
        appointment={appointment}
        doctor={doctor}
      />

      <PrescriptionsModal
        isOpen={isPrescriptionsOpen}
        onClose={() => setIsPrescriptionsOpen(false)}
        appointment={appointment}
        doctor={doctor}
      />

      <MedicalCertificateModal
        isOpen={isMedicalCertificateOpen}
        onClose={() => setIsMedicalCertificateOpen(false)}
        appointment={appointment}
        doctor={doctor}
      />

      <ReferralLetterModal
        isOpen={isReferralLetterOpen}
        onClose={() => setIsReferralLetterOpen(false)}
        appointment={appointment}
        doctor={doctor}
      />
    </Dialog>
  );
}