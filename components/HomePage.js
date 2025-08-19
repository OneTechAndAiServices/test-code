'use client'

import React, { useState } from 'react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { BookAppointmentModal } from './BookAppointmentModal'
import { Calendar, Users, Clock, Shield, Star, Phone, MapPin, Mail } from 'lucide-react'

export function HomePage({ 
  setCurrentPage, 
  brandingAssets, 
  doctors, 
  appointmentTypes, 
  services, 
  onAppointmentBooked 
}) {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)

  const heroBanner = brandingAssets?.heroBanner || {
    title: 'Professional Healthcare Services',
    subtitle: 'Comprehensive medical care with experienced doctors and state-of-the-art facilities',
    backgroundImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=600&fit=crop'
  }

  const handleBookAppointment = () => {
    setIsBookingModalOpen(true)
  }

  const handleAppointmentBooked = (newAppointment) => {
    // Pass the new appointment to the parent component
    onAppointmentBooked(newAppointment)
    // Close the modal after successful booking
    setIsBookingModalOpen(false)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-[70vh] flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBanner.backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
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
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold"
              onClick={handleBookAppointment}
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Appointment
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 hover:bg-white/20 text-white border-white px-8 py-4 text-lg"
              onClick={() => setCurrentPage('contact')}
            >
              <Phone className="w-5 h-5 mr-2" />
              Contact Us
            </Button>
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
              combining medical expertise with compassionate care.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Calendar,
                title: '24/7 Online Booking',
                description: 'Book appointments anytime, anywhere with our convenient online system'
              },
              {
                icon: Users,
                title: 'Expert Doctors',
                description: 'Experienced healthcare professionals dedicated to your wellbeing'
              },
              {
                icon: Clock,
                title: 'Flexible Hours',
                description: 'Extended hours and weekend availability to fit your schedule'
              },
              {
                icon: Shield,
                title: 'Comprehensive Care',
                description: 'Complete healthcare services from prevention to treatment'
              }
            ].map((feature, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Medical Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive healthcare solutions tailored to your needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {services?.filter(s => s.isActive).slice(0, 6).map((service) => (
              <Card key={service.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{service.name}</h3>
                  <p className="text-gray-600 mb-4">{service.shortDescription || service.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary">£{service.price}</span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handleBookAppointment}
                    >
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => setCurrentPage('services')}
            >
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '15+', label: 'Years of Experience' },
              { number: '5000+', label: 'Patients Served' },
              { number: '3', label: 'Expert Doctors' },
              { number: '24/7', label: 'Online Support' }
            ].map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Patients Say
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                rating: 5,
                comment: 'Excellent service and very professional staff. Dr. Smith was thorough and caring.',
                service: 'General Consultation'
              },
              {
                name: 'Michael Brown',
                rating: 5,
                comment: 'The online booking system is fantastic. Made scheduling my health check-up so easy.',
                service: 'Health Screening'
              },
              {
                name: 'Emma Wilson',
                rating: 5,
                comment: 'Great experience overall. The clinic is modern and the doctors are knowledgeable.',
                service: 'Mental Health Support'
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="pt-0">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">"{testimonial.comment}"</p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.service}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Take Care of Your Health?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Book your appointment today and experience professional healthcare with a personal touch.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
              onClick={handleBookAppointment}
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Appointment Now
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg"
              onClick={() => setCurrentPage('about')}
            >
              <Users className="w-5 h-5 mr-2" />
              Meet Our Doctors
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12 border-t">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Phone className="w-8 h-8 text-primary mb-3" />
              <h3 className="text-lg font-semibold mb-2">Call Us</h3>
              <p className="text-gray-600">+44 20 7946 0958</p>
              <p className="text-sm text-gray-500">Mon-Fri 8AM-6PM</p>
            </div>
            
            <div className="flex flex-col items-center">
              <MapPin className="w-8 h-8 text-primary mb-3" />
              <h3 className="text-lg font-semibold mb-2">Visit Us</h3>
              <p className="text-gray-600">123 Healthcare Street</p>
              <p className="text-gray-600">London, UK SW1A 1AA</p>
            </div>
            
            <div className="flex flex-col items-center">
              <Mail className="w-8 h-8 text-primary mb-3" />
              <h3 className="text-lg font-semibold mb-2">Email Us</h3>
              <p className="text-gray-600">info@healthcareplus.co.uk</p>
              <p className="text-sm text-gray-500">24/7 Response</p>
            </div>
          </div>
        </div>
      </section>

      {/* Book Appointment Modal */}
      <BookAppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        doctors={doctors || []}
        appointmentTypes={appointmentTypes || []}
        services={services || []}
        onAppointmentBooked={handleAppointmentBooked}
      />
    </div>
  )
}