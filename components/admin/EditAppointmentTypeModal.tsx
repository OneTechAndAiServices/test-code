import React, { useState, useEffect } from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { 
  Save, 
  Edit, 
  Clock, 
  DollarSign, 
  Stethoscope,
  Tag,
  Users,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { Doctor, AppointmentType } from './types';

interface EditAppointmentTypeModalProps {
  appointmentType: AppointmentType;
  doctors: Doctor[];
  appointmentTypes: AppointmentType[];
  setAppointmentTypes: (appointmentTypes: AppointmentType[]) => void;
  onClose: () => void;
}

interface EditAppointmentTypeForm {
  serviceName: string;
  description: string;
  duration: number;
  fee: number;
  category: string;
  availableSlots: string[];
  preparationRequired: boolean;
  followUpIncluded: boolean;
  isActive: boolean;
}

const CATEGORIES = [
  'General Medicine',
  'Cardiology', 
  'Pediatrics',
  'Mental Health',
  'Women\'s Health',
  'Men\'s Health',
  'Preventive Care',
  'Immunization',
  'Endocrinology',
  'Reproductive Health',
  'Dermatology',
  'Orthopedics',
  'Neurology'
];

const TIME_SLOTS = ['Morning', 'Afternoon', 'Evening'];

export function EditAppointmentTypeModal({ 
  appointmentType,
  doctors, 
  appointmentTypes, 
  setAppointmentTypes, 
  onClose 
}: EditAppointmentTypeModalProps) {
  const [appointmentTypeForm, setAppointmentTypeForm] = useState<EditAppointmentTypeForm>({
    serviceName: '',
    description: '',
    duration: 30,
    fee: 80,
    category: '',
    availableSlots: [],
    preparationRequired: false,
    followUpIncluded: true,
    isActive: true
  });

  const selectedDoctor = doctors.find(doctor => doctor.id === appointmentType.doctorId);

  // Initialize form with appointment type data
  useEffect(() => {
    if (appointmentType) {
      setAppointmentTypeForm({
        serviceName: appointmentType.serviceName,
        description: appointmentType.description,
        duration: appointmentType.duration,
        fee: appointmentType.fee,
        category: appointmentType.category,
        availableSlots: appointmentType.availableSlots,
        preparationRequired: appointmentType.preparationRequired,
        followUpIncluded: appointmentType.followUpIncluded,
        isActive: appointmentType.isActive
      });
    }
  }, [appointmentType]);

  const validateForm = (): boolean => {
    if (!appointmentTypeForm.serviceName.trim()) {
      alert('Please enter a service name');
      return false;
    }
    if (!appointmentTypeForm.description.trim()) {
      alert('Please enter a description');
      return false;
    }
    if (!appointmentTypeForm.category) {
      alert('Please select a category');
      return false;
    }
    if (appointmentTypeForm.availableSlots.length === 0) {
      alert('Please select at least one available time slot');
      return false;
    }
    if (appointmentTypeForm.duration <= 0 || appointmentTypeForm.duration > 180) {
      alert('Duration must be between 1 and 180 minutes');
      return false;
    }
    if (appointmentTypeForm.fee <= 0) {
      alert('Fee must be greater than 0');
      return false;
    }

    // Check for duplicate service name for the same doctor (excluding current appointment type)
    const duplicate = appointmentTypes.find(type => 
      type.id !== appointmentType.id &&
      type.doctorId === appointmentType.doctorId && 
      type.serviceName.toLowerCase() === appointmentTypeForm.serviceName.toLowerCase().trim()
    );
    
    if (duplicate) {
      alert(`A service named "${appointmentTypeForm.serviceName}" already exists for this doctor`);
      return false;
    }

    return true;
  };

  const handleSlotToggle = (slot: string) => {
    setAppointmentTypeForm(prev => ({
      ...prev,
      availableSlots: prev.availableSlots.includes(slot)
        ? prev.availableSlots.filter(s => s !== slot)
        : [...prev.availableSlots, slot]
    }));
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    const updatedAppointmentType: AppointmentType = {
      ...appointmentType,
      serviceName: appointmentTypeForm.serviceName.trim(),
      description: appointmentTypeForm.description.trim(),
      duration: appointmentTypeForm.duration,
      fee: appointmentTypeForm.fee,
      category: appointmentTypeForm.category,
      availableSlots: appointmentTypeForm.availableSlots,
      preparationRequired: appointmentTypeForm.preparationRequired,
      followUpIncluded: appointmentTypeForm.followUpIncluded,
      isActive: appointmentTypeForm.isActive,
      lastUpdated: new Date().toISOString().split('T')[0]
    };

    const updatedAppointmentTypes = appointmentTypes.map(type => 
      type.id === appointmentType.id ? updatedAppointmentType : type
    );
    
    setAppointmentTypes(updatedAppointmentTypes);
    onClose();

    setTimeout(() => {
      alert(`✅ "${appointmentTypeForm.serviceName}" has been updated successfully!`);
    }, 300);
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

  return (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Edit className="w-5 h-5" />
          Edit Appointment Type
        </DialogTitle>
        <DialogDescription>
          Update appointment type for {selectedDoctor?.name}
        </DialogDescription>
      </DialogHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Doctor Information */}
          {selectedDoctor && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Doctor Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <img
                    src={selectedDoctor.profileImage}
                    alt={selectedDoctor.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{selectedDoctor.name}</h4>
                    <p className="text-sm text-muted-foreground">{selectedDoctor.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {selectedDoctor.room}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        Base Fee: £{selectedDoctor.consultationFee}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Service Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4" />
                Service Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="service-name">Service Name *</Label>
                  <Input
                    id="service-name"
                    value={appointmentTypeForm.serviceName}
                    onChange={(e) => setAppointmentTypeForm(prev => ({ ...prev, serviceName: e.target.value }))}
                    placeholder="e.g., General Consultation"
                  />
                </div>
                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={appointmentTypeForm.category}
                    onValueChange={(value) => setAppointmentTypeForm(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((category) => (
                        <SelectItem key={category} value={category}>
                          <div className="flex items-center gap-2">
                            <Tag className="w-4 h-4" />
                            {category}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={appointmentTypeForm.description}
                  onChange={(e) => setAppointmentTypeForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Detailed description of the service..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="duration">Duration (minutes) *</Label>
                  <Input
                    id="duration"
                    type="number"
                    min="5"
                    max="180"
                    step="5"
                    value={appointmentTypeForm.duration}
                    onChange={(e) => setAppointmentTypeForm(prev => ({ ...prev, duration: parseInt(e.target.value) || 30 }))}
                  />
                </div>
                <div>
                  <Label htmlFor="fee">Fee (£) *</Label>
                  <Input
                    id="fee"
                    type="number"
                    min="0"
                    step="5"
                    value={appointmentTypeForm.fee}
                    onChange={(e) => setAppointmentTypeForm(prev => ({ ...prev, fee: parseFloat(e.target.value) || 0 }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Availability & Options */}
          <Card>
            <CardHeader>
              <CardTitle>Availability & Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="mb-3 block">Available Time Slots *</Label>
                <div className="flex gap-3">
                  {TIME_SLOTS.map((slot) => (
                    <div key={slot} className="flex items-center space-x-2">
                      <Checkbox
                        id={slot}
                        checked={appointmentTypeForm.availableSlots.includes(slot)}
                        onCheckedChange={() => handleSlotToggle(slot)}
                      />
                      <Label htmlFor={slot}>{slot}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="preparation-required"
                    checked={appointmentTypeForm.preparationRequired}
                    onCheckedChange={(checked) => setAppointmentTypeForm(prev => ({ ...prev, preparationRequired: checked as boolean }))}
                  />
                  <Label htmlFor="preparation-required">Preparation Required</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="follow-up-included"
                    checked={appointmentTypeForm.followUpIncluded}
                    onCheckedChange={(checked) => setAppointmentTypeForm(prev => ({ ...prev, followUpIncluded: checked as boolean }))}
                  />
                  <Label htmlFor="follow-up-included">Follow-up Included</Label>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="is-active"
                  checked={appointmentTypeForm.isActive}
                  onCheckedChange={(checked) => setAppointmentTypeForm(prev => ({ ...prev, isActive: checked as boolean }))}
                />
                <Label htmlFor="is-active">Active Service</Label>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preview Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-center py-2">
                <div className="text-lg font-bold mb-2">
                  {appointmentTypeForm.serviceName || 'Service Name'}
                </div>
                {appointmentTypeForm.category && (
                  <Badge className={getCategoryColor(appointmentTypeForm.category)} variant="outline">
                    {appointmentTypeForm.category}
                  </Badge>
                )}
                <div className="mt-2">
                  <Badge variant={appointmentTypeForm.isActive ? "default" : "secondary"}>
                    {appointmentTypeForm.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration:</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span className="font-medium">{appointmentTypeForm.duration} minutes</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fee:</span>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-3 h-3" />
                    <span className="font-medium">£{appointmentTypeForm.fee}</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Available:</span>
                  <div className="flex flex-wrap gap-1 justify-end">
                    {appointmentTypeForm.availableSlots.map((slot) => (
                      <Badge key={slot} variant="secondary" className="text-xs">
                        {slot}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {appointmentTypeForm.description && (
                <div className="pt-3 border-t">
                  <p className="text-xs text-muted-foreground mb-1">Description:</p>
                  <p className="text-sm">{appointmentTypeForm.description}</p>
                </div>
              )}

              <div className="pt-3 border-t">
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-1">
                    {appointmentTypeForm.preparationRequired ? (
                      <AlertTriangle className="w-3 h-3 text-orange-500" />
                    ) : (
                      <CheckCircle className="w-3 h-3 text-green-500" />
                    )}
                    <span>Preparation {appointmentTypeForm.preparationRequired ? 'Required' : 'Not Required'}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    <span>Follow-up {appointmentTypeForm.followUpIncluded ? 'Included' : 'Not Included'}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Original Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Original Details</CardTitle>
            </CardHeader>
            <CardContent className="text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Created:</span>
                <span>{appointmentType.createdDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Updated:</span>
                <span>{appointmentType.lastUpdated}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">ID:</span>
                <span>#{appointmentType.id}</span>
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