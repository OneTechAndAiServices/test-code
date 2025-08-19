import React, { useState } from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { 
  Plus, 
  Upload, 
  X, 
  GraduationCap, 
  Stethoscope, 
  Languages,
  User,
  Mail,
  Phone,
  FileText,
  Save,
  UserPlus,
  MapPin,
  DollarSign,
  Calendar,
  IdCard,
  Eye,
  EyeOff,
  Shield,
  Key,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { NewDoctorForm, Doctor } from './types';
import { DEFAULT_DOCTOR_AVAILABILITY } from './constants';
import { handleImageUpload, removeUploadedImage, validateDoctorForm } from './helpers';

interface AddDoctorModalProps {
  doctors: Doctor[];
  setDoctors: (doctors: Doctor[]) => void;
  onClose: () => void;
}

export function AddDoctorModal({ doctors, setDoctors, onClose }: AddDoctorModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [newDoctorForm, setNewDoctorForm] = useState<NewDoctorForm>({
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
    availability: DEFAULT_DOCTOR_AVAILABILITY,
    profileImage: '',
    licenseNumber: '',
    emergencyContact: '',
    joinDate: new Date().toISOString().split('T')[0],
    room: '',
    consultationFee: 65,
    username: '',
    password: '',
    confirmPassword: ''
  });

  const [imagePreview, setImagePreview] = useState<string>('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [currentSpecialization, setCurrentSpecialization] = useState('');
  const [currentQualification, setCurrentQualification] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const resetForm = () => {
    setNewDoctorForm({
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
      availability: DEFAULT_DOCTOR_AVAILABILITY,
      profileImage: '',
      licenseNumber: '',
      emergencyContact: '',
      joinDate: new Date().toISOString().split('T')[0],
      room: '',
      consultationFee: 65,
      username: '',
      password: '',
      confirmPassword: ''
    });
    setImagePreview('');
    setCurrentSpecialization('');
    setCurrentQualification('');
    setCurrentLanguage('');
    setCurrentStep(1);
    setValidationErrors({});
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const validateUsernameUnique = (username: string): boolean => {
    return !doctors.some(doctor => doctor.username === username);
  };

  const validatePassword = (password: string): { isValid: boolean; message: string } => {
    if (password.length < 8) {
      return { isValid: false, message: 'Password must be at least 8 characters long' };
    }
    if (!/(?=.*[a-z])/.test(password)) {
      return { isValid: false, message: 'Password must contain at least one lowercase letter' };
    }
    if (!/(?=.*[A-Z])/.test(password)) {
      return { isValid: false, message: 'Password must contain at least one uppercase letter' };
    }
    if (!/(?=.*\d)/.test(password)) {
      return { isValid: false, message: 'Password must contain at least one number' };
    }
    if (!/(?=.*[@$!%*?&])/.test(password)) {
      return { isValid: false, message: 'Password must contain at least one special character (@$!%*?&)' };
    }
    return { isValid: true, message: '' };
  };

  const validateStep = (step: number): boolean => {
    const errors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!newDoctorForm.name.trim()) errors.name = 'Name is required';
        if (!newDoctorForm.title.trim()) errors.title = 'Title is required';
        if (!newDoctorForm.email.trim()) {
          errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(newDoctorForm.email)) {
          errors.email = 'Email is invalid';
        }
        
        // Username validation
        if (!newDoctorForm.username.trim()) {
          errors.username = 'Username is required';
        } else if (newDoctorForm.username.length < 3) {
          errors.username = 'Username must be at least 3 characters long';
        } else if (!/^[a-zA-Z0-9_]+$/.test(newDoctorForm.username)) {
          errors.username = 'Username can only contain letters, numbers, and underscores';
        } else if (!validateUsernameUnique(newDoctorForm.username)) {
          errors.username = 'Username is already taken';
        }

        // Password validation
        if (!newDoctorForm.password) {
          errors.password = 'Password is required';
        } else {
          const passwordValidation = validatePassword(newDoctorForm.password);
          if (!passwordValidation.isValid) {
            errors.password = passwordValidation.message;
          }
        }

        // Confirm password validation
        if (!newDoctorForm.confirmPassword) {
          errors.confirmPassword = 'Please confirm your password';
        } else if (newDoctorForm.password !== newDoctorForm.confirmPassword) {
          errors.confirmPassword = 'Passwords do not match';
        }

        break;
      case 2:
        if (!newDoctorForm.bio.trim()) errors.bio = 'Biography is required';
        break;
      case 3:
        if (newDoctorForm.qualifications.length === 0 && newDoctorForm.specializations.length === 0) {
          errors.qualifications = 'At least one qualification or specialization is required';
        }
        break;
      case 4:
        // Final step - all fields are optional
        break;
      default:
        break;
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddDoctor = () => {
    if (!validateDoctorForm(newDoctorForm)) return;

    const newDoctor: Doctor = {
      id: Math.max(...doctors.map(d => d.id), 0) + 1,
      ...newDoctorForm,
      totalAppointments: 0,
      patientRating: 0,
      profileImage: newDoctorForm.profileImage || `https://images.unsplash.com/photo-1659353888922-7c7b1ad21650?w=400&h=400&fit=crop&crop=face`
    };

    setDoctors([...doctors, newDoctor]);
    onClose();
    resetForm();
    
    setTimeout(() => {
      alert(`✅ ${newDoctor.name} has been successfully added to your practice with login credentials!`);
    }, 300);
  };

  const addSpecialization = () => {
    if (currentSpecialization.trim() && !newDoctorForm.specializations.includes(currentSpecialization.trim())) {
      setNewDoctorForm(prev => ({
        ...prev,
        specializations: [...prev.specializations, currentSpecialization.trim()]
      }));
      setCurrentSpecialization('');
    }
  };

  const removeSpecialization = (index: number) => {
    setNewDoctorForm(prev => ({
      ...prev,
      specializations: prev.specializations.filter((_, i) => i !== index)
    }));
  };

  const addQualification = () => {
    if (currentQualification.trim() && !newDoctorForm.qualifications.includes(currentQualification.trim())) {
      setNewDoctorForm(prev => ({
        ...prev,
        qualifications: [...prev.qualifications, currentQualification.trim()]
      }));
      setCurrentQualification('');
    }
  };

  const removeQualification = (index: number) => {
    setNewDoctorForm(prev => ({
      ...prev,
      qualifications: prev.qualifications.filter((_, i) => i !== index)
    }));
  };

  const addLanguage = () => {
    if (currentLanguage.trim() && !newDoctorForm.languages.includes(currentLanguage.trim())) {
      setNewDoctorForm(prev => ({
        ...prev,
        languages: [...prev.languages, currentLanguage.trim()]
      }));
      setCurrentLanguage('');
    }
  };

  const removeLanguage = (index: number) => {
    setNewDoctorForm(prev => ({
      ...prev,
      languages: prev.languages.filter((_, i) => i !== index)
    }));
  };

  const getPasswordStrength = (password: string): { strength: number; label: string; color: string } => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[@$!%*?&]/.test(password)) strength++;

    if (strength <= 2) return { strength, label: 'Weak', color: 'bg-red-500' };
    if (strength <= 3) return { strength, label: 'Fair', color: 'bg-yellow-500' };
    if (strength <= 4) return { strength, label: 'Good', color: 'bg-blue-500' };
    return { strength, label: 'Strong', color: 'bg-green-500' };
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3, 4, 5].map((step, index) => (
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
          {index < 4 && (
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
        <h3 className="text-xl font-semibold mb-2">Basic Information & Login Credentials</h3>
        <p className="text-muted-foreground">Essential doctor information and secure access credentials</p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="doctor-name" className="text-base">Full Name *</Label>
                <Input
                  id="doctor-name"
                  value={newDoctorForm.name}
                  onChange={(e) => setNewDoctorForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Dr. John Smith"
                  className={`mt-2 ${validationErrors.name ? 'border-red-500' : ''}`}
                />
                {validationErrors.name && <p className="text-red-500 text-sm mt-1">{validationErrors.name}</p>}
                <p className="text-sm text-muted-foreground mt-1">Include title (Dr., Prof., etc.)</p>
              </div>

              <div>
                <Label htmlFor="doctor-title" className="text-base">Professional Title *</Label>
                <Input
                  id="doctor-title"
                  value={newDoctorForm.title}
                  onChange={(e) => setNewDoctorForm(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="General Practitioner"
                  className={`mt-2 ${validationErrors.title ? 'border-red-500' : ''}`}
                />
                {validationErrors.title && <p className="text-red-500 text-sm mt-1">{validationErrors.title}</p>}
                <p className="text-sm text-muted-foreground mt-1">Primary specialization or role</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="doctor-email" className="text-base">Email Address *</Label>
                <Input
                  id="doctor-email"
                  type="email"
                  value={newDoctorForm.email}
                  onChange={(e) => setNewDoctorForm(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="doctor@healthcareplus.com"
                  className={`mt-2 ${validationErrors.email ? 'border-red-500' : ''}`}
                />
                {validationErrors.email && <p className="text-red-500 text-sm mt-1">{validationErrors.email}</p>}
                <p className="text-sm text-muted-foreground mt-1">Professional email address</p>
              </div>

              <div>
                <Label htmlFor="doctor-phone" className="text-base">Phone Number</Label>
                <Input
                  id="doctor-phone"
                  value={newDoctorForm.phone}
                  onChange={(e) => setNewDoctorForm(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+44 123 456 7890"
                  className="mt-2"
                />
                <p className="text-sm text-muted-foreground mt-1">Contact phone number</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="doctor-experience" className="text-base">Years of Experience</Label>
                <Input
                  id="doctor-experience"
                  value={newDoctorForm.experience}
                  onChange={(e) => setNewDoctorForm(prev => ({ ...prev, experience: e.target.value }))}
                  placeholder="10+ years"
                  className="mt-2"
                />
                <p className="text-sm text-muted-foreground mt-1">Professional experience level</p>
              </div>

              <div>
                <Label htmlFor="doctor-status" className="text-base">Employment Status</Label>
                <Select
                  value={newDoctorForm.status}
                  onValueChange={(value) => setNewDoctorForm(prev => ({ ...prev, status: value }))}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        Active
                      </div>
                    </SelectItem>
                    <SelectItem value="On Leave">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        On Leave
                      </div>
                    </SelectItem>
                    <SelectItem value="Inactive">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                        Inactive
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground mt-1">Current employment status</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Login Credentials */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-600" />
              Login Credentials
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Key className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-900 mb-1">Secure Access</h4>
                  <p className="text-sm text-blue-800">
                    These credentials will be used by the doctor to log into their panel and manage appointments.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="doctor-username" className="text-base">Username *</Label>
                <Input
                  id="doctor-username"
                  value={newDoctorForm.username}
                  onChange={(e) => setNewDoctorForm(prev => ({ ...prev, username: e.target.value }))}
                  placeholder="doctor_username"
                  className={`mt-2 ${validationErrors.username ? 'border-red-500' : ''}`}
                />
                {validationErrors.username && <p className="text-red-500 text-sm mt-1">{validationErrors.username}</p>}
                <p className="text-sm text-muted-foreground mt-1">
                  Unique identifier for login (letters, numbers, underscores only)
                </p>
              </div>

              <div>
                <Label htmlFor="doctor-password" className="text-base">Password *</Label>
                <div className="relative">
                  <Input
                    id="doctor-password"
                    type={showPassword ? "text" : "password"}
                    value={newDoctorForm.password}
                    onChange={(e) => setNewDoctorForm(prev => ({ ...prev, password: e.target.value }))}
                    placeholder="Create secure password"
                    className={`mt-2 pr-10 ${validationErrors.password ? 'border-red-500' : ''}`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-2 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </Button>
                </div>
                {validationErrors.password && <p className="text-red-500 text-sm mt-1">{validationErrors.password}</p>}
                
                {/* Password Strength Indicator */}
                {newDoctorForm.password && (
                  <div className="mt-2">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrength(newDoctorForm.password).color}`}
                          style={{ width: `${(getPasswordStrength(newDoctorForm.password).strength / 5) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium">
                        {getPasswordStrength(newDoctorForm.password).label}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="doctor-confirm-password" className="text-base">Confirm Password *</Label>
              <div className="relative">
                <Input
                  id="doctor-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={newDoctorForm.confirmPassword}
                  onChange={(e) => setNewDoctorForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  placeholder="Confirm password"
                  className={`mt-2 pr-10 md:max-w-md ${validationErrors.confirmPassword ? 'border-red-500' : ''}`}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-2 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </Button>
              </div>
              {validationErrors.confirmPassword && <p className="text-red-500 text-sm mt-1">{validationErrors.confirmPassword}</p>}
              {newDoctorForm.confirmPassword && newDoctorForm.password === newDoctorForm.confirmPassword && (
                <div className="flex items-center gap-2 mt-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600">Passwords match</span>
                </div>
              )}
            </div>

            {/* Password Requirements */}
            <Card className="bg-gray-50 border-gray-200">
              <CardContent className="p-4">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                  Password Requirements
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li className="flex items-center gap-2">
                    {newDoctorForm.password.length >= 8 ? (
                      <CheckCircle className="w-3 h-3 text-green-500" />
                    ) : (
                      <div className="w-3 h-3 border border-gray-400 rounded-full" />
                    )}
                    At least 8 characters long
                  </li>
                  <li className="flex items-center gap-2">
                    {/[a-z]/.test(newDoctorForm.password) ? (
                      <CheckCircle className="w-3 h-3 text-green-500" />
                    ) : (
                      <div className="w-3 h-3 border border-gray-400 rounded-full" />
                    )}
                    Contains lowercase letter
                  </li>
                  <li className="flex items-center gap-2">
                    {/[A-Z]/.test(newDoctorForm.password) ? (
                      <CheckCircle className="w-3 h-3 text-green-500" />
                    ) : (
                      <div className="w-3 h-3 border border-gray-400 rounded-full" />
                    )}
                    Contains uppercase letter
                  </li>
                  <li className="flex items-center gap-2">
                    {/\d/.test(newDoctorForm.password) ? (
                      <CheckCircle className="w-3 h-3 text-green-500" />
                    ) : (
                      <div className="w-3 h-3 border border-gray-400 rounded-full" />
                    )}
                    Contains number
                  </li>
                  <li className="flex items-center gap-2">
                    {/[@$!%*?&]/.test(newDoctorForm.password) ? (
                      <CheckCircle className="w-3 h-3 text-green-500" />
                    ) : (
                      <div className="w-3 h-3 border border-gray-400 rounded-full" />
                    )}
                    Contains special character (@$!%*?&)
                  </li>
                </ul>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Profile & Biography</h3>
        <p className="text-muted-foreground">Add professional photo and biography</p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Profile Picture Upload */}
          <div className="space-y-6">
            <div>
              <Label className="text-base font-medium mb-4 block">Profile Picture</Label>
              <div className="space-y-4">
                <div className="w-full aspect-square max-w-sm mx-auto border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 relative overflow-hidden">
                  {imagePreview ? (
                    <div className="relative w-full h-full">
                      <img
                        src={imagePreview}
                        alt="Doctor preview"
                        className="w-full h-full object-cover"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="absolute top-2 right-2 w-8 h-8 p-0"
                        onClick={() => removeUploadedImage(
                          setImagePreview,
                          () => setNewDoctorForm(prev => ({ ...prev, profileImage: '' })),
                          'doctor-image-upload'
                        )}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center py-16">
                      <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-sm text-gray-600 mb-2">Upload professional photo</p>
                      <p className="text-xs text-gray-500">Recommended: 400x400px</p>
                    </div>
                  )}
                  {uploadingImage && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                    </div>
                  )}
                </div>

                <div className="text-center">
                  <label htmlFor="doctor-image-upload" className="cursor-pointer">
                    <Button type="button" variant="outline" asChild>
                      <span>
                        <Upload className="w-4 h-4 mr-2" />
                        {imagePreview ? 'Change Photo' : 'Upload Photo'}
                      </span>
                    </Button>
                  </label>
                  <input
                    id="doctor-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(
                      e,
                      setImagePreview,
                      setUploadingImage,
                      (url) => setNewDoctorForm(prev => ({ ...prev, profileImage: url }))
                    )}
                    className="hidden"
                  />
                </div>

                <div className="text-xs text-muted-foreground space-y-1">
                  <p><strong>Photo Guidelines:</strong></p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>Professional headshot preferred</li>
                    <li>Clear, high-quality image</li>
                    <li>Face clearly visible</li>
                    <li>Maximum file size: 5MB</li>
                    <li>Formats: JPG, PNG, WebP</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Biography */}
          <div className="space-y-6">
            <div>
              <Label htmlFor="doctor-bio" className="text-base font-medium mb-4 block">Professional Biography *</Label>
              <Textarea
                id="doctor-bio"
                value={newDoctorForm.bio}
                onChange={(e) => setNewDoctorForm(prev => ({ ...prev, bio: e.target.value }))}
                placeholder="Write a compelling professional biography that highlights the doctor's expertise, approach to patient care, and what makes them unique..."
                rows={12}
                className={`resize-none ${validationErrors.bio ? 'border-red-500' : ''}`}
              />
              {validationErrors.bio && <p className="text-red-500 text-sm mt-1">{validationErrors.bio}</p>}
              <div className="flex justify-between items-center mt-2">
                <p className="text-xs text-muted-foreground">
                  This will be displayed on the doctor's profile page
                </p>
                <span className="text-xs text-muted-foreground">
                  {newDoctorForm.bio.length}/500
                </span>
              </div>
            </div>

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900 mb-1">Biography Tips</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Highlight medical expertise and specializations</li>
                      <li>• Mention approach to patient care</li>
                      <li>• Include notable achievements or experience</li>
                      <li>• Keep it professional yet approachable</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Qualifications & Expertise</h3>
        <p className="text-muted-foreground">Add medical qualifications and specializations</p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Qualifications */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                  Medical Qualifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="doctor-qualifications" className="text-sm">Add Qualification</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      id="doctor-qualifications"
                      value={currentQualification}
                      onChange={(e) => setCurrentQualification(e.target.value)}
                      placeholder="e.g., MBBS, MRCGP, FRCS..."
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addQualification();
                        }
                      }}
                    />
                    <Button 
                      type="button" 
                      onClick={addQualification} 
                      variant="outline"
                      disabled={!currentQualification.trim()}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add
                    </Button>
                  </div>
                </div>

                <div className="min-h-[120px] p-4 border rounded-lg bg-gray-50">
                  {newDoctorForm.qualifications.length > 0 ? (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground mb-2">
                        Qualifications ({newDoctorForm.qualifications.length}):
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {newDoctorForm.qualifications.map((qualification, index) => (
                          <Badge 
                            key={index} 
                            variant="secondary" 
                            className="cursor-pointer hover:bg-red-100 hover:text-red-800 transition-colors" 
                            onClick={() => removeQualification(index)}
                          >
                            {qualification} <X className="w-3 h-3 ml-1" />
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-muted-foreground py-8">
                      <GraduationCap className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No qualifications added yet</p>
                      <p className="text-xs">Add medical degrees and certifications</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Specializations */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-green-600" />
                  Medical Specializations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="doctor-specializations" className="text-sm">Add Specialization</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      id="doctor-specializations"
                      value={currentSpecialization}
                      onChange={(e) => setCurrentSpecialization(e.target.value)}
                      placeholder="e.g., Family Medicine, Cardiology..."
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addSpecialization();
                        }
                      }}
                    />
                    <Button 
                      type="button" 
                      onClick={addSpecialization} 
                      variant="outline"
                      disabled={!currentSpecialization.trim()}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add
                    </Button>
                  </div>
                </div>

                <div className="min-h-[120px] p-4 border rounded-lg bg-gray-50">
                  {newDoctorForm.specializations.length > 0 ? (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground mb-2">
                        Specializations ({newDoctorForm.specializations.length}):
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {newDoctorForm.specializations.map((specialization, index) => (
                          <Badge 
                            key={index} 
                            variant="secondary" 
                            className="cursor-pointer hover:bg-red-100 hover:text-red-800 transition-colors" 
                            onClick={() => removeSpecialization(index)}
                          >
                            {specialization} <X className="w-3 h-3 ml-1" />
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-muted-foreground py-8">
                      <Stethoscope className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No specializations added yet</p>
                      <p className="text-xs">Add areas of medical expertise</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {validationErrors.qualifications && (
          <div className="text-center">
            <p className="text-red-500 text-sm">{validationErrors.qualifications}</p>
          </div>
        )}

        {/* Languages Section */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Languages className="w-5 h-5 text-purple-600" />
                Languages Spoken
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="doctor-languages" className="text-sm">Add Language</Label>
                    <div className="flex gap-2 mt-2">
                      <Input
                        id="doctor-languages"
                        value={currentLanguage}
                        onChange={(e) => setCurrentLanguage(e.target.value)}
                        placeholder="e.g., English, Spanish, French..."
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            addLanguage();
                          }
                        }}
                      />
                      <Button 
                        type="button" 
                        onClick={addLanguage} 
                        variant="outline"
                        disabled={!currentLanguage.trim()}
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Add
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="min-h-[100px] p-4 border rounded-lg bg-gray-50">
                  {newDoctorForm.languages.length > 0 ? (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground mb-2">
                        Languages ({newDoctorForm.languages.length}):
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {newDoctorForm.languages.map((language, index) => (
                          <Badge 
                            key={index} 
                            variant="secondary" 
                            className="cursor-pointer hover:bg-red-100 hover:text-red-800 transition-colors" 
                            onClick={() => removeLanguage(index)}
                          >
                            {language} <X className="w-3 h-3 ml-1" />
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-muted-foreground py-6">
                      <Languages className="w-6 h-6 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No languages added yet</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Professional Details</h3>
        <p className="text-muted-foreground">Additional practice information and settings</p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="license-number" className="text-base">Medical License Number</Label>
            <Input
              id="license-number"
              value={newDoctorForm.licenseNumber}
              onChange={(e) => setNewDoctorForm(prev => ({ ...prev, licenseNumber: e.target.value }))}
              placeholder="GMC123456"
              className="mt-2"
            />
            <p className="text-sm text-muted-foreground mt-1">Professional registration number</p>
          </div>

          <div>
            <Label htmlFor="room-number" className="text-base">Room/Office Number</Label>
            <Input
              id="room-number"
              value={newDoctorForm.room}
              onChange={(e) => setNewDoctorForm(prev => ({ ...prev, room: e.target.value }))}
              placeholder="Room 101"
              className="mt-2"
            />
            <p className="text-sm text-muted-foreground mt-1">Physical location in practice</p>
          </div>

          <div>
            <Label htmlFor="consultation-fee" className="text-base">Consultation Fee (£)</Label>
            <Input
              id="consultation-fee"
              type="number"
              value={newDoctorForm.consultationFee}
              onChange={(e) => setNewDoctorForm(prev => ({ ...prev, consultationFee: parseInt(e.target.value) || 0 }))}
              placeholder="65"
              className="mt-2"
            />
            <p className="text-sm text-muted-foreground mt-1">Standard consultation fee</p>
          </div>

          <div>
            <Label htmlFor="emergency-contact" className="text-base">Emergency Contact</Label>
            <Input
              id="emergency-contact"
              value={newDoctorForm.emergencyContact}
              onChange={(e) => setNewDoctorForm(prev => ({ ...prev, emergencyContact: e.target.value }))}
              placeholder="+44 123 456 7890"
              className="mt-2"
            />
            <p className="text-sm text-muted-foreground mt-1">Emergency contact number</p>
          </div>

          <div>
            <Label htmlFor="join-date" className="text-base">Join Date</Label>
            <Input
              id="join-date"
              type="date"
              value={newDoctorForm.joinDate}
              onChange={(e) => setNewDoctorForm(prev => ({ ...prev, joinDate: e.target.value }))}
              className="mt-2"
            />
            <p className="text-sm text-muted-foreground mt-1">Date joined the practice</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Review & Confirm</h3>
        <p className="text-muted-foreground">Review all information before adding the doctor</p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Summary Cards */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="font-medium">Name:</span>
                <span>{newDoctorForm.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Title:</span>
                <span>{newDoctorForm.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Email:</span>
                <span className="text-sm">{newDoctorForm.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Phone:</span>
                <span>{newDoctorForm.phone || 'Not provided'}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Experience:</span>
                <span>{newDoctorForm.experience || 'Not specified'}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Status:</span>
                <Badge variant={newDoctorForm.status === 'Active' ? 'default' : 'secondary'}>
                  {newDoctorForm.status}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" />
                Login Credentials
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="font-medium">Username:</span>
                <span className="font-mono bg-gray-100 px-2 py-1 rounded">{newDoctorForm.username}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Password:</span>
                <span className="text-sm text-gray-600">••••••••••••</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Strength:</span>
                <Badge variant="secondary" className={`${getPasswordStrength(newDoctorForm.password).color.replace('bg-', 'text-')}`}>
                  {getPasswordStrength(newDoctorForm.password).label}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-purple-600" />
                Qualifications & Skills
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <span className="font-medium">Qualifications:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {newDoctorForm.qualifications.length > 0 ? (
                    newDoctorForm.qualifications.map((qual, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {qual}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-sm text-gray-500">None added</span>
                  )}
                </div>
              </div>
              <div>
                <span className="font-medium">Specializations:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {newDoctorForm.specializations.length > 0 ? (
                    newDoctorForm.specializations.map((spec, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {spec}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-sm text-gray-500">None added</span>
                  )}
                </div>
              </div>
              <div>
                <span className="font-medium">Languages:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {newDoctorForm.languages.length > 0 ? (
                    newDoctorForm.languages.map((lang, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {lang}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-sm text-gray-500">None added</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <IdCard className="w-5 h-5 text-orange-600" />
                Professional Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="font-medium">License #:</span>
                <span>{newDoctorForm.licenseNumber || 'Not provided'}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Room:</span>
                <span>{newDoctorForm.room || 'Not assigned'}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Consultation Fee:</span>
                <span>£{newDoctorForm.consultationFee}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Join Date:</span>
                <span>{new Date(newDoctorForm.joinDate).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Emergency Contact:</span>
                <span className="text-sm">{newDoctorForm.emergencyContact || 'Not provided'}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {newDoctorForm.bio && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Biography
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700">{newDoctorForm.bio}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );

  return (
    <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="text-2xl font-semibold flex items-center gap-2">
          <UserPlus className="w-6 h-6 text-blue-600" />
          Add New Doctor
        </DialogTitle>
        <DialogDescription>
          Create a comprehensive doctor profile with secure login credentials for your healthcare practice.
        </DialogDescription>
      </DialogHeader>

      {renderStepIndicator()}

      <div className="mt-8">
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
        {currentStep === 4 && renderStep4()}
        {currentStep === 5 && renderStep5()}
      </div>

      <DialogFooter className="flex justify-between mt-8 pt-6 border-t">
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={onClose}
          >
            Cancel
          </Button>
          {currentStep > 1 && (
            <Button 
              variant="outline" 
              onClick={() => setCurrentStep(currentStep - 1)}
            >
              Previous
            </Button>
          )}
        </div>

        <div className="flex gap-2">
          {currentStep < 5 ? (
            <Button 
              onClick={() => {
                if (validateStep(currentStep)) {
                  setCurrentStep(currentStep + 1);
                }
              }}
              disabled={currentStep === 1 && Object.keys(validationErrors).length > 0}
            >
              Next
            </Button>
          ) : (
            <Button 
              onClick={handleAddDoctor}
              className="bg-green-600 hover:bg-green-700"
            >
              <Save className="w-4 h-4 mr-2" />
              Add Doctor
            </Button>
          )}
        </div>
      </DialogFooter>
    </DialogContent>
  );
}