import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog } from '../ui/dialog';
import { 
  Plus, 
  Edit, 
  Eye, 
  Trash2, 
  Stethoscope, 
  Clock, 
  DollarSign, 
  Users, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Activity
} from 'lucide-react';
import { Doctor, AppointmentType } from './types';
import { AddAppointmentTypeModal } from './AddAppointmentTypeModal';
import { EditAppointmentTypeModal } from './EditAppointmentTypeModal';
import { ViewAppointmentTypeModal } from './ViewAppointmentTypeModal';

interface AppointmentTypesManagementProps {
  doctors: Doctor[];
  appointmentTypes: AppointmentType[];
  setAppointmentTypes: (appointmentTypes: AppointmentType[]) => void;
}

export function AppointmentTypesManagement({ 
  doctors, 
  appointmentTypes, 
  setAppointmentTypes 
}: AppointmentTypesManagementProps) {
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedAppointmentType, setSelectedAppointmentType] = useState<AppointmentType | null>(null);

  // Safe filter with null checks
  const filteredAppointmentTypes = selectedDoctorId 
    ? (appointmentTypes || []).filter(type => type && type.doctorId === selectedDoctorId)
    : (appointmentTypes || []);

  // Safe doctor lookup
  const selectedDoctor = (doctors || []).find(doctor => doctor && doctor.id === selectedDoctorId);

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

  // Helper function to safely get appointment type description
  const getAppointmentDescription = (appointmentType: any) => {
    if (!appointmentType) return 'No description available';
    if (appointmentType.description && typeof appointmentType.description === 'string') {
      return appointmentType.description.length > 60 
        ? `${appointmentType.description.substring(0, 60)}...`
        : appointmentType.description;
    }
    return 'No description available';
  };

  // Helper function to safely get available slots
  const getAvailableSlots = (appointmentType: any) => {
    if (!appointmentType || !appointmentType.availableSlots) return [];
    if (Array.isArray(appointmentType.availableSlots)) return appointmentType.availableSlots;
    return [];
  };

  const handleAddAppointmentType = () => {
    if (!selectedDoctorId) {
      alert('Please select a doctor first');
      return;
    }
    setShowAddModal(true);
  };

  const handleEditAppointmentType = (appointmentType: AppointmentType) => {
    setSelectedAppointmentType(appointmentType);
    setShowEditModal(true);
  };

  const handleViewAppointmentType = (appointmentType: AppointmentType) => {
    setSelectedAppointmentType(appointmentType);
    setShowViewModal(true);
  };

  const handleDeleteAppointmentType = (appointmentTypeId: number) => {
    const appointmentType = (appointmentTypes || []).find(type => type && type.id === appointmentTypeId);
    if (appointmentType && confirm(`Are you sure you want to delete "${appointmentType.serviceName || 'this appointment type'}"?`)) {
      const updatedTypes = (appointmentTypes || []).filter(type => type && type.id !== appointmentTypeId);
      setAppointmentTypes(updatedTypes);
      
      setTimeout(() => {
        alert(`✅ Appointment type "${appointmentType.serviceName || 'appointment type'}" has been deleted!`);
      }, 300);
    }
  };

  const handleToggleStatus = (appointmentTypeId: number) => {
    const updatedTypes = (appointmentTypes || []).map(type => 
      type && type.id === appointmentTypeId 
        ? { ...type, isActive: !type.isActive }
        : type
    );
    setAppointmentTypes(updatedTypes);
    
    const appointmentType = (appointmentTypes || []).find(type => type && type.id === appointmentTypeId);
    if (appointmentType) {
      const statusText = appointmentType.isActive ? 'deactivated' : 'activated';
      setTimeout(() => {
        alert(`✅ "${appointmentType.serviceName || 'appointment type'}" has been ${statusText}!`);
      }, 300);
    }
  };

  const getStatusBadge = (isActive: boolean) => {
    return (
      <Badge 
        variant={isActive ? "default" : "secondary"}
        className={isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}
      >
        {isActive ? 'Active' : 'Inactive'}
      </Badge>
    );
  };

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

  const calculateStats = () => {
    const doctorTypes = filteredAppointmentTypes.filter(type => type && typeof type === 'object');
    return {
      total: doctorTypes.length,
      active: doctorTypes.filter(type => type.isActive).length,
      inactive: doctorTypes.filter(type => !type.isActive).length,
      averageFee: doctorTypes.length > 0 
        ? Math.round(doctorTypes.reduce((sum, type) => sum + (type.fee || 0), 0) / doctorTypes.length)
        : 0,
      averageDuration: doctorTypes.length > 0 
        ? Math.round(doctorTypes.reduce((sum, type) => sum + (type.duration || 0), 0) / doctorTypes.length)
        : 0
    };
  };

  const stats = calculateStats();

  const handleDoctorChange = (value: string) => {
    if (value === 'all') {
      setSelectedDoctorId(null);
    } else {
      setSelectedDoctorId(parseInt(value));
    }
  };

  // Safe doctors array for rendering
  const validDoctors = (doctors || []).filter(doctor => 
    doctor && 
    typeof doctor === 'object' && 
    doctor.id !== undefined
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Appointment Types Management</h2>
          <p className="text-gray-600">Manage doctor-specific services, fees, and appointment durations</p>
        </div>
        <Button 
          onClick={handleAddAppointmentType} 
          disabled={!selectedDoctorId}
          className="healthcare-banner-gradient text-white hover:opacity-90"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Appointment Type
        </Button>
      </div>

      {/* Doctor Selection */}
      <Card className="border-0 medical-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-900">
            <Users className="w-5 h-5 text-blue-600" />
            Select Doctor
          </CardTitle>
          <CardDescription className="text-gray-600">
            Choose a doctor to manage their appointment types and services
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Select
                value={selectedDoctorId?.toString() || 'all'}
                onValueChange={handleDoctorChange}
              >
                <SelectTrigger className="border-gray-300 focus:border-blue-500">
                  <SelectValue placeholder="Select a doctor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Doctors</SelectItem>
                  {validDoctors.map((doctor) => (
                    <SelectItem key={doctor.id} value={doctor.id.toString()}>
                      <div className="flex items-center gap-2">
                        <img
                          src={doctor.profileImage || doctor.image || '/api/placeholder/32/32'}
                          alt={getDoctorName(doctor)}
                          className="w-6 h-6 rounded-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = '/api/placeholder/32/32';
                          }}
                        />
                        <div>
                          <p className="font-medium">{getDoctorName(doctor)}</p>
                          <p className="text-xs text-gray-500">{getDoctorTitle(doctor)}</p>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedDoctor && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedDoctor.profileImage || selectedDoctor.image || '/api/placeholder/48/48'}
                    alt={getDoctorName(selectedDoctor)}
                    className="w-12 h-12 rounded-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/api/placeholder/48/48';
                    }}
                  />
                  <div>
                    <h4 className="font-medium text-gray-900">{getDoctorName(selectedDoctor)}</h4>
                    <p className="text-sm text-gray-600">{getDoctorTitle(selectedDoctor)}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {selectedDoctor.room && (
                        <Badge variant="outline" className="text-xs border-blue-200 text-blue-700">
                          {selectedDoctor.room}
                        </Badge>
                      )}
                      <Badge variant="outline" className="text-xs border-blue-200 text-blue-700">
                        Base Fee: £{selectedDoctor.consultationFee || '85'}
                      </Badge>
                      <Badge 
                        variant={selectedDoctor.status === 'Active' ? 'default' : 'secondary'} 
                        className={`text-xs ${selectedDoctor.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}
                      >
                        {selectedDoctor.status || 'Active'}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      {selectedDoctorId && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card className="border-0 medical-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-gray-600">Total Types</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            </CardContent>
          </Card>
          <Card className="border-0 medical-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-gray-600">Active</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{stats.active}</div>
            </CardContent>
          </Card>
          <Card className="border-0 medical-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-4 h-4 text-red-600" />
                <span className="text-sm font-medium text-gray-600">Inactive</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{stats.inactive}</div>
            </CardContent>
          </Card>
          <Card className="border-0 medical-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-gray-600">Avg Fee</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">£{stats.averageFee}</div>
            </CardContent>
          </Card>
          <Card className="border-0 medical-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-orange-600" />
                <span className="text-sm font-medium text-gray-600">Avg Duration</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{stats.averageDuration}m</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Appointment Types List */}
      <Card className="border-0 medical-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-900">
            <Stethoscope className="w-5 h-5 text-blue-600" />
            Appointment Types
            {selectedDoctor && (
              <span className="text-base font-normal text-gray-600">
                - {getDoctorName(selectedDoctor)}
              </span>
            )}
          </CardTitle>
          <CardDescription className="text-gray-600">
            {selectedDoctorId 
              ? `Managing appointment types for ${getDoctorName(selectedDoctor)}`
              : 'Select a doctor to view and manage their appointment types'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredAppointmentTypes.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {selectedDoctorId ? 'No appointment types found' : 'Select a doctor to get started'}
              </h3>
              <p className="text-gray-500 mb-4">
                {selectedDoctorId 
                  ? 'This doctor has no appointment types configured yet.'
                  : 'Choose a doctor from the dropdown above to manage their appointment types.'
                }
              </p>
              {selectedDoctorId && (
                <Button 
                  onClick={handleAddAppointmentType}
                  className="healthcare-banner-gradient text-white hover:opacity-90"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Appointment Type
                </Button>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-gray-700">Service Name</TableHead>
                  <TableHead className="text-gray-700">Category</TableHead>
                  <TableHead className="text-gray-700">Duration</TableHead>
                  <TableHead className="text-gray-700">Fee</TableHead>
                  <TableHead className="text-gray-700">Slots</TableHead>
                  <TableHead className="text-gray-700">Status</TableHead>
                  <TableHead className="text-gray-700">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAppointmentTypes.map((appointmentType) => {
                  if (!appointmentType || typeof appointmentType !== 'object') return null;
                  
                  return (
                    <TableRow key={appointmentType.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium text-gray-900">
                            {appointmentType.serviceName || appointmentType.name || 'Unknown Service'}
                          </p>
                          <p className="text-sm text-gray-600">
                            {getAppointmentDescription(appointmentType)}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          className={getCategoryColor(appointmentType.category || 'General Medicine')} 
                          variant="outline"
                        >
                          {appointmentType.category || 'General Medicine'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-gray-700">
                          <Clock className="w-3 h-3" />
                          {appointmentType.duration || '30'}m
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-gray-700">
                          <DollarSign className="w-3 h-3" />
                          £{appointmentType.fee || appointmentType.consultationFee || '85'}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {getAvailableSlots(appointmentType).length > 0 ? (
                            getAvailableSlots(appointmentType).slice(0, 3).map((slot, index) => (
                              <Badge key={index} variant="secondary" className="text-xs bg-blue-50 text-blue-700">
                                {slot}
                              </Badge>
                            ))
                          ) : (
                            <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-600">
                              No slots
                            </Badge>
                          )}
                          {getAvailableSlots(appointmentType).length > 3 && (
                            <Badge variant="outline" className="text-xs border-gray-200 text-gray-600">
                              +{getAvailableSlots(appointmentType).length - 3}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(appointmentType.isActive !== false)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewAppointmentType(appointmentType)}
                            className="border-blue-200 text-blue-700 hover:bg-blue-50"
                          >
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleEditAppointmentType(appointmentType)}
                            className="border-blue-200 text-blue-700 hover:bg-blue-50"
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleToggleStatus(appointmentType.id)}
                            className="border-gray-200 text-gray-700 hover:bg-gray-50"
                          >
                            {appointmentType.isActive !== false ? 
                              <AlertCircle className="w-3 h-3" /> : 
                              <CheckCircle className="w-3 h-3" />
                            }
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDeleteAppointmentType(appointmentType.id)}
                            className="border-red-200 text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Modals */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        {selectedDoctorId && (
          <AddAppointmentTypeModal
            selectedDoctorId={selectedDoctorId}
            doctors={doctors}
            appointmentTypes={appointmentTypes}
            setAppointmentTypes={setAppointmentTypes}
            onClose={() => setShowAddModal(false)}
          />
        )}
      </Dialog>

      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        {selectedAppointmentType && (
          <EditAppointmentTypeModal
            appointmentType={selectedAppointmentType}
            doctors={doctors}
            appointmentTypes={appointmentTypes}
            setAppointmentTypes={setAppointmentTypes}
            onClose={() => {
              setShowEditModal(false);
              setSelectedAppointmentType(null);
            }}
          />
        )}
      </Dialog>

      <Dialog open={showViewModal} onOpenChange={setShowViewModal}>
        {selectedAppointmentType && (
          <ViewAppointmentTypeModal
            appointmentType={selectedAppointmentType}
            doctors={doctors}
            onClose={() => {
              setShowViewModal(false);
              setSelectedAppointmentType(null);
            }}
            onEdit={() => {
              setShowViewModal(false);
              setShowEditModal(true);
            }}
          />
        )}
      </Dialog>
    </div>
  );
}