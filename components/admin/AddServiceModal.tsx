import React, { useState } from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { 
  Plus, 
  X, 
  Stethoscope, 
  Heart, 
  Baby, 
  Syringe, 
  Activity, 
  Eye, 
  Clock, 
  DollarSign, 
  Upload, 
  ImageIcon,
  Save,
  FileText,
  Settings,
  Star
} from 'lucide-react';
import { Service } from './types';
import { handleImageUpload, removeUploadedImage } from './helpers';

interface AddServiceModalProps {
  services: Service[];
  setServices: (services: Service[]) => void;
  onClose: () => void;
}

interface NewServiceForm {
  name: string;
  description: string;
  category: string;
  duration: string;
  price: string;
  status: string;
  icon: string;
  features: string[];
  image: string;
}

const SERVICE_CATEGORIES = [
  'Primary Care',
  'Preventive Care',
  'Immunization',
  'Pediatrics',
  'Women\'s Health',
  'Men\'s Health',
  'Mental Health',
  'Dermatology',
  'Minor Surgery',
  'Health Screenings',
  'Chronic Disease Management',
  'Emergency Care'
];

const SERVICE_ICONS = [
  { name: 'Stethoscope', component: Stethoscope },
  { name: 'Heart', component: Heart },
  { name: 'Baby', component: Baby },
  { name: 'Syringe', component: Syringe },
  { name: 'Activity', component: Activity },
  { name: 'Eye', component: Eye }
];

export function AddServiceModal({ services, setServices, onClose }: AddServiceModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [newServiceForm, setNewServiceForm] = useState<NewServiceForm>({
    name: '',
    description: '',
    category: '',
    duration: '',
    price: '',
    status: 'Active',
    icon: 'Stethoscope',
    features: [],
    image: ''
  });

  const [currentFeature, setCurrentFeature] = useState('');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [uploadingImage, setUploadingImage] = useState(false);

  const resetForm = () => {
    setNewServiceForm({
      name: '',
      description: '',
      category: '',
      duration: '',
      price: '',
      status: 'Active',
      icon: 'Stethoscope',
      features: [],
      image: ''
    });
    setCurrentFeature('');
    setImagePreview('');
    setCurrentStep(1);
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return newServiceForm.name.trim() !== '' && 
               newServiceForm.description.trim() !== '' && 
               newServiceForm.category !== '';
      case 2:
        return newServiceForm.duration.trim() !== '' && 
               newServiceForm.price.trim() !== '';
      case 3:
        return true; // Features and image are optional
      default:
        return true;
    }
  };

  const handleAddService = () => {
    if (!validateStep(1) || !validateStep(2)) return;

    const newService: Service = {
      id: Math.max(...services.map(s => s.id), 0) + 1,
      name: newServiceForm.name,
      description: newServiceForm.description,
      category: newServiceForm.category,
      duration: newServiceForm.duration,
      price: parseFloat(newServiceForm.price.replace(/[£$]/g, '')),
      isActive: newServiceForm.status === 'Active',
      image: newServiceForm.image || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop',
      features: newServiceForm.features,
      availability: 'Available', // Default value
      followUpRequired: false, // Default value
      requiredPreparation: undefined // Optional field
    };

    setServices([...services, newService]);
    onClose();
    resetForm();
    
    setTimeout(() => {
      alert(`✅ ${newService.name} has been successfully added to your services!`);
    }, 300);
  };

  const addFeature = () => {
    if (currentFeature.trim() && !newServiceForm.features.includes(currentFeature.trim())) {
      setNewServiceForm(prev => ({
        ...prev,
        features: [...prev.features, currentFeature.trim()]
      }));
      setCurrentFeature('');
    }
  };

  const removeFeature = (index: number) => {
    setNewServiceForm(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const getIconComponent = (iconName: string) => {
    const iconData = SERVICE_ICONS.find(icon => icon.name === iconName);
    return iconData ? iconData.component : Stethoscope;
  };

  const IconComponent = getIconComponent(newServiceForm.icon);

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Primary Care': 'bg-blue-100 text-blue-800',
      'Preventive Care': 'bg-green-100 text-green-800',
      'Immunization': 'bg-yellow-100 text-yellow-800',
      'Pediatrics': 'bg-pink-100 text-pink-800',
      'Women\'s Health': 'bg-purple-100 text-purple-800',
      'Men\'s Health': 'bg-indigo-100 text-indigo-800',
      'Mental Health': 'bg-teal-100 text-teal-800',
      'Dermatology': 'bg-orange-100 text-orange-800',
      'Minor Surgery': 'bg-red-100 text-red-800',
      'Health Screenings': 'bg-cyan-100 text-cyan-800',
      'Chronic Disease Management': 'bg-amber-100 text-amber-800',
      'Emergency Care': 'bg-rose-100 text-rose-800'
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
        <h3 className="text-xl font-semibold mb-2">Basic Information</h3>
        <p className="text-muted-foreground">Start with the essential details about your service</p>
      </div>

      <div className="max-w-2xl mx-auto space-y-8">
        <div className="space-y-6">
          <div>
            <Label htmlFor="service-name" className="text-base">Service Name *</Label>
            <Input
              id="service-name"
              value={newServiceForm.name}
              onChange={(e) => setNewServiceForm(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., General Consultation"
              className="mt-2"
            />
            <p className="text-sm text-muted-foreground mt-1">Choose a clear, descriptive name for your service</p>
          </div>

          <div>
            <Label htmlFor="service-category" className="text-base">Category *</Label>
            <Select
              value={newServiceForm.category}
              onValueChange={(value) => setNewServiceForm(prev => ({ ...prev, category: value }))}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {SERVICE_CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${getCategoryColor(category).split(' ')[0]}`}></div>
                      {category}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground mt-1">Select the most appropriate category for this service</p>
          </div>

          <div>
            <Label htmlFor="service-description" className="text-base">Description *</Label>
            <Textarea
              id="service-description"
              value={newServiceForm.description}
              onChange={(e) => setNewServiceForm(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe what this service includes, who it's for, and its benefits..."
              rows={4}
              className="mt-2"
            />
            <p className="text-sm text-muted-foreground mt-1">Provide a comprehensive description that helps patients understand the service</p>
          </div>

          <div>
            <Label htmlFor="service-icon" className="text-base">Service Icon</Label>
            <Select
              value={newServiceForm.icon}
              onValueChange={(value) => setNewServiceForm(prev => ({ ...prev, icon: value }))}
            >
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SERVICE_ICONS.map((icon) => {
                  const IconComp = icon.component;
                  return (
                    <SelectItem key={icon.name} value={icon.name}>
                      <div className="flex items-center gap-2">
                        <IconComp className="w-4 h-4" />
                        {icon.name}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground mt-1">Choose an icon that represents this service</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Pricing & Duration</h3>
        <p className="text-muted-foreground">Set the cost and time requirements for this service</p>
      </div>

      <div className="max-w-xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="service-duration" className="text-base">Duration *</Label>
            <Input
              id="service-duration"
              value={newServiceForm.duration}
              onChange={(e) => setNewServiceForm(prev => ({ ...prev, duration: e.target.value }))}
              placeholder="e.g., 30 minutes"
              className="mt-2"
            />
            <p className="text-sm text-muted-foreground mt-1">Typical appointment length</p>
          </div>

          <div>
            <Label htmlFor="service-price" className="text-base">Price *</Label>
            <Input
              id="service-price"
              value={newServiceForm.price}
              onChange={(e) => setNewServiceForm(prev => ({ ...prev, price: e.target.value }))}
              placeholder="e.g., £65"
              className="mt-2"
            />
            <p className="text-sm text-muted-foreground mt-1">Cost for this service</p>
          </div>
        </div>

        <div>
          <Label htmlFor="service-status" className="text-base">Service Status</Label>
          <Select
            value={newServiceForm.status}
            onValueChange={(value) => setNewServiceForm(prev => ({ ...prev, status: value }))}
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
              <SelectItem value="Inactive">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  Inactive
                </div>
              </SelectItem>
              <SelectItem value="Coming Soon">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  Coming Soon
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
          <p className="text-sm text-muted-foreground mt-1">Current availability status of this service</p>
        </div>

        {/* Pricing Preview */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="text-center">
              <h4 className="font-semibold mb-2">Pricing Preview</h4>
              <div className="flex items-center justify-center gap-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span className="text-sm">{newServiceForm.duration || 'Duration not set'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-blue-600" />
                  <span className="font-semibold">{newServiceForm.price || 'Price not set'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Service Features & Image</h3>
        <p className="text-muted-foreground">Add features and upload an image to showcase your service</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Service Features */}
        <div className="space-y-6">
          <div>
            <Label className="text-base font-medium mb-4 block">Service Features</Label>
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input
                  value={currentFeature}
                  onChange={(e) => setCurrentFeature(e.target.value)}
                  placeholder="e.g., Comprehensive health assessment"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addFeature();
                    }
                  }}
                  className="flex-1"
                />
                <Button 
                  type="button" 
                  onClick={addFeature} 
                  variant="outline"
                  disabled={!currentFeature.trim()}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </div>

              <div className="min-h-[120px] p-4 border rounded-lg bg-gray-50">
                {newServiceForm.features.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      Features ({newServiceForm.features.length}):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {newServiceForm.features.map((feature, index) => (
                        <Badge 
                          key={index} 
                          variant="secondary" 
                          className="cursor-pointer hover:bg-red-100 hover:text-red-800 transition-colors" 
                          onClick={() => removeFeature(index)}
                        >
                          {feature} <X className="w-3 h-3 ml-1" />
                        </Badge>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-muted-foreground py-8">
                    <Star className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No features added yet</p>
                    <p className="text-xs">Add key features to highlight what makes this service special</p>
                  </div>
                )}
              </div>

              <p className="text-xs text-muted-foreground">
                💡 Add key features and benefits of this service. Click on a tag to remove it.
              </p>
            </div>
          </div>
        </div>

        {/* Service Image Upload */}
        <div className="space-y-6">
          <div>
            <Label className="text-base font-medium mb-4 block">Service Image</Label>
            <div className="space-y-4">
              <div className="w-full aspect-video border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 relative overflow-hidden">
                {imagePreview ? (
                  <div className="relative w-full h-full">
                    <img
                      src={imagePreview}
                      alt="Service preview"
                      className="w-full h-full object-cover"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute top-2 right-2 w-8 h-8 p-0"
                      onClick={() => removeUploadedImage(
                        setImagePreview,
                        () => setNewServiceForm(prev => ({ ...prev, image: '' })),
                        'service-image-upload'
                      )}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-sm text-gray-600 mb-2">Upload service image</p>
                    <p className="text-xs text-gray-500">Professional image recommended</p>
                  </div>
                )}
                {uploadingImage && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                  </div>
                )}
              </div>

              <div className="text-center">
                <label htmlFor="service-image-upload" className="cursor-pointer">
                  <Button type="button" variant="outline" asChild>
                    <span>
                      <Upload className="w-4 h-4 mr-2" />
                      {imagePreview ? 'Change Image' : 'Upload Image'}
                    </span>
                  </Button>
                </label>
                <input
                  id="service-image-upload"
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(
                    e,
                    setImagePreview,
                    setUploadingImage,
                    (url) => setNewServiceForm(prev => ({ ...prev, image: url })),
                    10 * 1024 * 1024 // 10MB limit for service images
                  )}
                  className="hidden"
                />
              </div>

              <div className="text-xs text-muted-foreground space-y-1">
                <p><strong>Image Guidelines:</strong></p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>High-quality, professional image</li>
                  <li>Related to the medical service</li>
                  <li>Recommended: 16:9 aspect ratio</li>
                  <li>Max file size: 10MB</li>
                  <li>Formats: JPG, PNG, WebP</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Review & Confirm</h3>
        <p className="text-muted-foreground">Review all details before adding the service</p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Service Preview Card */}
          <Card className="h-fit">
            <div className="aspect-video bg-gray-100 relative">
              {imagePreview || newServiceForm.image ? (
                <img
                  src={imagePreview || newServiceForm.image}
                  alt="Service preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <ImageIcon className="w-12 h-12" />
                </div>
              )}
            </div>
            
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle>{newServiceForm.name || 'Service Name'}</CardTitle>
                    <p className="text-sm text-muted-foreground">{newServiceForm.category || 'Category'}</p>
                  </div>
                </div>
                <Badge 
                  variant={newServiceForm.status === 'Active' ? 'default' : 'secondary'}
                  className={newServiceForm.status === 'Active' ? 'bg-green-100 text-green-800' : ''}
                >
                  {newServiceForm.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {newServiceForm.description || 'Service description will appear here...'}
              </p>
              
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{newServiceForm.duration || 'Duration not set'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  <span className="font-semibold text-lg">{newServiceForm.price || 'Price not set'}</span>
                </div>
              </div>
              
              {newServiceForm.features.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm font-medium mb-2">Features:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {newServiceForm.features.slice(0, 4).map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-1 h-1 bg-blue-500 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                    {newServiceForm.features.length > 4 && (
                      <li className="text-xs text-muted-foreground">
                        +{newServiceForm.features.length - 4} more features
                      </li>
                    )}
                  </ul>
                </div>
              )}
              
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1">
                  Book Appointment
                </Button>
                <Button size="sm" variant="outline">
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Service Details Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Service Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label className="text-muted-foreground">Name</Label>
                    <p className="font-medium">{newServiceForm.name || 'Not set'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Category</Label>
                    <p className="font-medium">{newServiceForm.category || 'Not set'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Duration</Label>
                    <p className="font-medium">{newServiceForm.duration || 'Not set'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Price</Label>
                    <p className="font-medium">{newServiceForm.price || 'Not set'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Status</Label>
                    <p className="font-medium">{newServiceForm.status}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Icon</Label>
                    <p className="font-medium">{newServiceForm.icon}</p>
                  </div>
                </div>

                <Separator />

                <div>
                  <Label className="text-muted-foreground">Description</Label>
                  <p className="text-sm mt-1">{newServiceForm.description || 'No description provided'}</p>
                </div>

                <Separator />

                <div>
                  <Label className="text-muted-foreground">Features ({newServiceForm.features.length})</Label>
                  {newServiceForm.features.length > 0 ? (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {newServiceForm.features.map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground mt-1">No features added</p>
                  )}
                </div>

                <Separator />

                <div>
                  <Label className="text-muted-foreground">Image</Label>
                  <p className="text-sm mt-1">
                    {imagePreview ? 'Custom image uploaded' : 'Using default image'}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-green-800">
                  <Settings className="w-5 h-5" />
                  <span className="font-medium">Ready to Add Service</span>
                </div>
                <p className="text-sm text-green-700 mt-1">
                  All required information has been provided. The service will be immediately available for booking.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
      <DialogHeader className="pb-6">
        <DialogTitle className="flex items-center gap-2 text-xl">
          <Plus className="w-6 h-6" />
          Add New Service
        </DialogTitle>
        <DialogDescription className="text-base">
          Create a new service for your practice with detailed information and pricing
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
              <Button onClick={handleAddService}>
                <Save className="w-4 h-4 mr-2" />
                Add Service
              </Button>
            )}
          </div>
        </div>
      </DialogFooter>
    </DialogContent>
  );
}