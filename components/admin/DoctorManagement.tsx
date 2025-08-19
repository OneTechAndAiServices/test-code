import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Dialog, DialogTrigger } from '../ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Plus, Edit, Eye } from 'lucide-react';
import { AddDoctorModal } from './AddDoctorModal';
import { EditDoctorModal } from './EditDoctorModal';
import { ViewDoctorModal } from './ViewDoctorModal';
import { DoctorManagementProps, Doctor } from './types';

export function DoctorManagement({ doctors, setDoctors }: DoctorManagementProps) {
  const [showAddDoctorModal, setShowAddDoctorModal] = useState(false);
  const [showEditDoctorModal, setShowEditDoctorModal] = useState(false);
  const [showViewDoctorModal, setShowViewDoctorModal] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | null>(null);

  const handleEditDoctor = (doctor: Doctor) => {
    setSelectedDoctorId(doctor.id);
    setShowEditDoctorModal(true);
  };

  const handleViewDoctor = (doctor: Doctor) => {
    setSelectedDoctorId(doctor.id);
    setShowViewDoctorModal(true);
  };

  const getSelectedDoctor = () => {
    return doctors.find(d => d.id === selectedDoctorId);
  };

  // Helper function to safely get doctor initials
  const getDoctorInitials = (doctor: Doctor) => {
    // Check if doctor has name property
    if (!doctor || !doctor.name || typeof doctor.name !== 'string') {
      // Try alternative name properties
      if (doctor.firstName && doctor.lastName) {
        return `${doctor.firstName[0]}${doctor.lastName[0]}`.toUpperCase();
      }
      if (doctor.firstName) {
        return doctor.firstName[0].toUpperCase();
      }
      if (doctor.lastName) {
        return doctor.lastName[0].toUpperCase();
      }
      return 'DR'; // Default fallback
    }
    
    // Safe split operation
    return doctor.name
      .split(' ')
      .map(n => n && n[0] ? n[0].toUpperCase() : '')
      .join('')
      .substring(0, 2) || 'DR'; // Limit to 2 characters and provide fallback
  };

  // Helper function to get doctor display name
  const getDoctorDisplayName = (doctor: Doctor) => {
    if (doctor.name && typeof doctor.name === 'string') {
      return doctor.name;
    }
    if (doctor.firstName && doctor.lastName) {
      return `Dr. ${doctor.firstName} ${doctor.lastName}`;
    }
    if (doctor.firstName) {
      return `Dr. ${doctor.firstName}`;
    }
    return 'Doctor';
  };

  // Helper function to get doctor title/specialization
  const getDoctorTitle = (doctor: Doctor) => {
    if (doctor.title && typeof doctor.title === 'string') {
      return doctor.title;
    }
    if (doctor.specialization && typeof doctor.specialization === 'string') {
      return doctor.specialization;
    }
    return 'General Practitioner';
  };

  // Filter out invalid doctors
  const validDoctors = doctors?.filter(doctor => 
    doctor && 
    typeof doctor === 'object' && 
    doctor.id !== undefined
  ) || [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Doctor Management</h2>
          <p className="text-gray-600">Manage your medical staff and their profiles</p>
        </div>
        <Dialog open={showAddDoctorModal} onOpenChange={setShowAddDoctorModal}>
          <DialogTrigger asChild>
            <Button 
              onClick={() => setShowAddDoctorModal(true)}
              className="healthcare-banner-gradient text-white hover:opacity-90"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Doctor
            </Button>
          </DialogTrigger>
          <AddDoctorModal 
            doctors={doctors}
            setDoctors={setDoctors}
            onClose={() => setShowAddDoctorModal(false)}
          />
        </Dialog>
      </div>

      {/* Edit Doctor Modal */}
      {selectedDoctorId && (
        <EditDoctorModal
          isOpen={showEditDoctorModal}
          onClose={() => setShowEditDoctorModal(false)}
          doctor={getSelectedDoctor()}
          doctors={doctors}
          setDoctors={setDoctors}
        />
      )}

      {/* View Doctor Modal */}
      {selectedDoctorId && (
        <ViewDoctorModal
          isOpen={showViewDoctorModal}
          onClose={() => setShowViewDoctorModal(false)}
          doctor={getSelectedDoctor()}
          onEdit={() => {
            const doctor = getSelectedDoctor();
            if (doctor) {
              setShowViewDoctorModal(false);
              handleEditDoctor(doctor);
            }
          }}
        />
      )}

      {/* Doctors List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {validDoctors.map((doctor) => (
          <Card key={doctor.id} className="overflow-hidden healthcare-card-hover border-0 medical-shadow">
            <div className="relative">
              <div className="w-full h-32 healthcare-banner-gradient"></div>
              <div className="absolute -bottom-8 left-4">
                <Avatar className="w-16 h-16 border-4 border-white medical-shadow">
                  <AvatarImage 
                    src={doctor.profileImage || doctor.image} 
                    alt={getDoctorDisplayName(doctor)} 
                  />
                  <AvatarFallback className="bg-blue-100 text-blue-800 font-semibold">
                    {getDoctorInitials(doctor)}
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
            <CardContent className="pt-12 pb-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">
                    {getDoctorDisplayName(doctor)}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {getDoctorTitle(doctor)}
                  </p>
                </div>
                <Badge 
                  variant={doctor.status === 'Active' ? 'default' : 'secondary'}
                  className={doctor.status === 'Active' ? 'bg-green-100 text-green-800' : ''}
                >
                  {doctor.status || 'Active'}
                </Badge>
              </div>
              
              <p className="text-sm text-gray-600 mb-3">
                {doctor.experience || doctor.yearsOfExperience ? 
                  `${doctor.experience || doctor.yearsOfExperience} years experience` : 
                  'Experience information not available'
                }
              </p>
              
              {/* Qualifications */}
              {doctor.qualifications && Array.isArray(doctor.qualifications) && doctor.qualifications.length > 0 && (
                <div className="mb-2">
                  <div className="flex flex-wrap gap-1">
                    {doctor.qualifications.slice(0, 3).map((qual, index) => (
                      <Badge key={index} variant="outline" className="text-xs border-blue-200 text-blue-700">
                        {qual}
                      </Badge>
                    ))}
                    {doctor.qualifications.length > 3 && (
                      <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-700">
                        +{doctor.qualifications.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              )}
              
              {/* Specializations */}
              {doctor.specializations && Array.isArray(doctor.specializations) && doctor.specializations.length > 0 && (
                <div className="mb-2">
                  <div className="flex flex-wrap gap-1">
                    {doctor.specializations.slice(0, 2).map((spec, index) => (
                      <Badge key={index} variant="secondary" className="text-xs bg-blue-50 text-blue-700">
                        {spec}
                      </Badge>
                    ))}
                    {doctor.specializations.length > 2 && (
                      <Badge variant="outline" className="text-xs border-gray-200 text-gray-600">
                        +{doctor.specializations.length - 2}
                      </Badge>
                    )}
                  </div>
                </div>
              )}
              
              {/* Stats */}
              <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
                <span className="flex items-center">
                  ⭐ {doctor.patientRating || doctor.rating || '4.8'}/5
                </span>
                <span>{doctor.totalAppointments || doctor.appointmentCount || '0'} appointments</span>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1 border-blue-200 text-blue-700 hover:bg-blue-50"
                  onClick={() => handleEditDoctor(doctor)}
                >
                  <Edit className="w-3 h-3 mr-1" />
                  Edit
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  className="border-blue-200 text-blue-700 hover:bg-blue-50"
                  onClick={() => handleViewDoctor(doctor)}
                >
                  <Eye className="w-3 h-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {validDoctors.length === 0 && (
        <Card className="border-0 medical-shadow">
          <CardContent className="py-12 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Doctors Added</h3>
            <p className="text-gray-600 mb-4">Get started by adding your first medical professional to the system.</p>
            <Button 
              onClick={() => setShowAddDoctorModal(true)}
              className="healthcare-banner-gradient text-white hover:opacity-90"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add First Doctor
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}