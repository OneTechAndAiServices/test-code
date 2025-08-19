import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';
import { Dialog, DialogTrigger } from '../ui/dialog';
import { Badge } from '../ui/badge';
import { Plus, Edit, Eye, Stethoscope, Heart, Baby, Syringe, Activity, ImageIcon } from 'lucide-react';
import { AddServiceModal } from './AddServiceModal';
import { EditServiceModal } from './EditServiceModal';
import { ViewServiceModal } from './ViewServiceModal';
import { Service } from './types';

interface ServicesManagementProps {
  services: Service[];
  setServices: (services: Service[]) => void;
}

export function ServicesManagement({ services, setServices }: ServicesManagementProps) {
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);
  const [showEditServiceModal, setShowEditServiceModal] = useState(false);
  const [showViewServiceModal, setShowViewServiceModal] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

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

  const handleEditService = (service: Service) => {
    setSelectedService(service);
    setShowEditServiceModal(true);
  };

  const handleViewService = (service: Service) => {
    setSelectedService(service);
    setShowViewServiceModal(true);
  };

  const handleEditFromView = () => {
    setShowViewServiceModal(false);
    setShowEditServiceModal(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Services Management</h2>
          <p className="text-muted-foreground">Manage your medical services and pricing</p>
        </div>
        <Dialog open={showAddServiceModal} onOpenChange={setShowAddServiceModal}>
          <DialogTrigger asChild>
            <Button onClick={() => setShowAddServiceModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add New Service
            </Button>
          </DialogTrigger>
          <AddServiceModal 
            services={services}
            setServices={setServices}
            onClose={() => setShowAddServiceModal(false)}
          />
        </Dialog>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => {
          const IconComponent = getIconComponent(service.icon);
          return (
            <Card key={service.id} className="overflow-hidden">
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
                      <CardDescription>{service.category}</CardDescription>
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
                  <span className="text-sm text-muted-foreground">Duration: {service.duration}</span>
                  <span className="font-semibold text-lg">{service.price}</span>
                </div>
                
                <div className="mb-4">
                  <p className="text-sm font-medium mb-2">Features:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {service.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-1 h-1 bg-blue-500 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                    {service.features.length > 3 && (
                      <li className="text-xs text-muted-foreground">
                        +{service.features.length - 3} more features
                      </li>
                    )}
                  </ul>
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => handleEditService(service)}
                  >
                    <Edit className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleViewService(service)}
                  >
                    <Eye className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Edit Service Modal */}
      <Dialog open={showEditServiceModal} onOpenChange={setShowEditServiceModal}>
        {selectedService && (
          <EditServiceModal
            service={selectedService}
            services={services}
            setServices={setServices}
            onClose={() => {
              setShowEditServiceModal(false);
              setSelectedService(null);
            }}
          />
        )}
      </Dialog>

      {/* View Service Modal */}
      <Dialog open={showViewServiceModal} onOpenChange={setShowViewServiceModal}>
        {selectedService && (
          <ViewServiceModal
            service={selectedService}
            onClose={() => {
              setShowViewServiceModal(false);
              setSelectedService(null);
            }}
            onEdit={handleEditFromView}
          />
        )}
      </Dialog>
    </div>
  );
}