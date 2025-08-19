import React, { useState, useEffect } from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Plus, X, Stethoscope, Heart, Baby, Syringe, Activity, Eye, Clock, DollarSign, Upload, ImageIcon, Save } from 'lucide-react';
import { Service } from './types';
import { handleImageUpload, removeUploadedImage } from './helpers';

interface EditServiceModalProps {
  service: Service;
  services: Service[];
  setServices: (services: Service[]) => void;
  onClose: () => void;
}

interface EditServiceForm {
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

export function EditServiceModal({ service, services, setServices, onClose }: EditServiceModalProps) {
  const [editServiceForm, setEditServiceForm] = useState<EditServiceForm>({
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

  // Initialize form with service data
  useEffect(() => {
    if (service) {
      setEditServiceForm({
        name: service.name,
        description: service.description,
        category: service.category,
        duration: service.duration,
        price: service.price,
        status: service.status,
        icon: service.icon,
        features: [...service.features],
        image: service.image || ''
      });
      setImagePreview(service.image || '');
    }
  }, [service]);

  const validateForm = () => {
    if (!editServiceForm.name.trim()) {
      alert('Please enter service name');
      return false;
    }
    if (!editServiceForm.description.trim()) {
      alert('Please enter service description');
      return false;
    }
    if (!editServiceForm.category) {
      alert('Please select a category');
      return false;
    }
    if (!editServiceForm.duration.trim()) {
      alert('Please enter service duration');
      return false;
    }
    if (!editServiceForm.price.trim()) {
      alert('Please enter service price');
      return false;
    }
    return true;
  };

  const handleUpdateService = () => {
    if (!validateForm()) return;

    const updatedService: Service = {
      ...service,
      name: editServiceForm.name,
      description: editServiceForm.description,
      category: editServiceForm.category,
      duration: editServiceForm.duration,
      price: editServiceForm.price,
      status: editServiceForm.status,
      icon: editServiceForm.icon,
      features: editServiceForm.features,
      image: editServiceForm.image || service.image
    };

    const updatedServices = services.map(s => s.id === service.id ? updatedService : s);
    setServices(updatedServices);
    onClose();
    
    setTimeout(() => {
      alert(`✅ ${updatedService.name} has been successfully updated!`);
    }, 300);
  };

  const addFeature = () => {
    if (currentFeature.trim() && !editServiceForm.features.includes(currentFeature.trim())) {
      setEditServiceForm(prev => ({
        ...prev,
        features: [...prev.features, currentFeature.trim()]
      }));
      setCurrentFeature('');
    }
  };

  const removeFeature = (index: number) => {
    setEditServiceForm(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const getIconComponent = (iconName: string) => {
    const iconData = SERVICE_ICONS.find(icon => icon.name === iconName);
    return iconData ? iconData.component : Stethoscope;
  };

  const IconComponent = getIconComponent(editServiceForm.icon);

  return (
    <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Edit Service</DialogTitle>
        <DialogDescription>
          Update the service information below
        </DialogDescription>
      </DialogHeader>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Service Image Upload */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium border-b pb-2 flex items-center">
              <ImageIcon className="w-4 h-4 mr-2" />
              Service Image
            </h3>
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex flex-col gap-4">
                <div className="w-48 h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 relative overflow-hidden">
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
                        className="absolute top-2 right-2 w-6 h-6 p-0"
                        onClick={() => removeUploadedImage(
                          setImagePreview,
                          () => setEditServiceForm(prev => ({ ...prev, image: '' })),
                          'edit-service-image-upload'
                        )}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                      <p className="text-xs text-gray-500">Upload service image</p>
                    </div>
                  )}
                  {uploadingImage && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    </div>
                  )}
                </div>
                <div className="text-center">
                  <label htmlFor="edit-service-image-upload" className="cursor-pointer">
                    <Button type="button" variant="outline" size="sm" asChild>
                      <span>
                        <Upload className="w-4 h-4 mr-2" />
                        {imagePreview ? 'Change Image' : 'Upload Image'}
                      </span>
                    </Button>
                  </label>
                  <input
                    id="edit-service-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(
                      e,
                      setImagePreview,
                      setUploadingImage,
                      (url) => setEditServiceForm(prev => ({ ...prev, image: url })),
                      10 * 1024 * 1024 // 10MB limit for service images
                    )}
                    className="hidden"
                  />
                </div>
              </div>
              <div className="flex-1 text-sm text-muted-foreground space-y-2">
                <p><strong>Image Guidelines:</strong></p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>High-quality, professional image</li>
                  <li>Related to the medical service</li>
                  <li>Recommended aspect ratio: 3:2 or 16:9</li>
                  <li>Maximum file size: 10MB</li>
                  <li>Supported formats: JPG, PNG, WebP</li>
                  <li>Minimum resolution: 600x400 pixels</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium border-b pb-2">Basic Information</h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <Label htmlFor="edit-service-name">Service Name *</Label>
                <Input
                  id="edit-service-name"
                  value={editServiceForm.name}
                  onChange={(e) => setEditServiceForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., General Consultation"
                />
              </div>
              <div>
                <Label htmlFor="edit-service-description">Description *</Label>
                <Textarea
                  id="edit-service-description"
                  value={editServiceForm.description}
                  onChange={(e) => setEditServiceForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Brief description of the service..."
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Service Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium border-b pb-2">Service Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-service-category">Category *</Label>
                <Select
                  value={editServiceForm.category}
                  onValueChange={(value) => setEditServiceForm(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICE_CATEGORIES.map((category) => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-service-icon">Icon</Label>
                <Select
                  value={editServiceForm.icon}
                  onValueChange={(value) => setEditServiceForm(prev => ({ ...prev, icon: value }))}
                >
                  <SelectTrigger>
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
              </div>
              <div>
                <Label htmlFor="edit-service-duration">Duration *</Label>
                <Input
                  id="edit-service-duration"
                  value={editServiceForm.duration}
                  onChange={(e) => setEditServiceForm(prev => ({ ...prev, duration: e.target.value }))}
                  placeholder="e.g., 30 minutes"
                />
              </div>
              <div>
                <Label htmlFor="edit-service-price">Price *</Label>
                <Input
                  id="edit-service-price"
                  value={editServiceForm.price}
                  onChange={(e) => setEditServiceForm(prev => ({ ...prev, price: e.target.value }))}
                  placeholder="e.g., £65"
                />
              </div>
              <div>
                <Label htmlFor="edit-service-status">Status</Label>
                <Select
                  value={editServiceForm.status}
                  onValueChange={(value) => setEditServiceForm(prev => ({ ...prev, status: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                    <SelectItem value="Coming Soon">Coming Soon</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Service Features */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium border-b pb-2">Service Features</h3>
            <div>
              <Label htmlFor="edit-service-features">Add Features</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  id="edit-service-features"
                  value={currentFeature}
                  onChange={(e) => setCurrentFeature(e.target.value)}
                  placeholder="e.g., Comprehensive health assessment"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addFeature();
                    }
                  }}
                />
                <Button type="button" onClick={addFeature} variant="outline">
                  Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {editServiceForm.features.map((feature, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="cursor-pointer" 
                    onClick={() => removeFeature(index)}
                  >
                    {feature} <X className="w-3 h-3 ml-1" />
                  </Badge>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Add key features and benefits of this service. Click on a tag to remove it.
              </p>
            </div>
          </div>
        </div>

        {/* Preview Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium border-b pb-2">Live Preview</h3>
          <Card>
            {/* Service Image */}
            <div className="aspect-video bg-gray-100 relative">
              {imagePreview || editServiceForm.image ? (
                <img
                  src={imagePreview || editServiceForm.image}
                  alt="Service preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <ImageIcon className="w-8 h-8" />
                </div>
              )}
            </div>
            
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{editServiceForm.name || 'Service Name'}</CardTitle>
                    <p className="text-sm text-muted-foreground">{editServiceForm.category || 'Category'}</p>
                  </div>
                </div>
                <Badge variant={editServiceForm.status === 'Active' ? 'default' : 'secondary'}>
                  {editServiceForm.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {editServiceForm.description || 'Service description will appear here...'}
              </p>
              
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Duration: {editServiceForm.duration || 'Not set'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  <span className="font-semibold text-lg">{editServiceForm.price || 'Price not set'}</span>
                </div>
              </div>
              
              {editServiceForm.features.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm font-medium mb-2">Features:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {editServiceForm.features.slice(0, 4).map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-1 h-1 bg-blue-500 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                    {editServiceForm.features.length > 4 && (
                      <li className="text-xs text-muted-foreground">
                        +{editServiceForm.features.length - 4} more features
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

          {/* Form Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Current Changes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span>{editServiceForm.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Category:</span>
                <span>{editServiceForm.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Duration:</span>
                <span>{editServiceForm.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Price:</span>
                <span>{editServiceForm.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Features:</span>
                <span>{editServiceForm.features.length} features</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status:</span>
                <span>{editServiceForm.status}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleUpdateService}>
          <Save className="w-4 h-4 mr-2" />
          Update Service
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}