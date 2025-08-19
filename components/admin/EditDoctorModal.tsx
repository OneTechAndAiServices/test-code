import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import { 
  Save, 
  Upload, 
  X, 
  GraduationCap, 
  Stethoscope, 
  Languages,
  User,
  Mail,
  Phone,
  Calendar,
  Eye,
  Edit3,
  Building,
  Clock,
  Star,
  FileText,
  Settings
} from 'lucide-react';
import { NewDoctorForm, Doctor } from './types';
import { handleImageUpload, removeUploadedImage, validateDoctorForm } from './helpers';

interface EditDoctorModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctor?: Doctor;
  doctors: Doctor[];
  setDoctors: (doctors: Doctor[]) => void;
}

export function EditDoctorModal({ isOpen, onClose, doctor, doctors, setDoctors }: EditDoctorModalProps) {
  const [editDoctorForm, setEditDoctorForm] = useState<NewDoctorForm>({
    name: '',
    title: '',
    specializations: [],
    experience: '',
    status: 'Active',
    phone: '',
    email: '',
    bio: '',
    qualifications: [],
    languages: [],
    availability: {
      monday: { start: '09:00', end: '17:00', available: true },
      tuesday: { start: '09:00', end: '17:00', available: true },
      wednesday: { start: '09:00', end: '17:00', available: true },
      thursday: { start: '09:00', end: '17:00', available: true },
      friday: { start: '09:00', end: '17:00', available: true },
      saturday: { start: '09:00', end: '13:00', available: false },
      sunday: { start: '09:00', end: '13:00', available: false }
    },
    profileImage: '',
    licenseNumber: '',
    emergencyContact: '',
    joinDate: new Date().toISOString().split('T')[0],
    room: '',
    consultationFee: 65
  });

  const [editImagePreview, setEditImagePreview] = useState<string>('');
  const [uploadingEditImage, setUploadingEditImage] = useState(false);
  const [editCurrentSpecialization, setEditCurrentSpecialization] = useState('');
  const [editCurrentQualification, setEditCurrentQualification] = useState('');
  const [editCurrentLanguage, setEditCurrentLanguage] = useState('');

  useEffect(() => {
    if (doctor) {
      setEditDoctorForm({
        name: doctor.name || '',
        title: doctor.title || '',
        specializations: doctor.specializations || [],
        experience: doctor.experience || '',
        status: doctor.status || 'Active',
        phone: doctor.phone || '',
        email: doctor.email || '',
        bio: doctor.bio || '',
        qualifications: doctor.qualifications || [],
        languages: doctor.languages || [],
        availability: doctor.availability || {
          monday: { start: '09:00', end: '17:00', available: true },
          tuesday: { start: '09:00', end: '17:00', available: true },
          wednesday: { start: '09:00', end: '17:00', available: true },
          thursday: { start: '09:00', end: '17:00', available: true },
          friday: { start: '09:00', end: '17:00', available: true },
          saturday: { start: '09:00', end: '13:00', available: false },
          sunday: { start: '09:00', end: '13:00', available: false }
        },
        profileImage: doctor.profileImage || '',
        licenseNumber: doctor.licenseNumber || '',
        emergencyContact: doctor.emergencyContact || '',
        joinDate: doctor.joinDate || new Date().toISOString().split('T')[0],
        room: doctor.room || '',
        consultationFee: doctor.consultationFee || 65
      });
      setEditImagePreview(doctor.profileImage || '');
    }
  }, [doctor]);

  const handleSaveEditDoctor = () => {
    if (!validateDoctorForm(editDoctorForm)) return;

    const updatedDoctors = doctors.map(d => {
      if (d.id === doctor?.id) {
        return {
          ...d,
          ...editDoctorForm,
          profileImage: editDoctorForm.profileImage || d.profileImage
        };
      }
      return d;
    });

    setDoctors(updatedDoctors);
    onClose();
    
    setTimeout(() => {
      alert(`✅ ${editDoctorForm.name} has been successfully updated!`);
    }, 300);
  };

  const addEditSpecialization = () => {
    if (editCurrentSpecialization.trim() && !editDoctorForm.specializations.includes(editCurrentSpecialization.trim())) {
      setEditDoctorForm(prev => ({
        ...prev,
        specializations: [...prev.specializations, editCurrentSpecialization.trim()]
      }));
      setEditCurrentSpecialization('');
    }
  };

  const removeEditSpecialization = (index: number) => {
    setEditDoctorForm(prev => ({
      ...prev,
      specializations: prev.specializations.filter((_, i) => i !== index)
    }));
  };

  const addEditQualification = () => {
    if (editCurrentQualification.trim() && !editDoctorForm.qualifications.includes(editCurrentQualification.trim())) {
      setEditDoctorForm(prev => ({
        ...prev,
        qualifications: [...prev.qualifications, editCurrentQualification.trim()]
      }));
      setEditCurrentQualification('');
    }
  };

  const removeEditQualification = (index: number) => {
    setEditDoctorForm(prev => ({
      ...prev,
      qualifications: prev.qualifications.filter((_, i) => i !== index)
    }));
  };

  const addEditLanguage = () => {
    if (editCurrentLanguage.trim() && !editDoctorForm.languages.includes(editCurrentLanguage.trim())) {
      setEditDoctorForm(prev => ({
        ...prev,
        languages: [...prev.languages, editCurrentLanguage.trim()]
      }));
      setEditCurrentLanguage('');
    }
  };

  const removeEditLanguage = (index: number) => {
    setEditDoctorForm(prev => ({
      ...prev,
      languages: prev.languages.filter((_, i) => i !== index)
    }));
  };

  if (!doctor) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Enhanced Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 -m-6 mb-8 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
              <Edit3 className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-2xl mb-2">Edit Doctor Profile</DialogTitle>
              <DialogDescription className="text-emerald-100 text-lg">
                Update "{doctor.name}" information and settings
              </DialogDescription>
            </div>
            <div className="flex gap-2">
              <Badge className="bg-white/20 text-white border-white/30" variant="outline">
                {doctor.status}
              </Badge>
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto min-h-0 pb-4">
          <Tabs defaultValue="basic" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4 h-auto p-1">
              <TabsTrigger value="basic" className="flex flex-col gap-1 py-4">
                <User className="w-5 h-5" />
                <span className="text-sm font-medium">Basic Info</span>
              </TabsTrigger>
              <TabsTrigger value="professional" className="flex flex-col gap-1 py-4">
                <Stethoscope className="w-5 h-5" />
                <span className="text-sm font-medium">Professional</span>
              </TabsTrigger>
              <TabsTrigger value="practice" className="flex flex-col gap-1 py-4">
                <Building className="w-5 h-5" />
                <span className="text-sm font-medium">Practice</span>
              </TabsTrigger>
              <TabsTrigger value="preview" className="flex flex-col gap-1 py-4">
                <Eye className="w-5 h-5" />
                <span className="text-sm font-medium">Preview</span>
              </TabsTrigger>
            </TabsList>

            {/* Basic Information Tab */}
            <TabsContent value="basic" className="space-y-8">
              <div className="max-w-4xl mx-auto space-y-8">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Basic Information</h3>
                  <p className="text-muted-foreground">Update personal details and contact information</p>
                </div>

                {/* Profile Picture */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Profile Picture
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                      <div className="flex flex-col gap-4 items-center">
                        <div className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 relative overflow-hidden">
                          {editImagePreview ? (
                            <div className="relative w-full h-full">
                              <img
                                src={editImagePreview}
                                alt="Doctor preview"
                                className="w-full h-full object-cover rounded-lg"
                              />
                              <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                className="absolute top-2 right-2 w-6 h-6 p-0"
                                onClick={() => removeUploadedImage(
                                  setEditImagePreview,
                                  () => setEditDoctorForm(prev => ({ ...prev, profileImage: '' })),
                                  'edit-doctor-image-upload'
                                )}
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          ) : (
                            <div className="text-center p-4">
                              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                              <p className="text-xs text-gray-500">Click to upload photo</p>
                            </div>
                          )}
                          {uploadingEditImage && (
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
                              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                            </div>
                          )}
                        </div>
                        <div className="text-center">
                          <label htmlFor="edit-doctor-image-upload" className="cursor-pointer">
                            <Button type="button" variant="outline" size="sm" asChild>
                              <span>
                                <Upload className="w-4 h-4 mr-2" />
                                {editImagePreview ? 'Change Photo' : 'Upload Photo'}
                              </span>
                            </Button>
                          </label>
                          <input
                            id="edit-doctor-image-upload"
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageUpload(
                              e,
                              setEditImagePreview,
                              setUploadingEditImage,
                              (url) => setEditDoctorForm(prev => ({ ...prev, profileImage: url }))
                            )}
                            className="hidden"
                          />
                        </div>
                      </div>
                      <div className="flex-1 space-y-4">
                        <p className="text-sm text-muted-foreground">
                          Upload a professional headshot for the doctor's profile. The image will be used on the website and in appointment bookings.
                        </p>
                        <div className="text-xs text-muted-foreground space-y-1">
                          <p>• Recommended size: 400x400 pixels</p>
                          <p>• File formats: JPG, PNG, WebP</p>
                          <p>• Maximum file size: 5MB</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Personal Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="edit-doctor-name" className="text-base font-medium">Full Name *</Label>
                        <Input
                          id="edit-doctor-name"
                          value={editDoctorForm.name}
                          onChange={(e) => setEditDoctorForm(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Dr. John Smith"
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="edit-doctor-title" className="text-base font-medium">Professional Title *</Label>
                        <Input
                          id="edit-doctor-title"
                          value={editDoctorForm.title}
                          onChange={(e) => setEditDoctorForm(prev => ({ ...prev, title: e.target.value }))}
                          placeholder="General Practitioner"
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="edit-doctor-experience" className="text-base font-medium">Years of Experience</Label>
                        <Input
                          id="edit-doctor-experience"
                          value={editDoctorForm.experience}
                          onChange={(e) => setEditDoctorForm(prev => ({ ...prev, experience: e.target.value }))}
                          placeholder="10+ years"
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="edit-doctor-status" className="text-base font-medium">Status</Label>
                        <Select
                          value={editDoctorForm.status}
                          onValueChange={(value) => setEditDoctorForm(prev => ({ ...prev, status: value }))}
                        >
                          <SelectTrigger className="h-11">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Active">Active</SelectItem>
                            <SelectItem value="On Leave">On Leave</SelectItem>
                            <SelectItem value="Inactive">Inactive</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="edit-doctor-bio" className="text-base font-medium">Biography</Label>
                      <Textarea
                        id="edit-doctor-bio"
                        value={editDoctorForm.bio}
                        onChange={(e) => setEditDoctorForm(prev => ({ ...prev, bio: e.target.value }))}
                        placeholder="Brief professional biography and areas of expertise..."
                        rows={4}
                        className="resize-none"
                      />
                      <p className="text-sm text-muted-foreground">
                        Provide a brief professional summary that will be displayed on the doctor's profile.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Mail className="w-5 h-5" />
                      Contact Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="edit-doctor-email" className="text-base font-medium">Email Address *</Label>
                        <Input
                          id="edit-doctor-email"
                          type="email"
                          value={editDoctorForm.email}
                          onChange={(e) => setEditDoctorForm(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="doctor@healthcareplus.com"
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="edit-doctor-phone" className="text-base font-medium">Phone Number</Label>
                        <Input
                          id="edit-doctor-phone"
                          value={editDoctorForm.phone}
                          onChange={(e) => setEditDoctorForm(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="+44 123 456 7890"
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="edit-doctor-emergency" className="text-base font-medium">Emergency Contact</Label>
                        <Input
                          id="edit-doctor-emergency"
                          value={editDoctorForm.emergencyContact}
                          onChange={(e) => setEditDoctorForm(prev => ({ ...prev, emergencyContact: e.target.value }))}
                          placeholder="+44 123 456 7890"
                          className="h-11"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Professional Details Tab */}
            <TabsContent value="professional" className="space-y-8">
              <div className="max-w-4xl mx-auto space-y-8">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Professional Details</h3>
                  <p className="text-muted-foreground">Manage qualifications, specializations, and languages</p>
                </div>

                {/* Qualifications */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <GraduationCap className="w-5 h-5" />
                      Qualifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="edit-doctor-qualifications" className="text-base font-medium">Add Qualifications</Label>
                      <div className="flex gap-2">
                        <Input
                          id="edit-doctor-qualifications"
                          value={editCurrentQualification}
                          onChange={(e) => setEditCurrentQualification(e.target.value)}
                          placeholder="e.g., MBBS, MRCGP, FRCS..."
                          className="h-11 flex-1"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              addEditQualification();
                            }
                          }}
                        />
                        <Button type="button" onClick={addEditQualification} className="h-11">
                          Add
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Add medical degrees, certifications, and professional qualifications
                      </p>
                    </div>

                    {editDoctorForm.qualifications.length > 0 && (
                      <div className="space-y-2">
                        <Label className="text-base font-medium">Current Qualifications</Label>
                        <div className="flex flex-wrap gap-2">
                          {editDoctorForm.qualifications.map((qualification, index) => (
                            <Badge 
                              key={index} 
                              variant="secondary" 
                              className="cursor-pointer px-3 py-1 text-sm hover:bg-destructive hover:text-destructive-foreground transition-colors"
                              onClick={() => removeEditQualification(index)}
                            >
                              {qualification} <X className="w-3 h-3 ml-2" />
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Specializations */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Stethoscope className="w-5 h-5" />
                      Specializations
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="edit-doctor-specializations" className="text-base font-medium">Add Specializations</Label>
                      <div className="flex gap-2">
                        <Input
                          id="edit-doctor-specializations"
                          value={editCurrentSpecialization}
                          onChange={(e) => setEditCurrentSpecialization(e.target.value)}
                          placeholder="e.g., Family Medicine, Cardiology, Pediatrics..."
                          className="h-11 flex-1"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              addEditSpecialization();
                            }
                          }}
                        />
                        <Button type="button" onClick={addEditSpecialization} className="h-11">
                          Add
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Add medical specializations and areas of expertise
                      </p>
                    </div>

                    {editDoctorForm.specializations.length > 0 && (
                      <div className="space-y-2">
                        <Label className="text-base font-medium">Current Specializations</Label>
                        <div className="flex flex-wrap gap-2">
                          {editDoctorForm.specializations.map((specialization, index) => (
                            <Badge 
                              key={index} 
                              variant="default" 
                              className="cursor-pointer px-3 py-1 text-sm hover:bg-destructive hover:text-destructive-foreground transition-colors"
                              onClick={() => removeEditSpecialization(index)}
                            >
                              {specialization} <X className="w-3 h-3 ml-2" />
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Languages */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Languages className="w-5 h-5" />
                      Languages
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="edit-doctor-languages" className="text-base font-medium">Add Languages</Label>
                      <div className="flex gap-2">
                        <Input
                          id="edit-doctor-languages"
                          value={editCurrentLanguage}
                          onChange={(e) => setEditCurrentLanguage(e.target.value)}
                          placeholder="e.g., English, Spanish, French..."
                          className="h-11 flex-1"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              addEditLanguage();
                            }
                          }}
                        />
                        <Button type="button" onClick={addEditLanguage} className="h-11">
                          Add
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Add languages spoken by the doctor for patient communication
                      </p>
                    </div>

                    {editDoctorForm.languages.length > 0 && (
                      <div className="space-y-2">
                        <Label className="text-base font-medium">Current Languages</Label>
                        <div className="flex flex-wrap gap-2">
                          {editDoctorForm.languages.map((language, index) => (
                            <Badge 
                              key={index} 
                              variant="outline" 
                              className="cursor-pointer px-3 py-1 text-sm hover:bg-destructive hover:text-destructive-foreground transition-colors"
                              onClick={() => removeEditLanguage(index)}
                            >
                              {language} <X className="w-3 h-3 ml-2" />
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Practice Details Tab */}
            <TabsContent value="practice" className="space-y-8">
              <div className="max-w-4xl mx-auto space-y-8">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Practice Details</h3>
                  <p className="text-muted-foreground">Configure practice-specific information and settings</p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Building className="w-5 h-5" />
                      Practice Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="edit-doctor-license" className="text-base font-medium">License Number</Label>
                        <Input
                          id="edit-doctor-license"
                          value={editDoctorForm.licenseNumber}
                          onChange={(e) => setEditDoctorForm(prev => ({ ...prev, licenseNumber: e.target.value }))}
                          placeholder="GMC123456"
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="edit-doctor-room" className="text-base font-medium">Room/Office</Label>
                        <Input
                          id="edit-doctor-room"
                          value={editDoctorForm.room}
                          onChange={(e) => setEditDoctorForm(prev => ({ ...prev, room: e.target.value }))}
                          placeholder="Room 101"
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="edit-doctor-join-date" className="text-base font-medium">Join Date</Label>
                        <Input
                          id="edit-doctor-join-date"
                          type="date"
                          value={editDoctorForm.joinDate}
                          onChange={(e) => setEditDoctorForm(prev => ({ ...prev, joinDate: e.target.value }))}
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="edit-doctor-fee" className="text-base font-medium">Consultation Fee (£)</Label>
                        <Input
                          id="edit-doctor-fee"
                          type="number"
                          value={editDoctorForm.consultationFee}
                          onChange={(e) => setEditDoctorForm(prev => ({ ...prev, consultationFee: parseInt(e.target.value) || 0 }))}
                          placeholder="65"
                          className="h-11"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Preview Tab */}
            <TabsContent value="preview" className="space-y-8">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                  <h3 className="text-xl font-semibold mb-2">Doctor Profile Preview</h3>
                  <p className="text-muted-foreground">See how the updated profile will appear to patients</p>
                </div>

                <Card className="overflow-hidden">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="w-5 h-5" />
                      Profile Card Preview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Profile Card Preview */}
                    <Card className="overflow-hidden max-w-md mx-auto">
                      <div className="relative">
                        <div className="w-full h-32 bg-gradient-to-r from-emerald-500 to-teal-600"></div>
                        <div className="absolute -bottom-8 left-4">
                          <Avatar className="w-16 h-16 border-4 border-white">
                            <AvatarImage 
                              src={editImagePreview || editDoctorForm.profileImage || "https://images.unsplash.com/photo-1659353888922-7c7b1ad21650?w=400&h=400&fit=crop&crop=face"} 
                              alt={editDoctorForm.name || "Doctor"} 
                            />
                            <AvatarFallback>DR</AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                      <CardContent className="pt-12 pb-6">
                        <h3 className="text-lg font-semibold">{editDoctorForm.name || 'Doctor Name'}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{editDoctorForm.title || 'Professional Title'}</p>
                        <p className="text-xs text-muted-foreground mb-4">{editDoctorForm.experience || 'Experience'}</p>
                        
                        {editDoctorForm.qualifications.length > 0 && (
                          <div className="mb-3">
                            <p className="text-xs font-medium mb-2">Qualifications:</p>
                            <div className="flex flex-wrap gap-1">
                              {editDoctorForm.qualifications.slice(0, 3).map((qual, index) => (
                                <Badge key={index} variant="outline" className="text-xs">{qual}</Badge>
                              ))}
                              {editDoctorForm.qualifications.length > 3 && (
                                <Badge variant="secondary" className="text-xs">+{editDoctorForm.qualifications.length - 3}</Badge>
                              )}
                            </div>
                          </div>
                        )}
                        
                        {editDoctorForm.specializations.length > 0 && (
                          <div className="mb-3">
                            <p className="text-xs font-medium mb-2">Specializations:</p>
                            <div className="flex flex-wrap gap-1">
                              {editDoctorForm.specializations.slice(0, 2).map((spec, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">{spec}</Badge>
                              ))}
                              {editDoctorForm.specializations.length > 2 && (
                                <Badge variant="outline" className="text-xs">+{editDoctorForm.specializations.length - 2}</Badge>
                              )}
                            </div>
                          </div>
                        )}
                        
                        {editDoctorForm.languages.length > 0 && (
                          <div className="mb-4">
                            <p className="text-xs font-medium mb-2">Languages:</p>
                            <div className="flex flex-wrap gap-1">
                              {editDoctorForm.languages.slice(0, 3).map((lang, index) => (
                                <Badge key={index} variant="outline" className="text-xs">{lang}</Badge>
                              ))}
                              {editDoctorForm.languages.length > 3 && (
                                <Badge variant="secondary" className="text-xs">+{editDoctorForm.languages.length - 3}</Badge>
                              )}
                            </div>
                          </div>
                        )}
                        
                        <div className="flex justify-between items-center">
                          <Badge variant={editDoctorForm.status === 'Active' ? 'default' : 'secondary'}>
                            {editDoctorForm.status}
                          </Badge>
                          <p className="text-sm font-medium">£{editDoctorForm.consultationFee}</p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Summary Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">Profile Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Name:</span>
                            <span className="text-sm font-medium">{editDoctorForm.name || 'Not set'}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Title:</span>
                            <span className="text-sm font-medium">{editDoctorForm.title || 'Not set'}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Experience:</span>
                            <span className="text-sm font-medium">{editDoctorForm.experience || 'Not set'}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Status:</span>
                            <Badge variant={editDoctorForm.status === 'Active' ? 'default' : 'secondary'}>
                              {editDoctorForm.status}
                            </Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Room:</span>
                            <span className="text-sm font-medium">{editDoctorForm.room || 'Not assigned'}</span>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">Professional Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Qualifications:</span>
                            <span className="text-sm font-medium">{editDoctorForm.qualifications.length}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Specializations:</span>
                            <span className="text-sm font-medium">{editDoctorForm.specializations.length}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Languages:</span>
                            <span className="text-sm font-medium">{editDoctorForm.languages.length}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Consultation Fee:</span>
                            <span className="text-sm font-medium">£{editDoctorForm.consultationFee}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">License:</span>
                            <span className="text-sm font-medium">{editDoctorForm.licenseNumber || 'Not set'}</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <DialogFooter className="flex-shrink-0 pt-6 border-t bg-gray-50 -m-6 mt-4 p-6 gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSaveEditDoctor} className="bg-emerald-600 hover:bg-emerald-700">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}