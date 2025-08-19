import React from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { 
  Eye, 
  Edit, 
  Clock, 
  DollarSign, 
  Stethoscope,
  Tag,
  Users,
  CheckCircle,
  AlertTriangle,
  Calendar,
  FileText,
  Activity,
  MapPin
} from 'lucide-react';
import { Doctor, AppointmentType } from './types';

interface ViewAppointmentTypeModalProps {
  appointmentType: AppointmentType;
  doctors: Doctor[];
  onClose: () => void;
  onEdit: () => void;
}

export function ViewAppointmentTypeModal({ 
  appointmentType, 
  doctors, 
  onClose, 
  onEdit 
}: ViewAppointmentTypeModalProps) {
  // Safe doctor lookup with validation
  const selectedDoctor = (doctors || []).find(doctor => 
    doctor && doctor.id === appointmentType?.doctorId
  );

  // Helper function to safely get doctor name
  const getDoctorName = (doctor: any) => {
    if (!doctor) return 'Unknown Doctor';
    if (doctor.name && typeof doctor.name === 'string') return doctor.name;
    if (doctor.firstName && doctor.lastName) return `Dr. ${doctor.firstName} ${doctor.lastName}`;
    if (doctor.firstName) return `Dr. ${doctor.firstName}`;
    return 'Unknown Doctor';
  };

  // Helper function to safely get doctor title
  const getDoctorTitle = (doctor: any) => {
    if (!doctor) return 'General Practice';
    if (doctor.title && typeof doctor.title === 'string') return doctor.title;
    if (doctor.specialization && typeof doctor.specialization === 'string') return doctor.specialization;
    return 'General Practice';
  };

  // Helper function to safely get specializations
  const getDoctorSpecializations = (doctor: any) => {
    if (!doctor || !doctor.specializations) return [];
    if (Array.isArray(doctor.specializations)) return doctor.specializations;
    if (typeof doctor.specializations === 'string') return [doctor.specializations];
    if (doctor.specialization && typeof doctor.specialization === 'string') return [doctor.specialization];
    return [];
  };

  // Helper function to safely get available slots
  const getAvailableSlots = (appointmentType: any) => {
    if (!appointmentType || !appointmentType.availableSlots) return [];
    if (Array.isArray(appointmentType.availableSlots)) return appointmentType.availableSlots;
    return [];
  };

  // Validate appointmentType object
  if (!appointmentType || typeof appointmentType !== 'object') {
    return (
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            Error Loading Appointment Type
          </DialogTitle>
          <DialogDescription>
            The appointment type data is not available or corrupted.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    );
  }

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'General Medicine': 'bg-blue-100 text-blue-800',
      'Cardiology': 'bg-red-100 text-red-800',
      'Pediatrics': 'bg-green-100 text-green-800',
      'Mental Health': 'bg-purple-100 text-purple-800',
      'Women\'s Health': 'bg-pink-100 text-pink-800',
      'Men\'s Health': 'bg-indigo-100 text-indigo-800',
      'Preventive Care': 'bg-cyan-100 text-cyan-800',
      'Immunization': 'bg-yellow-100 text-yellow-800',
      'Endocrinology': 'bg-orange-100 text-orange-800',
      'Reproductive Health': 'bg-rose-100 text-rose-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const availableSlots = getAvailableSlots(appointmentType);
  const doctorSpecializations = getDoctorSpecializations(selectedDoctor);

  return (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto border-0 medical-shadow-lg">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2 text-gray-900">
          <Eye className="w-5 h-5 text-blue-600" />
          Appointment Type Details
        </DialogTitle>
        <DialogDescription className="text-gray-600">
          Complete information for {appointmentType.serviceName || appointmentType.name || 'Unknown Service'}
        </DialogDescription>
      </DialogHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Doctor Information */}
          {selectedDoctor && (
            <Card className="border-0 medical-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-900">
                  <Users className="w-4 h-4 text-blue-600" />
                  Doctor Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <img
                    src={selectedDoctor.profileImage || selectedDoctor.image || '/api/placeholder/64/64'}
                    alt={getDoctorName(selectedDoctor)}
                    className="w-16 h-16 rounded-full object-cover medical-shadow"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/api/placeholder/64/64';
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{getDoctorName(selectedDoctor)}</h3>
                    <p className="text-sm text-gray-600">{getDoctorTitle(selectedDoctor)}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      {selectedDoctor.room && (
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {selectedDoctor.room}
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        Base Fee: £{selectedDoctor.consultationFee || '85'}
                      </div>
                      {(selectedDoctor.experience || selectedDoctor.yearsOfExperience) && (
                        <div className="flex items-center gap-1">
                          <Activity className="w-3 h-3" />
                          {selectedDoctor.experience || `${selectedDoctor.yearsOfExperience} years`}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {doctorSpecializations.length > 0 && (
                  <>
                    <Separator className="my-4" />
                    <div>
                      <label className="text-sm font-medium text-gray-600">Specializations</label>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {doctorSpecializations.map((spec, index) => (
                          <Badge key={index} variant="secondary" className="text-xs bg-blue-50 text-blue-700">
                            {spec}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          )}

          {/* Service Details */}
          <Card className="border-0 medical-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <Stethoscope className="w-4 h-4 text-blue-600" />
                Service Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Service Name</label>
                  <p className="font-medium text-gray-900">
                    {appointmentType.serviceName || appointmentType.name || 'Unknown Service'}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Category</label>
                  <div className="mt-1">
                    <Badge 
                      className={getCategoryColor(appointmentType.category || 'General Medicine')} 
                      variant="outline"
                    >
                      {appointmentType.category || 'General Medicine'}
                    </Badge>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Duration</label>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="w-4 h-4 text-gray-600" />
                    <p className="font-medium text-gray-900">
                      {appointmentType.duration || '30'} minutes
                    </p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Fee</label>
                  <div className="flex items-center gap-1 mt-1">
                    <DollarSign className="w-4 h-4 text-gray-600" />
                    <p className="font-medium text-gray-900">
                      £{appointmentType.fee || appointmentType.consultationFee || '85'}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">Description</label>
                <p className="text-sm leading-relaxed mt-1 text-gray-700">
                  {appointmentType.description || 'No description available for this service.'}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Availability & Settings */}
          <Card className="border-0 medical-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <Calendar className="w-4 h-4 text-blue-600" />
                Availability & Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600">Available Time Slots</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {availableSlots.length > 0 ? (
                    availableSlots.map((slot, index) => (
                      <Badge key={index} variant="secondary" className="text-sm bg-blue-50 text-blue-700">
                        {slot}
                      </Badge>
                    ))
                  ) : (
                    <Badge variant="outline" className="text-sm border-gray-200 text-gray-600">
                      No specific slots configured
                    </Badge>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Patient Preparation</label>
                  <div className="flex items-center gap-2 mt-1">
                    {appointmentType.preparationRequired ? (
                      <>
                        <AlertTriangle className="w-4 h-4 text-orange-500" />
                        <span className="text-sm text-gray-700">Preparation Required</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-gray-700">No Preparation Required</span>
                      </>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Follow-up Care</label>
                  <div className="flex items-center gap-2 mt-1">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-700">
                      Follow-up {appointmentType.followUpIncluded ? 'Included' : 'Not Included'}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">Service Status</label>
                <div className="mt-1">
                  <Badge 
                    variant={appointmentType.isActive !== false ? "default" : "secondary"}
                    className={appointmentType.isActive !== false ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}
                  >
                    {appointmentType.isActive !== false ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card className="border-0 medical-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <FileText className="w-4 h-4 text-blue-600" />
                Additional Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="text-gray-600">Service ID</label>
                  <p className="font-medium text-gray-900">#{appointmentType.id || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-gray-600">Doctor ID</label>
                  <p className="font-medium text-gray-900">#{appointmentType.doctorId || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-gray-600">Created Date</label>
                  <p className="font-medium text-gray-900">
                    {appointmentType.createdDate || new Date().toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="text-gray-600">Last Updated</label>
                  <p className="font-medium text-gray-900">
                    {appointmentType.lastUpdated || 'Not available'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Service Summary */}
        <div className="space-y-6">
          <Card className="border-0 medical-shadow">
            <CardHeader>
              <CardTitle className="text-gray-900">Service Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center py-4">
                <div className="text-xl font-bold mb-2 text-gray-900">
                  {appointmentType.serviceName || appointmentType.name || 'Unknown Service'}
                </div>
                <Badge 
                  className={getCategoryColor(appointmentType.category || 'General Medicine')} 
                  variant="outline"
                >
                  {appointmentType.category || 'General Medicine'}
                </Badge>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {appointmentType.duration || '30'} minutes
                    </p>
                    <p className="text-sm text-gray-600">Duration</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <DollarSign className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="font-medium text-gray-900">
                      £{appointmentType.fee || appointmentType.consultationFee || '85'}
                    </p>
                    <p className="text-sm text-gray-600">Consultation Fee</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Tag className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {appointmentType.category || 'General Medicine'}
                    </p>
                    <p className="text-sm text-gray-600">Service Category</p>
                  </div>
                </div>

                {selectedDoctor && (
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-gray-600" />
                    <div>
                      <p className="font-medium text-gray-900">{getDoctorName(selectedDoctor)}</p>
                      <p className="text-sm text-gray-600">
                        {selectedDoctor.room || 'Room not specified'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <Separator />

              <div className="text-center">
                <Badge 
                  variant={appointmentType.isActive !== false ? "default" : "secondary"}
                  className={appointmentType.isActive !== false ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}
                >
                  {appointmentType.isActive !== false ? 'ACTIVE SERVICE' : 'INACTIVE SERVICE'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Available Slots */}
          <Card className="border-0 medical-shadow">
            <CardHeader>
              <CardTitle className="text-gray-900">Available Slots</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {availableSlots.length > 0 ? (
                  availableSlots.map((slot, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-blue-50 rounded">
                      <span className="font-medium text-gray-900">{slot}</span>
                      <Badge variant="outline" className="text-xs border-green-200 text-green-700">
                        Available
                      </Badge>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-gray-500">
                    <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No specific time slots configured</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-0 medical-shadow">
            <CardHeader>
              <CardTitle className="text-gray-900">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                className="w-full healthcare-banner-gradient text-white hover:opacity-90" 
                onClick={onEdit}
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Service
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full border-blue-200 text-blue-700 hover:bg-blue-50"
                onClick={() => window.print()}
              >
                <FileText className="w-4 h-4 mr-2" />
                Print Details
              </Button>

              <Button 
                variant="outline" 
                className="w-full border-blue-200 text-blue-700 hover:bg-blue-50"
                onClick={() => alert('Booking calendar functionality would be implemented here')}
              >
                <Calendar className="w-4 h-4 mr-2" />
                View Bookings
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onClose} className="border-gray-300">
          Close
        </Button>
        <Button onClick={onEdit} className="healthcare-banner-gradient text-white hover:opacity-90">
          <Edit className="w-4 h-4 mr-2" />
          Edit Service
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}