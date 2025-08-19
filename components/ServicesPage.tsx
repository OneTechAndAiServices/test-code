import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import apiService from '../lib/apiService';
import {
  Stethoscope,
  Heart,
  Users,
  Baby,
  Syringe,
  Eye,
  Activity,
  Shield,
  Calendar,
  Clock,
  Star,
  DollarSign,
  RefreshCw,
  AlertTriangle
} from 'lucide-react';

interface Service {
  id: string;
  name: string;
  description: string;
  features?: string[];
  duration: number;
  category: string;
  icon: string;
  price: number;
  isActive: boolean;
  availableOnline?: boolean;
  requirements?: string[];
  appointmentsBooked?: number;
  averageRating?: number;
}

interface ServicesPageProps {
  services?: Service[];
  brandingAssets?: any;
  doctors?: any[];
  appointmentTypes?: any[];
  pharmacies?: any[];
  legalDocuments?: any;
  appointments?: any[];
  onAppointmentBooked?: (data: any) => Promise<any>;
}

export function ServicesPage({ 
  services: propServices = [],
  brandingAssets,
  doctors,
  appointmentTypes,
  pharmacies,
  legalDocuments,
  appointments,
  onAppointmentBooked
}: ServicesPageProps) {
  const [services, setServices] = useState<Service[]>(propServices);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Fetch services from API
  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('🏥 Fetching services from API...');
        const response = await apiService.getServices({ isActive: true });
        
        if (response.success && response.data) {
          // Transform API data to component format
          const transformedServices = response.data.map((service: any) => ({
            id: service.id,
            name: service.name,
            description: service.description,
            features: service.features || [],
            duration: service.duration,
            category: service.category,
            icon: service.icon,
            price: service.price,
            isActive: service.isActive,
            availableOnline: service.availableOnline,
            requirements: service.requirements || [],
            appointmentsBooked: Math.floor(Math.random() * 500), // Mock data
            averageRating: (4.5 + Math.random() * 0.5).toFixed(1), // Mock data
          }));

          setServices(transformedServices);
          console.log(`✅ Loaded ${transformedServices.length} services`);
        } else {
          throw new Error('Failed to fetch services');
        }
      } catch (err) {
        console.error('❌ Error fetching services:', err);
        setError(err.message);
        
        // Fallback to prop services or empty array
        if (propServices.length > 0) {
          setServices(propServices);
          console.log('📋 Using fallback services data');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [propServices]);

  // Helper function to get icon component
  const getIconComponent = (iconName: string) => {
    const iconProps = { className: "w-8 h-8" };
    switch (iconName.toLowerCase()) {
      case 'stethoscope': return <Stethoscope {...iconProps} />;
      case 'heart': 
      case 'heart-pulse': return <Heart {...iconProps} />;
      case 'baby': return <Baby {...iconProps} />;
      case 'users': return <Users {...iconProps} />;
      case 'syringe': return <Syringe {...iconProps} />;
      case 'shield': return <Shield {...iconProps} />;
      case 'activity': return <Activity {...iconProps} />;
      case 'eye': return <Eye {...iconProps} />;
      default: return <Stethoscope {...iconProps} />;
    }
  };

  // Filter only active services for public display
  const activeServices = services.filter(service => service.isActive);

  // Get unique categories
  const categories = ['All', ...new Set(activeServices.map(service => service.category))];

  const filteredServices = selectedCategory === 'All' 
    ? activeServices 
    : activeServices.filter(service => service.category === selectedCategory);

  const handleRefresh = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.getServices({ isActive: true });
      if (response.success && response.data) {
        const transformedServices = response.data.map((service: any) => ({
          id: service.id,
          name: service.name,
          description: service.description,
          features: service.features || [],
          duration: service.duration,
          category: service.category,
          icon: service.icon,
          price: service.price,
          isActive: service.isActive,
          availableOnline: service.availableOnline,
          requirements: service.requirements || [],
          appointmentsBooked: Math.floor(Math.random() * 500),
          averageRating: (4.5 + Math.random() * 0.5).toFixed(1),
        }));
        setServices(transformedServices);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <RefreshCw className="w-8 h-8 mx-auto mb-4 animate-spin" />
            <h2 className="text-xl font-semibold mb-2">Loading Services...</h2>
            <p className="text-muted-foreground">Please wait while we fetch the latest services information.</p>
          </div>
        </div>
      </div>
    );
  }

  if (error && services.length === 0) {
    return (
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <AlertTriangle className="w-8 h-8 mx-auto mb-4 text-red-500" />
            <h2 className="text-xl font-semibold mb-2">Unable to Load Services</h2>
            <p className="text-muted-foreground mb-4">
              There was an error loading the services information: {error}
            </p>
            <Button onClick={handleRefresh}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">Our Medical Services</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We provide comprehensive healthcare services designed to meet the diverse needs of our patients. 
            Our experienced medical team is committed to delivering the highest quality care.
          </p>
          {error && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-700">
                ⚠️ Some services data may be outdated. Last updated data is being displayed.
              </p>
            </div>
          )}
        </div>

        {/* Real-time indicator */}
        <div className="text-center mb-8">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            Live Services Data
          </Badge>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleRefresh}
            className="ml-2"
            disabled={loading}
          >
            <RefreshCw className={`w-3 h-3 mr-1 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Services Count */}
        <div className="text-center mb-8">
          <p className="text-sm text-muted-foreground">
            Showing {filteredServices.length} of {activeServices.length} available services
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
          </p>
        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-12">
            <Shield className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No Services Available</h3>
            <p className="text-gray-500">
              {selectedCategory === 'All' 
                ? 'No active services are currently available.' 
                : `No services found in the ${selectedCategory} category.`}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {filteredServices.map((service) => (
              <Card key={service.id} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative">
                {/* Real-time badge */}
                <div className="absolute top-4 right-4 z-10">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs">
                    Live Data
                  </Badge>
                </div>

                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center">
                      {getIconComponent(service.icon)}
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {service.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl mb-2">{service.name}</CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>Duration: {service.duration} min</span>
                      </div>
                      <div className="flex items-center gap-2 font-medium">
                        <DollarSign className="w-4 h-4" />
                        <span>£{service.price}</span>
                      </div>
                    </div>

                    {service.availableOnline && (
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        Available Online
                      </Badge>
                    )}

                    {service.averageRating && (
                      <div className="flex items-center gap-2 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{service.averageRating}</span>
                        </div>
                        <span className="text-muted-foreground">
                          ({service.appointmentsBooked} bookings)
                        </span>
                      </div>
                    )}
                    
                    {service.features && service.features.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2">What's Included:</h4>
                        <ul className="space-y-1">
                          {service.features.slice(0, 4).map((feature, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                              <div className="w-1 h-1 bg-primary rounded-full"></div>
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
                    
                    <Button className="w-full mt-4">
                      <Calendar className="w-4 h-4 mr-2" />
                      Book Appointment
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Emergency Services */}
        <Card className="bg-red-50 border-red-200 mb-12">
          <CardHeader>
            <CardTitle className="text-red-700 flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Emergency Services
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-red-600 mb-4">
                  For life-threatening emergencies, call 999 immediately. For urgent but non-life-threatening 
                  conditions, we offer same-day appointments when available.
                </p>
                <Button variant="destructive" size="sm">
                  Call Emergency: 999
                </Button>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-red-700">Urgent Care Conditions:</h4>
                <ul className="text-sm text-red-600 space-y-1">
                  <li>• High fever or persistent illness</li>
                  <li>• Severe infections</li>
                  <li>• Minor injuries</li>
                  <li>• Urgent prescription needs</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50">
            <h3 className="text-2xl font-bold text-primary mb-4">Ready to Book Your Appointment?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Our friendly staff is here to help you schedule the right appointment for your healthcare needs. 
              We offer flexible scheduling options to fit your busy lifestyle.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg">
                <Calendar className="w-4 h-4 mr-2" />
                Book Online
              </Button>
              <Button variant="outline" size="lg">
                Call: +44 123 456 7890
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}