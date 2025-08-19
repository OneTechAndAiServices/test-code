import React, { useState } from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Switch } from '../ui/switch';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import { 
  Save, 
  Plus, 
  Clock, 
  DollarSign, 
  Stethoscope,
  Tag,
  Users,
  CheckCircle,
  AlertTriangle,
  Calendar as CalendarIcon,
  Sun,
  Sunset,
  Moon,
  Trash2,
  Edit3,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { Doctor, AppointmentType, SlotAvailability, DateAvailability, TimeSlot } from './types';

interface AddAppointmentTypeModalProps {
  selectedDoctorId: number;
  doctors: Doctor[];
  appointmentTypes: AppointmentType[];
  setAppointmentTypes: (appointmentTypes: AppointmentType[]) => void;
  onClose: () => void;
}

interface NewAppointmentType {
  serviceName: string;
  description: string;
  duration: number;
  fee: number;
  category: string;
  availableSlots: string[];
  preparationRequired: boolean;
  followUpIncluded: boolean;
  availabilityType: 'general' | 'date-specific';
  dateAvailability: DateAvailability[];
  recurringAvailability: {
    dayOfWeek: number[];
    slots: SlotAvailability[];
  };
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

const DEFAULT_TIME_SLOTS = {
  Morning: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30'],
  Afternoon: ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'],
  Evening: ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00']
};

const SLOT_ICONS = {
  Morning: Sun,
  Afternoon: Sunset,
  Evening: Moon
};

const DAYS_OF_WEEK = [
  { value: 0, label: 'Sunday', short: 'Sun' },
  { value: 1, label: 'Monday', short: 'Mon' },
  { value: 2, label: 'Tuesday', short: 'Tue' },
  { value: 3, label: 'Wednesday', short: 'Wed' },
  { value: 4, label: 'Thursday', short: 'Thu' },
  { value: 5, label: 'Friday', short: 'Fri' },
  { value: 6, label: 'Saturday', short: 'Sat' }
];

export function AddAppointmentTypeModal({ 
  selectedDoctorId, 
  doctors, 
  appointmentTypes, 
  setAppointmentTypes, 
  onClose 
}: AddAppointmentTypeModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [appointmentTypeForm, setAppointmentTypeForm] = useState<NewAppointmentType>({
    serviceName: '',
    description: '',
    duration: 30,
    fee: 80,
    category: '',
    availableSlots: [],
    preparationRequired: false,
    followUpIncluded: true,
    availabilityType: 'general',
    dateAvailability: [],
    recurringAvailability: {
      dayOfWeek: [1, 2, 3, 4, 5], // Default to weekdays
      slots: Object.keys(DEFAULT_TIME_SLOTS).map(slotName => ({
        slot: slotName,
        isActive: true,
        timeSlots: DEFAULT_TIME_SLOTS[slotName as keyof typeof DEFAULT_TIME_SLOTS].map((time, index) => ({
          id: `${slotName.toLowerCase()}-${index}`,
          time,
          isActive: true,
          isCustom: false
        }))
      }))
    }
  });

  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [newTimeSlot, setNewTimeSlot] = useState('');
  const [editingSlot, setEditingSlot] = useState<{ slotIndex: number, timeSlotId: string } | null>(null);

  const selectedDoctor = doctors.find(doctor => doctor.id === selectedDoctorId);

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return appointmentTypeForm.serviceName.trim() !== '' && 
               appointmentTypeForm.description.trim() !== '' && 
               appointmentTypeForm.category !== '';
      case 2:
        return appointmentTypeForm.duration > 0 && appointmentTypeForm.fee > 0;
      case 3:
        if (appointmentTypeForm.availabilityType === 'general') {
          return appointmentTypeForm.recurringAvailability.dayOfWeek.length > 0 &&
                 appointmentTypeForm.recurringAvailability.slots.some(slot => 
                   slot.isActive && slot.timeSlots.some(ts => ts.isActive)
                 );
        } else {
          return appointmentTypeForm.dateAvailability.length > 0;
        }
      default:
        return true;
    }
  };

  const addTimeSlot = (slotIndex: number) => {
    if (!newTimeSlot.match(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)) {
      alert('Please enter a valid time in HH:MM format');
      return;
    }

    const newSlot: TimeSlot = {
      id: `custom-${Date.now()}`,
      time: newTimeSlot,
      isActive: true,
      isCustom: true
    };

    setAppointmentTypeForm(prev => ({
      ...prev,
      recurringAvailability: {
        ...prev.recurringAvailability,
        slots: prev.recurringAvailability.slots.map((slot, index) =>
          index === slotIndex
            ? {
                ...slot,
                timeSlots: [...slot.timeSlots, newSlot].sort((a, b) => a.time.localeCompare(b.time))
              }
            : slot
        )
      }
    }));

    setNewTimeSlot('');
  };

  const removeTimeSlot = (slotIndex: number, timeSlotId: string) => {
    setAppointmentTypeForm(prev => ({
      ...prev,
      recurringAvailability: {
        ...prev.recurringAvailability,
        slots: prev.recurringAvailability.slots.map((slot, index) =>
          index === slotIndex
            ? {
                ...slot,
                timeSlots: slot.timeSlots.filter(ts => ts.id !== timeSlotId)
              }
            : slot
        )
      }
    }));
  };

  const toggleTimeSlot = (slotIndex: number, timeSlotId: string) => {
    setAppointmentTypeForm(prev => ({
      ...prev,
      recurringAvailability: {
        ...prev.recurringAvailability,
        slots: prev.recurringAvailability.slots.map((slot, index) =>
          index === slotIndex
            ? {
                ...slot,
                timeSlots: slot.timeSlots.map(ts =>
                  ts.id === timeSlotId ? { ...ts, isActive: !ts.isActive } : ts
                )
              }
            : slot
        )
      }
    }));
  };

  const toggleSlotCategory = (slotIndex: number) => {
    setAppointmentTypeForm(prev => ({
      ...prev,
      recurringAvailability: {
        ...prev.recurringAvailability,
        slots: prev.recurringAvailability.slots.map((slot, index) =>
          index === slotIndex ? { ...slot, isActive: !slot.isActive } : slot
        )
      }
    }));
  };

  const handleDayOfWeekToggle = (dayValue: number) => {
    setAppointmentTypeForm(prev => ({
      ...prev,
      recurringAvailability: {
        ...prev.recurringAvailability,
        dayOfWeek: prev.recurringAvailability.dayOfWeek.includes(dayValue)
          ? prev.recurringAvailability.dayOfWeek.filter(day => day !== dayValue)
          : [...prev.recurringAvailability.dayOfWeek, dayValue]
      }
    }));
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;
    
    setSelectedDates(prev => {
      const dateString = date.toISOString().split('T')[0];
      const existingIndex = prev.findIndex(d => d.toISOString().split('T')[0] === dateString);
      
      if (existingIndex >= 0) {
        return prev.filter((_, index) => index !== existingIndex);
      } else {
        return [...prev, date];
      }
    });
  };

  const addSelectedDatesToAvailability = () => {
    const newDateAvailability: DateAvailability[] = selectedDates.map(date => ({
      date: date.toISOString().split('T')[0],
      isAvailable: true,
      slots: Object.keys(DEFAULT_TIME_SLOTS).map(slotName => ({
        slot: slotName,
        isActive: true,
        timeSlots: DEFAULT_TIME_SLOTS[slotName as keyof typeof DEFAULT_TIME_SLOTS].map((time, index) => ({
          id: `${slotName.toLowerCase()}-${index}`,
          time,
          isActive: true,
          isCustom: false
        }))
      })),
      notes: ''
    }));

    setAppointmentTypeForm(prev => ({
      ...prev,
      dateAvailability: [
        ...prev.dateAvailability.filter(existing => 
          !newDateAvailability.some(newDate => newDate.date === existing.date)
        ),
        ...newDateAvailability
      ]
    }));

    setSelectedDates([]);
  };

  const handleSubmit = () => {
    if (!validateStep(1) || !validateStep(2) || !validateStep(3) || !selectedDoctor) return;

    // Check for duplicate service name
    const duplicate = appointmentTypes.find(type => 
      type.doctorId === selectedDoctorId && 
      type.serviceName.toLowerCase() === appointmentTypeForm.serviceName.toLowerCase().trim()
    );
    
    if (duplicate) {
      alert(`A service named "${appointmentTypeForm.serviceName}" already exists for this doctor`);
      return;
    }

    // Create backward-compatible availableSlots array
    const availableSlots = appointmentTypeForm.availabilityType === 'general'
      ? appointmentTypeForm.recurringAvailability.slots
          .filter(slot => slot.isActive && slot.timeSlots.some(ts => ts.isActive))
          .map(slot => slot.slot)
      : appointmentTypeForm.dateAvailability
          .flatMap(dateAvail => 
            dateAvail.slots.filter(slot => slot.isActive && slot.timeSlots.some(ts => ts.isActive)).map(slot => slot.slot)
          )
          .filter((slot, index, arr) => arr.indexOf(slot) === index);

    const newAppointmentType: AppointmentType = {
      id: Math.max(...appointmentTypes.map(type => type.id), 0) + 1,
      doctorId: selectedDoctorId,
      doctorName: selectedDoctor.name,
      serviceName: appointmentTypeForm.serviceName.trim(),
      description: appointmentTypeForm.description.trim(),
      duration: appointmentTypeForm.duration,
      fee: appointmentTypeForm.fee,
      category: appointmentTypeForm.category,
      isActive: true,
      availableSlots, // Backward compatibility
      preparationRequired: appointmentTypeForm.preparationRequired,
      followUpIncluded: appointmentTypeForm.followUpIncluded,
      createdDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
      availabilityType: appointmentTypeForm.availabilityType,
      dateAvailability: appointmentTypeForm.availabilityType === 'date-specific' 
        ? appointmentTypeForm.dateAvailability 
        : undefined,
      recurringAvailability: appointmentTypeForm.availabilityType === 'general'
        ? appointmentTypeForm.recurringAvailability
        : undefined
    };

    setAppointmentTypes([...appointmentTypes, newAppointmentType]);
    onClose();

    setTimeout(() => {
      alert(`✅ "${appointmentTypeForm.serviceName}" has been added successfully!`);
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

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3, 4].map((step, index) => (
        <div key={step} className="flex items-center">
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center font-medium
            ${currentStep >= step 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-200 text-gray-600'
            }
          `}>
            {step}
          </div>
          {index < 3 && (
            <div className={`
              w-16 h-1 mx-3
              ${currentStep > step ? 'bg-blue-600' : 'bg-gray-200'}
            `} />
          )}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Service Information</h3>
        <p className="text-muted-foreground">Basic details about the appointment type</p>
      </div>

      {selectedDoctor && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <img
                src={selectedDoctor.profileImage}
                alt={selectedDoctor.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h4 className="font-semibold text-lg">{selectedDoctor.name}</h4>
                <p className="text-muted-foreground">{selectedDoctor.title}</p>
                <div className="flex items-center gap-3 mt-2">
                  <Badge variant="outline">{selectedDoctor.room}</Badge>
                  <Badge variant="outline">Base Fee: £{selectedDoctor.consultationFee}</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <Label htmlFor="service-name" className="text-base">Service Name *</Label>
            <Input
              id="service-name"
              value={appointmentTypeForm.serviceName}
              onChange={(e) => setAppointmentTypeForm(prev => ({ ...prev, serviceName: e.target.value }))}
              placeholder="e.g., General Consultation"
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="category" className="text-base">Category *</Label>
            <Select
              value={appointmentTypeForm.category}
              onValueChange={(value) => setAppointmentTypeForm(prev => ({ ...prev, category: value }))}
            >
              <SelectTrigger className="mt-2">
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
          <Label htmlFor="description" className="text-base">Description *</Label>
          <Textarea
            id="description"
            value={appointmentTypeForm.description}
            onChange={(e) => setAppointmentTypeForm(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Detailed description of the service..."
            rows={6}
            className="mt-2"
          />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Pricing & Duration</h3>
        <p className="text-muted-foreground">Set the consultation fee and appointment duration</p>
      </div>

      <div className="max-w-md mx-auto space-y-6">
        <div>
          <Label htmlFor="duration" className="text-base">Duration (minutes) *</Label>
          <Input
            id="duration"
            type="number"
            min="5"
            max="180"
            step="5"
            value={appointmentTypeForm.duration}
            onChange={(e) => setAppointmentTypeForm(prev => ({ ...prev, duration: parseInt(e.target.value) || 30 }))}
            className="mt-2"
          />
          <p className="text-sm text-muted-foreground mt-1">Recommended: 15-60 minutes</p>
        </div>

        <div>
          <Label htmlFor="fee" className="text-base">Consultation Fee (£) *</Label>
          <Input
            id="fee"
            type="number"
            min="0"
            step="5"
            value={appointmentTypeForm.fee}
            onChange={(e) => setAppointmentTypeForm(prev => ({ ...prev, fee: parseFloat(e.target.value) || 0 }))}
            className="mt-2"
          />
          <p className="text-sm text-muted-foreground mt-1">Base fee: £{selectedDoctor?.consultationFee}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="flex items-center space-x-3">
            <Checkbox
              id="preparation-required"
              checked={appointmentTypeForm.preparationRequired}
              onCheckedChange={(checked) => setAppointmentTypeForm(prev => ({ ...prev, preparationRequired: checked as boolean }))}
            />
            <Label htmlFor="preparation-required">Preparation Required</Label>
          </div>

          <div className="flex items-center space-x-3">
            <Checkbox
              id="follow-up-included"
              checked={appointmentTypeForm.followUpIncluded}
              onCheckedChange={(checked) => setAppointmentTypeForm(prev => ({ ...prev, followUpIncluded: checked as boolean }))}
            />
            <Label htmlFor="follow-up-included">Follow-up Included</Label>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Availability Schedule</h3>
        <p className="text-muted-foreground">Configure when this service is available</p>
      </div>

      {/* Availability Type Selection */}
      <div className="flex justify-center">
        <div className="flex gap-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <input
              type="radio"
              id="general-availability"
              name="availability-type"
              value="general"
              checked={appointmentTypeForm.availabilityType === 'general'}
              onChange={(e) => setAppointmentTypeForm(prev => ({ 
                ...prev, 
                availabilityType: e.target.value as 'general' | 'date-specific' 
              }))}
            />
            <Label htmlFor="general-availability" className="font-medium">Weekly Schedule</Label>
          </div>
          <div className="flex items-center space-x-3">
            <input
              type="radio"
              id="date-specific-availability"
              name="availability-type"
              value="date-specific"
              checked={appointmentTypeForm.availabilityType === 'date-specific'}
              onChange={(e) => setAppointmentTypeForm(prev => ({ 
                ...prev, 
                availabilityType: e.target.value as 'general' | 'date-specific' 
              }))}
            />
            <Label htmlFor="date-specific-availability" className="font-medium">Specific Dates</Label>
          </div>
        </div>
      </div>

      <Tabs value={appointmentTypeForm.availabilityType} className="w-full">
        <TabsContent value="general" className="space-y-8">
          {/* Days of Week Selection */}
          <div>
            <Label className="text-base font-medium mb-4 block">Available Days *</Label>
            <div className="grid grid-cols-4 md:grid-cols-7 gap-3">
              {DAYS_OF_WEEK.map((day) => (
                <div key={day.value} className="flex flex-col items-center">
                  <Checkbox
                    id={`day-${day.value}`}
                    checked={appointmentTypeForm.recurringAvailability.dayOfWeek.includes(day.value)}
                    onCheckedChange={() => handleDayOfWeekToggle(day.value)}
                  />
                  <Label htmlFor={`day-${day.value}`} className="text-sm mt-2 text-center">
                    {day.short}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Time Slots Configuration */}
          <div>
            <Label className="text-base font-medium mb-6 block">Time Slot Management *</Label>
            <div className="space-y-6">
              {appointmentTypeForm.recurringAvailability.slots.map((slot, slotIndex) => {
                const IconComponent = SLOT_ICONS[slot.slot as keyof typeof SLOT_ICONS];
                const activeSlots = slot.timeSlots.filter(ts => ts.isActive).length;
                
                return (
                  <Card key={slot.slot} className="overflow-hidden">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <IconComponent className="w-5 h-5" />
                          <div>
                            <h4 className="font-semibold">{slot.slot}</h4>
                            <p className="text-sm text-muted-foreground">
                              {activeSlots} of {slot.timeSlots.length} slots active
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Label className="text-sm">
                            {slot.isActive ? 'Active' : 'Inactive'}
                          </Label>
                          <Switch
                            checked={slot.isActive}
                            onCheckedChange={() => toggleSlotCategory(slotIndex)}
                          />
                        </div>
                      </div>
                    </CardHeader>
                    
                    {slot.isActive && (
                      <CardContent className="pt-0">
                        {/* Add New Time Slot */}
                        <div className="flex gap-2 mb-4 p-3 bg-gray-50 rounded-lg">
                          <Input
                            placeholder="HH:MM (e.g., 09:15)"
                            value={newTimeSlot}
                            onChange={(e) => setNewTimeSlot(e.target.value)}
                            className="flex-1"
                          />
                          <Button 
                            size="sm" 
                            onClick={() => addTimeSlot(slotIndex)}
                            disabled={!newTimeSlot}
                          >
                            <Plus className="w-4 h-4 mr-1" />
                            Add
                          </Button>
                        </div>

                        {/* Time Slots Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                          {slot.timeSlots.map((timeSlot) => (
                            <div
                              key={timeSlot.id}
                              className={`
                                flex items-center justify-between p-2 rounded-lg border text-sm
                                ${timeSlot.isActive 
                                  ? 'bg-green-50 border-green-200 text-green-800' 
                                  : 'bg-gray-50 border-gray-200 text-gray-500'
                                }
                              `}
                            >
                              <span className="font-medium">{timeSlot.time}</span>
                              <div className="flex items-center gap-1">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-6 w-6 p-0"
                                  onClick={() => toggleTimeSlot(slotIndex, timeSlot.id)}
                                >
                                  {timeSlot.isActive ? (
                                    <ToggleRight className="w-3 h-3 text-green-600" />
                                  ) : (
                                    <ToggleLeft className="w-3 h-3 text-gray-400" />
                                  )}
                                </Button>
                                {timeSlot.isCustom && (
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="h-6 w-6 p-0"
                                    onClick={() => removeTimeSlot(slotIndex, timeSlot.id)}
                                  >
                                    <Trash2 className="w-3 h-3 text-red-500" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="date-specific" className="space-y-6">
          {/* Date Selection */}
          <div className="text-center">
            <Label className="text-base font-medium mb-4 block">Select Available Dates *</Label>
            <div className="inline-block">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-64">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    Select Dates ({selectedDates.length} selected)
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="center">
                  <Calendar
                    mode="multiple"
                    selected={selectedDates}
                    onSelect={(dates) => setSelectedDates(dates || [])}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              
              {selectedDates.length > 0 && (
                <div className="mt-4">
                  <Button onClick={addSelectedDatesToAvailability}>
                    Add {selectedDates.length} Date(s)
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Selected Dates List */}
          {appointmentTypeForm.dateAvailability.length > 0 && (
            <div>
              <Label className="text-base font-medium mb-4 block">Configured Dates</Label>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {appointmentTypeForm.dateAvailability.map((dateAvail, dateIndex) => (
                  <Card key={dateAvail.date} className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">
                        {new Date(dateAvail.date).toLocaleDateString('en-GB', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setAppointmentTypeForm(prev => ({
                            ...prev,
                            dateAvailability: prev.dateAvailability.filter((_, index) => index !== dateIndex)
                          }));
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3">
                      {dateAvail.slots.map((slot, slotIndex) => (
                        <div key={slot.slot} className="flex items-center justify-between text-sm">
                          <span>{slot.slot}</span>
                          <Switch
                            checked={slot.isActive}
                            onCheckedChange={() => {
                              setAppointmentTypeForm(prev => ({
                                ...prev,
                                dateAvailability: prev.dateAvailability.map((dateAvail, dIdx) =>
                                  dIdx === dateIndex
                                    ? {
                                        ...dateAvail,
                                        slots: dateAvail.slots.map((s, sIdx) =>
                                          sIdx === slotIndex ? { ...s, isActive: !s.isActive } : s
                                        )
                                      }
                                    : dateAvail
                                )
                              }));
                            }}
                            size="sm"
                          />
                        </div>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Review & Confirm</h3>
        <p className="text-muted-foreground">Review all details before creating the appointment type</p>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center">
            {appointmentTypeForm.serviceName || 'Service Name'}
          </CardTitle>
          {appointmentTypeForm.category && (
            <div className="text-center">
              <Badge className={getCategoryColor(appointmentTypeForm.category)} variant="outline">
                {appointmentTypeForm.category}
              </Badge>
            </div>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <Label className="text-muted-foreground">Duration</Label>
              <p className="font-medium">{appointmentTypeForm.duration} minutes</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Fee</Label>
              <p className="font-medium">£{appointmentTypeForm.fee}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Preparation</Label>
              <p className="font-medium">
                {appointmentTypeForm.preparationRequired ? 'Required' : 'Not Required'}
              </p>
            </div>
            <div>
              <Label className="text-muted-foreground">Follow-up</Label>
              <p className="font-medium">
                {appointmentTypeForm.followUpIncluded ? 'Included' : 'Not Included'}
              </p>
            </div>
          </div>

          <Separator />

          <div>
            <Label className="text-muted-foreground">Description</Label>
            <p className="text-sm mt-1">{appointmentTypeForm.description}</p>
          </div>

          <Separator />

          <div>
            <Label className="text-muted-foreground">Availability</Label>
            <div className="mt-2">
              {appointmentTypeForm.availabilityType === 'general' ? (
                <div className="space-y-2">
                  <p className="text-sm">
                    <strong>Weekly Schedule:</strong> {appointmentTypeForm.recurringAvailability.dayOfWeek.length} days selected
                  </p>
                  <div className="text-xs text-muted-foreground">
                    {appointmentTypeForm.recurringAvailability.slots.map(slot => (
                      <div key={slot.slot}>
                        {slot.slot}: {slot.timeSlots.filter(ts => ts.isActive).length} active slots
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm">
                    <strong>Specific Dates:</strong> {appointmentTypeForm.dateAvailability.length} dates configured
                  </p>
                  <div className="text-xs text-muted-foreground">
                    Total active slots: {
                      appointmentTypeForm.dateAvailability.reduce(
                        (total, date) => total + date.slots.filter(s => s.isActive).length, 
                        0
                      )
                    }
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <DialogContent className="max-w-5xl max-h-[95vh] overflow-y-auto">
      <DialogHeader className="pb-6">
        <DialogTitle className="flex items-center gap-2 text-xl">
          <Plus className="w-6 h-6" />
          Add New Appointment Type
        </DialogTitle>
        <DialogDescription className="text-base">
          Create a new appointment type for {selectedDoctor?.name}
        </DialogDescription>
      </DialogHeader>

      {renderStepIndicator()}

      <div className="px-2">
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
        {currentStep === 4 && renderStep4()}
      </div>

      <DialogFooter className="pt-8">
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
          
          <div className="flex gap-3">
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
                Create Appointment Type
              </Button>
            )}
          </div>
        </div>
      </DialogFooter>
    </DialogContent>
  );
}