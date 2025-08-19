import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Calendar,
  MessageCircle,
  Navigation,
  Car,
  Accessibility,
  Wifi
} from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    appointmentType: 'general'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your message. We will get back to you shortly!');
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: [
        "Main Line: +44 123 456 7890",
        "Appointments: +44 123 456 7891",
        "Emergency: 999"
      ]
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: [
        "General: info@healthcareplus.com",
        "Appointments: bookings@healthcareplus.com",
        "Admin: admin@healthcareplus.com"
      ]
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      details: [
        "123 Healthcare Street",
        "Medical District",
        "London, SW1A 1AA, UK"
      ]
    }
  ];

  const openingHours = [
    { day: "Monday", hours: "8:00 AM - 6:00 PM", isOpen: true },
    { day: "Tuesday", hours: "8:00 AM - 6:00 PM", isOpen: true },
    { day: "Wednesday", hours: "8:00 AM - 6:00 PM", isOpen: true },
    { day: "Thursday", hours: "8:00 AM - 6:00 PM", isOpen: true },
    { day: "Friday", hours: "8:00 AM - 6:00 PM", isOpen: true },
    { day: "Saturday", hours: "9:00 AM - 2:00 PM", isOpen: true },
    { day: "Sunday", hours: "Closed", isOpen: false }
  ];

  const facilities = [
    { icon: <Car className="w-5 h-5" />, text: "Free Parking Available" },
    { icon: <Accessibility className="w-5 h-5" />, text: "Wheelchair Accessible" },
    { icon: <Wifi className="w-5 h-5" />, text: "Free WiFi" },
    { icon: <Navigation className="w-5 h-5" />, text: "Easy Public Transport Access" }
  ];

  const services = [
    "General Consultation",
    "Health Screening",
    "Vaccination",
    "Chronic Care Management",
    "Family Planning",
    "Minor Procedures",
    "Emergency Care"
  ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">Contact Us</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Get in touch with us for appointments, questions, or any healthcare needs. 
            We're here to help and support your health journey.
          </p>
        </div>

        {/* Quick Contact Info */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                {info.icon}
              </div>
              <h3 className="font-semibold mb-3">{info.title}</h3>
              <div className="space-y-1">
                {info.details.map((detail, i) => (
                  <p key={i} className="text-sm text-muted-foreground">{detail}</p>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Send Us a Message
                </CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you as soon as possible
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        placeholder="Your phone number"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="appointmentType">Inquiry Type</Label>
                      <Select value={formData.appointmentType} onValueChange={(value) => handleChange('appointmentType', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General Inquiry</SelectItem>
                          <SelectItem value="appointment">Book Appointment</SelectItem>
                          <SelectItem value="urgent">Urgent Care</SelectItem>
                          <SelectItem value="results">Test Results</SelectItem>
                          <SelectItem value="complaint">Complaint</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="service">Service Needed</Label>
                      <Select value={formData.service} onValueChange={(value) => handleChange('service', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select service" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service) => (
                            <SelectItem key={service} value={service.toLowerCase().replace(/\s+/g, '-')}>
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Please provide details about your inquiry..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Opening Hours & Location Info */}
          <div className="space-y-6">
            {/* Opening Hours */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Opening Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {openingHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="font-medium">{schedule.day}</span>
                      <div className="flex items-center gap-2">
                        <span className={`${schedule.isOpen ? 'text-green-600' : 'text-red-500'}`}>
                          {schedule.hours}
                        </span>
                        {schedule.isOpen && (
                          <Badge variant="secondary" className="text-xs">Open</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">
                    <strong>Same-day appointments</strong> available for urgent care needs. 
                    Call us before 2 PM for same-day availability.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Facilities */}
            <Card>
              <CardHeader>
                <CardTitle>Our Facilities</CardTitle>
                <CardDescription>
                  We provide a comfortable and accessible environment for all patients
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {facilities.map((facility, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-50 rounded-full flex items-center justify-center">
                        {facility.icon}
                      </div>
                      <span className="text-sm">{facility.text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="text-red-700">Emergency Contact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-red-600">
                    For life-threatening emergencies, call <strong>999</strong> immediately.
                  </p>
                  <p className="text-sm text-red-600">
                    For urgent but non-emergency healthcare needs outside our opening hours, 
                    contact NHS 111 by calling 111 or visiting 111.nhs.uk
                  </p>
                  <div className="flex gap-2 mt-4">
                    <Button variant="destructive" size="sm">
                      Call 999
                    </Button>
                    <Button variant="outline" size="sm">
                      NHS 111
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start">
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Appointment Online
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Navigation className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Reception
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}