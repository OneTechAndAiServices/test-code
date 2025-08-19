import React from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { 
  Eye, 
  Edit, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  Stethoscope,
  MapPin,
  CreditCard,
  UserCheck,
  Timer,
  MessageSquare
} from 'lucide-react';
import { Appointment, Doctor } from './types';

interface ViewAppointmentModalProps {
  appointment: Appointment;
  doctors: Doctor[];
  onClose: () => void;
  onEdit: () => void;
}

export function ViewAppointmentModal({ appointment, doctors, onClose, onEdit }: ViewAppointmentModalProps) {
  const doctor = doctors.find(d => d.id === appointment.doctorId);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'completed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getAppointmentTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'general consultation':
        return 'bg-blue-100 text-blue-800';
      case 'follow-up':
        return 'bg-green-100 text-green-800';
      case 'vaccination':
        return 'bg-orange-100 text-orange-800';
      case 'health check':
        return 'bg-purple-100 text-purple-800';
      case 'emergency':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  return (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Eye className="w-5 h-5" />
          Appointment Details
        </DialogTitle>
        <DialogDescription>
          Complete information for appointment #{appointment.id}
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
                  <label className="text-sm font-medium text-muted-foreground">Patient Name</label>
                  <p className="font-medium">{appointment.patient}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Status</label>
                  <div>
                    <Badge className={getStatusColor(appointment.status)} variant="outline">
                      {appointment.status}
                    </Badge>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Phone Number</label>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3 h-3 text-muted-foreground" />
                    <p>{appointment.patientPhone}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3 h-3 text-muted-foreground" />
                    <p>{appointment.patientEmail}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Doctor Information */}
          {doctor && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Stethoscope className="w-4 h-4" />
                  Doctor Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <img
                    src={doctor.profileImage}
                    alt={doctor.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{doctor.name}</h3>
                    <p className="text-sm text-muted-foreground">{doctor.title}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {doctor.room}
                      </div>
                      <div className="flex items-center gap-1">
                        <CreditCard className="w-3 h-3" />
                        £{doctor.consultationFee}
                      </div>
                      <div className="flex items-center gap-1">
                        <UserCheck className="w-3 h-3" />
                        {doctor.experience}
                      </div>
                    </div>
                  </div>
                </div>
                <Separator className="my-4" />
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Specializations</label>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {doctor.specializations.map((spec, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Appointment Notes */}
          {appointment.notes && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Appointment Notes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{appointment.notes}</p>
              </CardContent>
            </Card>
          )}

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="text-muted-foreground">Appointment ID</label>
                  <p className="font-medium">#{appointment.id}</p>
                </div>
                <div>
                  <label className="text-muted-foreground">Created By</label>
                  <p className="font-medium">{appointment.createdBy}</p>
                </div>
                <div>
                  <label className="text-muted-foreground">Created Date</label>
                  <p className="font-medium">{formatDate(appointment.createdDate)}</p>
                </div>
                <div>
                  <label className="text-muted-foreground">Duration</label>
                  <div className="flex items-center gap-1">
                    <Timer className="w-3 h-3" />
                    <p className="font-medium">{appointment.duration} minutes</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Appointment Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Appointment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center py-4">
                <div className="text-2xl font-bold mb-2">{appointment.patient}</div>
                <Badge className={getAppointmentTypeColor(appointment.type)} variant="outline">
                  {appointment.type}
                </Badge>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{formatDate(appointment.date)}</p>
                    <p className="text-sm text-muted-foreground">Appointment Date</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{formatTime(appointment.time)}</p>
                    <p className="text-sm text-muted-foreground">Appointment Time</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Timer className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{appointment.duration} minutes</p>
                    <p className="text-sm text-muted-foreground">Duration</p>
                  </div>
                </div>

                {doctor && (
                  <div className="flex items-center gap-3">
                    <Stethoscope className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{doctor.name}</p>
                      <p className="text-sm text-muted-foreground">{doctor.room}</p>
                    </div>
                  </div>
                )}
              </div>

              <Separator />

              <div className="text-center">
                <Badge className={getStatusColor(appointment.status)} variant="outline">
                  {appointment.status.toUpperCase()}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                className="w-full" 
                onClick={onEdit}
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Appointment
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => window.print()}
              >
                <FileText className="w-4 h-4 mr-2" />
                Print Details
              </Button>

              {appointment.status === 'Confirmed' && (
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => alert('Send reminder functionality would be implemented here')}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Send Reminder
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Patient</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => window.open(`tel:${appointment.patientPhone}`)}
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Patient
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => window.open(`mailto:${appointment.patientEmail}`)}
              >
                <Mail className="w-4 h-4 mr-2" />
                Email Patient
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
        <Button onClick={onEdit}>
          <Edit className="w-4 h-4 mr-2" />
          Edit Appointment
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}