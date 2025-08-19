import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BookAppointmentModal } from './BookAppointmentModal';
import { 
  Stethoscope, 
  Heart, 
  Users, 
  Clock,
  Phone,
  MapPin,
  Star,
  Shield,
  Calendar,
  ArrowRight,
  Newspaper,
  Mail,
  CreditCard,
  Video,
  MessageCircle,
  CheckCircle,
  Award,
  UserCheck
} from 'lucide-react';

interface HomePageProps {
  setCurrentPage?: (page: string) => void;
  brandingAssets?: any;
  doctors?: any[];
  appointmentTypes?: any[];
  services?: any[];
  pharmacies?: any[];
  legalDocuments?: any;
  appointments?: any[]; // Add appointments prop
  onAppointmentBooked?: (appointment: any) => void;
}

export function HomePage({ 
  setCurrentPage, 
  brandingAssets, 
  doctors = [], 
  appointmentTypes = [], 
  services = [], 
  pharmacies = [],
  legalDocuments = {},
  appointments = [], // Add appointments with default empty array
  onAppointmentBooked 
}: HomePageProps) {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const heroBanner = brandingAssets?.heroBanner || {
    title: 'Professional Healthcare Services',
    subtitle: 'Comprehensive medical care with experienced doctors and state-of-the-art facilities',
    backgroundImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=600&fit=crop'
  };

  const handleBookAppointment = () => {
    setIsBookingModalOpen(true);
  };

  const handleAppointmentBooked = (newAppointment: any) => {
    if (onAppointmentBooked) {
      onAppointmentBooked(newAppointment);
    }
    setIsBookingModalOpen(false);
  };

  // Mock latest news data
  const latestNews = [
    {
      id: 1,
      title: 'New AI Healthcare Assistant Now Available',
      excerpt: 'Our new HealthBot is now live to help answer your healthcare questions 24/7 and assist with appointment bookings.',
      category: 'Technology Update',
      publishDate: '2024-01-15',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995'
    },
    {
      id: 2,
      title: 'Enhanced Appointment Booking with Calendar Integration',
      excerpt: 'Our new calendar-based booking system allows you to easily select your preferred date and time with real-time availability.',
      category: 'Platform Update',
      publishDate: '2024-01-12',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f'
    },
    {
      id: 3,
      title: 'Mental Health Awareness Week',
      excerpt: 'This week we focus on mental health awareness and the resources available to support our patients.',
      category: 'Health Education',
      publishDate: '2024-01-10',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56'
    }
  ];

  const defaultServices = [
    {
      icon: <Stethoscope className="w-6 h-6" />,
      title: "General Practice",
      description: "Comprehensive primary healthcare for all ages"
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Cardiology",
      description: "Specialized heart and cardiovascular care"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Mental Health",
      description: "Professional mental health support and therapy"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Preventive Care",
      description: "Health screenings, vaccinations, and wellness checks"
    }
  ];

  const stats = [
    { number: "3000+", label: "Patients Served" },
    { number: "15+", label: "Years Experience" },
    { number: "4.9/5", label: "Patient Rating" },
    { number: "24/7", label: "AI Support" }
  ];

  return (
    <div>
      {/* Professional Healthcare Banner */}
      <section className="healthcare-banner-gradient py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between text-white">
            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-medium">NHS Approved Practice</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5" />
                <span className="text-sm font-medium">CQC Outstanding Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <UserCheck className="w-5 h-5" />
                <span className="text-sm font-medium">GMC Registered Doctors</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-lg font-bold">Emergency</div>
                <div className="text-sm opacity-90">Call 999</div>
              </div>
              <div className="h-8 border-l border-white/30"></div>
              <div className="text-center">
                <div className="text-lg font-bold">Non-Emergency</div>
                <div className="text-sm opacity-90">Call 111</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section 
        className="relative min-h-[70vh] flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBanner.backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/60"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            {heroBanner.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 animate-slide-in-right">
            {heroBanner.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold medical-shadow"
              onClick={handleBookAppointment}
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Appointment
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 hover:bg-white/20 text-white border-white px-8 py-4 text-lg backdrop-blur-sm"
              onClick={() => setCurrentPage?.('contact')}
            >
              <Phone className="w-5 h-5 mr-2" />
              Contact Us
            </Button>
          </div>
          <div className="mt-6 text-sm opacity-80 flex items-center justify-center">
            <MessageCircle className="w-4 h-4 mr-2" />
            Need help? Chat with our AI assistant in the bottom right corner
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Secure & Private</h3>
              <p className="text-sm text-gray-600">NHS Data Security Standards</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Quality Assured</h3>
              <p className="text-sm text-gray-600">CQC Outstanding Rating</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Expert Care</h3>
              <p className="text-sm text-gray-600">GMC Registered Doctors</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <Video className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Modern Technology</h3>
              <p className="text-sm text-gray-600">Video Consultations Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose HealthCare Plus
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide comprehensive healthcare services with a patient-centered approach, 
              combining medical expertise with compassionate care and modern technology.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Video,
                title: 'Video Consultations',
                description: 'Secure online consultations with Google Meet integration',
                color: 'blue'
              },
              {
                icon: MessageCircle,
                title: '24/7 AI Assistant',
                description: 'Get instant help with our HealthBot virtual assistant',
                color: 'green'
              },
              {
                icon: Calendar,
                title: 'Smart Booking',
                description: 'Calendar-based appointment booking with real-time availability',
                color: 'purple'
              },
              {
                icon: Shield,
                title: 'Professional Care',
                description: 'Experienced doctors and comprehensive medical services',
                color: 'blue'
              }
            ].map((feature, index) => (
              <Card key={index} className="text-center p-6 healthcare-card-hover border-0 medical-shadow">
                <CardContent className="pt-6">
                  <div className={`w-16 h-16 bg-${feature.color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <feature.icon className={`w-8 h-8 text-${feature.color}-600`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant CTA Section */}
      <section className="py-12 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 healthcare-banner-gradient rounded-full flex items-center justify-center">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Meet HealthBot - Your 24/7 Healthcare Assistant
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Get instant answers to your health questions, book appointments, check opening hours, and more. 
              Our AI assistant is trained specifically for healthcare and is available round the clock.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-semibold mb-1">Quick Booking</h4>
                <p className="text-sm text-gray-600">Book appointments instantly through chat</p>
              </div>
              <div className="text-center">
                <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-semibold mb-1">24/7 Available</h4>
                <p className="text-sm text-gray-600">Get help anytime, day or night</p>
              </div>
              <div className="text-center">
                <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-semibold mb-1">Medical Focused</h4>
                <p className="text-sm text-gray-600">Trained specifically for healthcare queries</p>
              </div>
            </div>
            <p className="text-sm text-gray-500 flex items-center justify-center">
              <MessageCircle className="w-4 h-4 mr-2" />
              Look for the chat icon in the bottom right corner to get started!
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Medical Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional healthcare solutions with video consultation options and AI-assisted support
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {appointmentTypes?.slice(0, 6).map((service: any) => {
              const doctor = doctors.find(d => d.id === service.doctorId)
              return (
                <Card key={service.id} className="healthcare-card-hover border-0 medical-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3 space-x-2">
                      <Video className="w-5 h-5 text-blue-600" />
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700">Video Available</Badge>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-900">{service.name}</h3>
                    <p className="text-gray-600 mb-2">
                      <strong>Doctor:</strong> Dr. {doctor?.firstName} {doctor?.lastName}
                    </p>
                    <p className="text-gray-600 mb-2">
                      <strong>Specialization:</strong> {doctor?.specialization}
                    </p>
                    <p className="text-gray-600 mb-4">
                      <strong>Duration:</strong> {service.duration} minutes
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-blue-600">£{service.consultationFee}</span>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={handleBookAppointment}
                        className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                      >
                        Book Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
          
          {appointmentTypes && appointmentTypes.length > 0 && (
            <div className="text-center">
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => setCurrentPage?.('services')}
                className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
              >
                View All Services
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 healthcare-banner-gradient text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Latest News & Updates
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Stay informed with the latest health news, technology updates, and wellness tips from our healthcare professionals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {latestNews.map((article) => (
              <Card key={article.id} className="overflow-hidden healthcare-card-hover border-0 medical-shadow">
                <div className="relative">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-blue-600" variant="secondary">
                    {article.category}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="text-sm text-gray-500 mb-2">
                    {new Date(article.publishDate).toLocaleDateString()}
                  </div>
                  <h3 className="font-bold mb-3 line-clamp-2 text-gray-900">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3 text-sm">
                    {article.excerpt}
                  </p>
                  <Button size="sm" variant="ghost" className="p-0 h-auto text-blue-600 hover:text-blue-700">
                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => setCurrentPage?.('news')}
              className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
            >
              <Newspaper className="w-4 h-4 mr-2" />
              View All News
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 healthcare-banner-gradient text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Book Your Consultation?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Experience our new calendar-based booking system with real-time availability and instant confirmation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold medical-shadow"
              onClick={handleBookAppointment}
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Appointment Now
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg backdrop-blur-sm"
              onClick={() => setCurrentPage?.('about')}
            >
              <Users className="w-5 h-5 mr-2" />
              Meet Our Doctors
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12 border-t bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Call Us</h3>
              <p className="text-gray-600">+44 20 7946 0958</p>
              <p className="text-sm text-gray-500">Mon-Fri 8AM-6PM</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Visit Us</h3>
              <p className="text-gray-600">123 Healthcare Street</p>
              <p className="text-gray-600">London, UK SW1A 1AA</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <MessageCircle className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Chat Support</h3>
              <p className="text-gray-600">AI Assistant Available 24/7</p>
              <p className="text-sm text-gray-500">Human Support Mon-Fri 9AM-5PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Book Appointment Modal */}
      <BookAppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        doctors={doctors}
        appointmentTypes={appointmentTypes}
        services={services}
        pharmacies={pharmacies}
        legalDocuments={legalDocuments}
        existingAppointments={appointments} // Pass existing appointments for time slot availability
        onAppointmentBooked={handleAppointmentBooked}
      />
    </div>
  );
}