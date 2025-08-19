'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { BookAppointmentModal } from './BookAppointmentModal'
import { 
  Clock, 
  Users, 
  Star, 
  CheckCircle, 
  AlertTriangle,
  Calendar,
  Phone,
  Search
} from 'lucide-react'
import { Input } from './ui/input'
import { Select, SelectItem } from './ui/select'

export function ServicesPage({ 
  brandingAssets, 
  services = [], 
  doctors = [], 
  appointmentTypes = [], 
  onAppointmentBooked 
}) {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [selectedService, setSelectedService] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const servicesBanner = brandingAssets?.servicesBanner || {
    title: 'Comprehensive Medical Services',
    subtitle: 'From routine check-ups to specialized care, we offer a full range of medical services',
    backgroundImage: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1200&h=400&fit=crop'
  }

  // Get unique categories
  const categories = ['all', ...new Set(services.map(service => service.category))]

  // Filter services based on search and category
  const filteredServices = services
    .filter(service => service.isActive)
    .filter(service => {
      const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           service.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory
      return matchesSearch && matchesCategory
    })

  const handleBookService = (service = null) => {
    setSelectedService(service)
    setIsBookingModalOpen(true)
  }

  const handleAppointmentBooked = (newAppointment) => {
    onAppointmentBooked(newAppointment)
    setIsBookingModalOpen(false)
    setSelectedService(null)
  }

  const getServiceIcon = (category) => {
    switch (category) {
      case 'Primary Care': return Users
      case 'Preventive Care': return CheckCircle
      case 'Mental Health': return Star
      case 'Emergency Care': return AlertTriangle
      default: return Clock
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section 
        className="relative h-64 md:h-80 flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${servicesBanner.backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            {servicesBanner.title}
          </h1>
          <p className="text-lg md:text-xl opacity-90">
            {servicesBanner.subtitle}
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Search and Filter Section */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex gap-4">
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <option value="all">All Categories</option>
                {categories.slice(1).map(category => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </Select>
              
              <Button onClick={() => handleBookService()}>
                <Calendar className="w-4 h-4 mr-2" />
                Book Appointment
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{services.length}</div>
              <div className="text-sm text-gray-600">Total Services</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{categories.length - 1}</div>
              <div className="text-sm text-gray-600">Categories</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{doctors.filter(d => d.status === 'Active').length}</div>
              <div className="text-sm text-gray-600">Available Doctors</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">24/7</div>
              <div className="text-sm text-gray-600">Online Booking</div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const IconComponent = getServiceIcon(service.category)
            
            return (
              <Card key={service.id} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <Badge variant="secondary" className="mt-1">
                          {service.category}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">£{service.price}</div>
                      <div className="text-sm text-gray-500 flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {service.duration} mins
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-gray-600 mb-4 text-sm">
                    {service.shortDescription || service.description}
                  </p>
                  
                  {/* Service Features */}
                  {service.features && service.features.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-sm mb-2">Includes:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {service.features.slice(0, 3).map((feature, index) => (
                          <li key={index} className="flex items-center">
                            <CheckCircle className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                        {service.features.length > 3 && (
                          <li className="text-xs text-gray-500">
                            +{service.features.length - 3} more features
                          </li>
                        )}
                      </ul>
                    </div>
                  )}
                  
                  {/* Requirements or Contraindications */}
                  {service.requirements && service.requirements.length > 0 && (
                    <div className="mb-4">
                      <div className="flex items-center text-amber-600 text-sm">
                        <AlertTriangle className="w-4 h-4 mr-1" />
                        <span className="font-medium">Requirements apply</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex gap-2 pt-4 border-t">
                    <Button 
                      className="flex-1"
                      onClick={() => handleBookService(service)}
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Book Now
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => {
                        // In a real app, this could open a detailed service modal
                        console.log('View service details:', service)
                      }}
                    >
                      <Phone className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* No Results Message */}
        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No services found</h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your search terms or category filter
            </p>
            <Button 
              variant="outline"
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('all')
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center bg-gradient-to-r from-primary to-blue-600 text-white rounded-lg p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Need Help Choosing a Service?
          </h2>
          <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
            Our healthcare professionals are here to help you find the right service for your needs. 
            Contact us for personalized advice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white text-primary hover:bg-gray-100"
              onClick={() => handleBookService()}
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Consultation
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Us: +44 20 7946 0958
            </Button>
          </div>
        </div>
      </div>

      {/* Book Appointment Modal */}
      <BookAppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => {
          setIsBookingModalOpen(false)
          setSelectedService(null)
        }}
        doctors={doctors}
        appointmentTypes={appointmentTypes}
        services={services}
        selectedService={selectedService}
        onAppointmentBooked={handleAppointmentBooked}
      />
    </div>
  )
}