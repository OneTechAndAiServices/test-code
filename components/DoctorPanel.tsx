import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { ViewAppointmentDetailsModal } from './ViewAppointmentDetailsModal';
import { MedicalNotesModal } from './MedicalNotesModal';
import { PrescriptionsModal } from './PrescriptionsModal';
import { MedicalCertificateModal } from './MedicalCertificateModal';
import { ReferralLetterModal } from './ReferralLetterModal';
import { EmergencyReferralModal } from './EmergencyReferralModal';
import { 
  Calendar, 
  Clock, 
  User, 
  Search, 
  FileText, 
  Pill, 
  Award, 
  Send, 
  AlertTriangle,
  LogOut,
  Video,
  ExternalLink,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';

interface DoctorPanelProps {
  doctorId: string;
  doctors: any[];
  appointments: any[];
  setAppointments: (appointments: any[]) => void;
  onLogout: () => void;
}

export function DoctorPanel({ doctorId, doctors, appointments, setAppointments, onLogout }: DoctorPanelProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [showPrescriptionsModal, setShowPrescriptionsModal] = useState(false);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [showReferralModal, setShowReferralModal] = useState(false);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);

  const doctor = doctors.find(d => d.id === doctorId);
  const doctorAppointments = appointments.filter(apt => apt.doctorId === doctorId);

  // Filter appointments
  const filteredAppointments = doctorAppointments.filter(appointment => {
    const matchesSearch = searchTerm === '' || 
      appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.reasonForVisit?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDate = selectedDate === '' || appointment.date === selectedDate;
    
    return matchesSearch && matchesDate;
  });

  // Group appointments by status
  const upcomingAppointments = filteredAppointments.filter(apt => 
    apt.status === 'Scheduled' || apt.status === 'Confirmed'
  );
  const todaysAppointments = filteredAppointments.filter(apt => 
    apt.date === new Date().toISOString().split('T')[0]
  );
  const completedAppointments = filteredAppointments.filter(apt => 
    apt.status === 'Completed'
  );

  const handleStatusUpdate = (appointmentId: string, newStatus: string) => {
    setAppointments(
      appointments.map(apt => 
        apt.id === appointmentId 
          ? { ...apt, status: newStatus, updatedAt: new Date().toISOString() }
          : apt
      )
    );
  };

  const handleJoinGoogleMeet = (googleMeetLink: string) => {
    if (googleMeetLink) {
      window.open(googleMeetLink, '_blank');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled': return 'bg-blue-500';
      case 'Confirmed': return 'bg-green-500';
      case 'Completed': return 'bg-gray-500';
      case 'Cancelled': return 'bg-red-500';
      case 'No Show': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const renderAppointmentCard = (appointment: any) => (
    <Card key={appointment.id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="font-semibold text-lg">{appointment.patientName}</h3>
            <p className="text-sm text-gray-600">
              {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
            </p>
          </div>
          <Badge className={`${getStatusColor(appointment.status)} text-white`}>
            {appointment.status}
          </Badge>
        </div>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm">
            <FileText className="w-4 h-4 mr-2 text-gray-500" />
            <span><strong>Reason:</strong> {appointment.reasonForVisit || appointment.reasonForBooking}</span>
          </div>
          
          {appointment.allergies && (
            <div className="flex items-center text-sm">
              <AlertTriangle className="w-4 h-4 mr-2 text-red-500" />
              <span><strong>Allergies:</strong> {appointment.allergies}</span>
            </div>
          )}

          {appointment.appointmentType && (
            <div className="flex items-center text-sm">
              <Calendar className="w-4 h-4 mr-2 text-gray-500" />
              <span><strong>Service:</strong> {appointment.appointmentType}</span>
            </div>
          )}

          {appointment.consultationFee && (
            <div className="flex items-center text-sm">
              <span className="w-4 h-4 mr-2 text-green-500">£</span>
              <span><strong>Fee:</strong> £{appointment.consultationFee}</span>
            </div>
          )}

          {appointment.patientEmail && (
            <div className="flex items-center text-sm">
              <Mail className="w-4 h-4 mr-2 text-gray-500" />
              <span>{appointment.patientEmail}</span>
            </div>
          )}

          {appointment.patientPhone && (
            <div className="flex items-center text-sm">
              <Phone className="w-4 h-4 mr-2 text-gray-500" />
              <span>{appointment.patientPhone}</span>
            </div>
          )}

          {appointment.patientAddress && (
            <div className="flex items-center text-sm">
              <MapPin className="w-4 h-4 mr-2 text-gray-500" />
              <span>{appointment.patientAddress}</span>
            </div>
          )}
        </div>

        {appointment.googleMeetLink && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Video className="w-4 h-4 mr-2 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">Google Meet Consultation</span>
              </div>
              <Button
                size="sm"
                onClick={() => handleJoinGoogleMeet(appointment.googleMeetLink)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <ExternalLink className="w-3 h-3 mr-1" />
                Join Meeting
              </Button>
            </div>
            <p className="text-xs text-blue-600 mt-1">
              Click to join the video consultation
            </p>
          </div>
        )}
        
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setSelectedAppointment(appointment);
              setShowDetailsModal(true);
            }}
          >
            <User className="w-3 h-3 mr-1" />
            View Details
          </Button>
          
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setSelectedAppointment(appointment);
              setShowNotesModal(true);
            }}
          >
            <FileText className="w-3 h-3 mr-1" />
            Notes
          </Button>
          
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setSelectedAppointment(appointment);
              setShowPrescriptionsModal(true);
            }}
          >
            <Pill className="w-3 h-3 mr-1" />
            Prescriptions
          </Button>
          
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setSelectedAppointment(appointment);
              setShowCertificateModal(true);
            }}
          >
            <Award className="w-3 h-3 mr-1" />
            Certificate
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setSelectedAppointment(appointment);
              setShowReferralModal(true);
            }}
          >
            <Send className="w-3 h-3 mr-1" />
            Referral
          </Button>

          {(appointment.status === 'Scheduled' || appointment.status === 'Confirmed') && (
            <Button
              size="sm"
              onClick={() => handleStatusUpdate(appointment.id, 'Completed')}
              className="bg-green-600 hover:bg-green-700"
            >
              <Calendar className="w-3 h-3 mr-1" />
              Complete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Doctor Not Found</h2>
          <p className="text-gray-600 mb-4">The specified doctor profile could not be found.</p>
          <Button onClick={onLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Back to Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Dr. {doctor.firstName} {doctor.lastName}
              </h1>
              <p className="text-gray-600">{doctor.specialization}</p>
            </div>
            <Button variant="outline" onClick={onLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="w-8 h-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Today's Appointments</p>
                  <p className="text-2xl font-bold text-gray-900">{todaysAppointments.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="w-8 h-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Upcoming</p>
                  <p className="text-2xl font-bold text-gray-900">{upcomingAppointments.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <User className="w-8 h-8 text-purple-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">{completedAppointments.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Video className="w-8 h-8 text-orange-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Video Consultations</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {doctorAppointments.filter(apt => apt.googleMeetLink).length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Label htmlFor="search">Search Appointments</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="search"
                    placeholder="Search by patient name or reason..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="date">Filter by Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Appointments Tabs */}
        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="today">Today's Appointments</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-4">
            {todaysAppointments.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">No appointments today</h3>
                  <p className="text-gray-500">You have no scheduled appointments for today.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {todaysAppointments.map(renderAppointmentCard)}
              </div>
            )}
          </TabsContent>

          <TabsContent value="upcoming" className="space-y-4">
            {upcomingAppointments.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">No upcoming appointments</h3>
                  <p className="text-gray-500">You have no scheduled upcoming appointments.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {upcomingAppointments.map(renderAppointmentCard)}
              </div>
            )}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {completedAppointments.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">No completed appointments</h3>
                  <p className="text-gray-500">You have no completed appointments yet.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {completedAppointments.map(renderAppointmentCard)}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Emergency Referral Button */}
        <div className="fixed bottom-6 right-6">
          <Button
            onClick={() => setShowEmergencyModal(true)}
            className="bg-red-600 hover:bg-red-700 text-white rounded-full p-4 shadow-lg"
            size="lg"
          >
            <AlertTriangle className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Modals */}
      {showDetailsModal && selectedAppointment && (
        <ViewAppointmentDetailsModal
          appointment={selectedAppointment}
          isOpen={showDetailsModal}
          onClose={() => setShowDetailsModal(false)}
        />
      )}

      {showNotesModal && selectedAppointment && (
        <MedicalNotesModal
          appointment={selectedAppointment}
          isOpen={showNotesModal}
          onClose={() => setShowNotesModal(false)}
          onSave={(notes) => {
            setAppointments(
              appointments.map(apt => 
                apt.id === selectedAppointment.id 
                  ? { ...apt, medicalNotes: notes, updatedAt: new Date().toISOString() }
                  : apt
              )
            );
            setShowNotesModal(false);
          }}
        />
      )}

      {showPrescriptionsModal && selectedAppointment && (
        <PrescriptionsModal
          appointment={selectedAppointment}
          isOpen={showPrescriptionsModal}
          onClose={() => setShowPrescriptionsModal(false)}
          onSave={(prescriptions) => {
            setAppointments(
              appointments.map(apt => 
                apt.id === selectedAppointment.id 
                  ? { ...apt, prescriptions, updatedAt: new Date().toISOString() }
                  : apt
              )
            );
            setShowPrescriptionsModal(false);
          }}
        />
      )}

      {showCertificateModal && selectedAppointment && (
        <MedicalCertificateModal
          appointment={selectedAppointment}
          doctor={doctor}
          isOpen={showCertificateModal}
          onClose={() => setShowCertificateModal(false)}
          onSave={(certificate) => {
            setAppointments(
              appointments.map(apt => 
                apt.id === selectedAppointment.id 
                  ? { 
                      ...apt, 
                      certificates: [...(apt.certificates || []), certificate],
                      updatedAt: new Date().toISOString()
                    }
                  : apt
              )
            );
            setShowCertificateModal(false);
          }}
        />
      )}

      {showReferralModal && selectedAppointment && (
        <ReferralLetterModal
          appointment={selectedAppointment}
          doctor={doctor}
          isOpen={showReferralModal}
          onClose={() => setShowReferralModal(false)}
          onSave={(referral) => {
            setAppointments(
              appointments.map(apt => 
                apt.id === selectedAppointment.id 
                  ? { 
                      ...apt, 
                      referrals: [...(apt.referrals || []), referral],
                      updatedAt: new Date().toISOString()
                    }
                  : apt
              )
            );
            setShowReferralModal(false);
          }}
        />
      )}

      {showEmergencyModal && (
        <EmergencyReferralModal
          doctor={doctor}
          isOpen={showEmergencyModal}
          onClose={() => setShowEmergencyModal(false)}
        />
      )}
    </div>
  );
}