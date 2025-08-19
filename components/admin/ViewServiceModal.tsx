import React from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Stethoscope, Heart, Baby, Syringe, Activity, Eye, Clock, DollarSign, ImageIcon, Calendar, Tag, Users, TrendingUp } from 'lucide-react';
import { Service } from './types';

interface ViewServiceModalProps {
  service: Service;
  onClose: () => void;
  onEdit: () => void;
}

const getIconComponent = (iconName: string) => {
  const iconMap = {
    'Stethoscope': Stethoscope,
    'Heart': Heart,
    'Baby': Baby,
    'Syringe': Syringe,
    'Activity': Activity,
    'Eye': Eye
  };
  return iconMap[iconName as keyof typeof iconMap] || Stethoscope;
};

export function ViewServiceModal({ service, onClose, onEdit }: ViewServiceModalProps) {
  const IconComponent = getIconComponent(service.icon);

  // Mock statistics for demo purposes
  const mockStats = {
    totalBookings: Math.floor(Math.random() * 500) + 100,
    monthlyBookings: Math.floor(Math.random() * 50) + 10,
    avgRating: (Math.random() * 1 + 4).toFixed(1),
    lastBooked: '2 days ago'
  };

  return (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Service Details</DialogTitle>
        <DialogDescription>
          Complete information for {service.name}
        </DialogDescription>
      </DialogHeader>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Service Image */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium border-b pb-2 flex items-center">
              <ImageIcon className="w-4 h-4 mr-2" />
              Service Image
            </h3>
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
              {service.image ? (
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <ImageIcon className="w-12 h-12" />
                  <p className="ml-2">No image uploaded</p>
                </div>
              )}
            </div>
          </div>

          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium border-b pb-2">Basic Information</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Service Name</label>
                <p className="text-base mt-1">{service.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Description</label>
                <p className="text-base mt-1">{service.description}</p>
              </div>
            </div>
          </div>

          {/* Service Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium border-b pb-2">Service Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Category</label>
                <p className="text-base mt-1">{service.category}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Duration</label>
                <p className="text-base mt-1 flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  {service.duration}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Price</label>
                <p className="text-base mt-1 flex items-center">
                  <DollarSign className="w-4 h-4 mr-2" />
                  {service.price}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Status</label>
                <div className="mt-1">
                  <Badge variant={service.status === 'Active' ? 'default' : 'secondary'}>
                    {service.status}
                  </Badge>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Icon</label>
                <div className="mt-1 flex items-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-2">
                    <IconComponent className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-base">{service.icon}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Service Features */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium border-b pb-2 flex items-center">
              <Tag className="w-4 h-4 mr-2" />
              Service Features
            </h3>
            {service.features.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    {feature}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No features listed for this service.</p>
            )}
          </div>

          {/* Service Statistics */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium border-b pb-2 flex items-center">
              <TrendingUp className="w-4 h-4 mr-2" />
              Service Analytics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{mockStats.totalBookings}</div>
                <p className="text-sm text-muted-foreground">Total Bookings</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{mockStats.monthlyBookings}</div>
                <p className="text-sm text-muted-foreground">This Month</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">{mockStats.avgRating}</div>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-sm font-bold text-purple-600">{mockStats.lastBooked}</div>
                <p className="text-sm text-muted-foreground">Last Booked</p>
              </div>
            </div>
          </div>
        </div>

        {/* Service Preview Card */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium border-b pb-2">Service Preview</h3>
          <Card>
            {/* Service Image */}
            <div className="aspect-video bg-gray-100 relative">
              {service.image ? (
                <img
                  src={service.image}
                  alt={service.name}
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
                    <CardTitle className="text-lg">{service.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{service.category}</p>
                  </div>
                </div>
                <Badge variant={service.status === 'Active' ? 'default' : 'secondary'}>
                  {service.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
              
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Duration: {service.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  <span className="font-semibold text-lg">{service.price}</span>
                </div>
              </div>
              
              {service.features.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm font-medium mb-2">Features:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {service.features.slice(0, 4).map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-1 h-1 bg-blue-500 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                    {service.features.length > 4 && (
                      <li className="text-xs text-muted-foreground">
                        +{service.features.length - 4} more features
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

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" onClick={onEdit}>
                <Calendar className="w-4 h-4 mr-2" />
                Edit Service Details
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                View Appointments
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp className="w-4 h-4 mr-2" />
                View Analytics
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
        <Button onClick={onEdit}>
          Edit Service
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}