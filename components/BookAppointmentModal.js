'use client'

import React, { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { AppointmentCalendar } from './AppointmentCalendar'
import { TimeSlotSelector } from './TimeSlotSelector'
import { Calendar as CalendarIcon, User, CreditCard, Mail, CheckCircle, AlertTriangle, Shield, FileText, MapPin, Clock, ChevronRight, ChevronLeft, Phone } from 'lucide-react'
import { toast } from 'sonner'

// Simple Select component
function SimpleSelect({ value, onValueChange, children, placeholder = "Select an option...", disabled = false }) {
  return (
    <select
      value={value}
      onChange={(e) => onValueChange(e.target.value)}
      disabled={disabled}
      className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <option value="">{placeholder}</option>
      {children}
    </select>
  )
}

// Email Verification Modal
function EmailVerificationModal({ isOpen, onClose, onVerify, patientEmail }) {
  const [verificationCode, setVerificationCode] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)
  const [error, setError] = useState('')

  const handleVerify = async () => {
    if (!verificationCode.trim()) {
      setError('Please enter the verification code')
      return
    }

    setIsVerifying(true)
    setError('')

    try {
      // Mock verification - in real app, this would call your verification API
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simulate successful verification
      if (verificationCode === '123456' || verificationCode.length === 6) {
        onVerify()
        toast.success('Payment verified successfully!')
      } else {
        setError('Invalid verification code. Please try again.')
      }
    } catch (error) {
      setError('Verification failed. Please try again.')
    } finally {
      setIsVerifying(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5" />
            Email Verification Required
          </DialogTitle>
          <DialogDescription>
            We've sent a verification code to {patientEmail}. Please enter the code to complete your payment.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="verificationCode">Verification Code</Label>
            <Input
              id="verificationCode"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="Enter 6-digit code"
              maxLength={6}
              className={error ? 'border-red-500' : ''}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
          
          <div className="text-sm text-gray-600">
            <p>Didn't receive the code? Check your spam folder or contact support.</p>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isVerifying}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleVerify}
              disabled={isVerifying}
              className="flex-1"
            >
              {isVerifying ? 'Verifying...' : 'Verify & Pay'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function BookAppointmentModal({ 
  isOpen, 
  onClose, 
  doctors = [], 
  appointmentTypes = [], 
  services = [],
  pharmacies = [],
  legalDocuments = {},
  existingAppointments = [],
  onAppointmentBooked
}) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    reasonForBooking: '',
    allergies: '',
    appointmentTypeId: '',
    selectedPharmacy: '',
    appointmentDate: null,
    appointmentTime: '',
    acceptTerms: false,
    acceptPrivacy: false
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showVerification, setShowVerification] = useState(false)
  const [selectedAppointmentType, setSelectedAppointmentType] = useState(null)
  const [isLoadingSlots, setIsLoadingSlots] = useState(false)

  // Reset form when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(1)
      setFormData({
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        address: '',
        reasonForBooking: '',
        allergies: '',
        appointmentTypeId: '',
        selectedPharmacy: '',
        appointmentDate: null,
        appointmentTime: '',
        acceptTerms: false,
        acceptPrivacy: false
      })
      setErrors({})
      setSelectedAppointmentType(null)
      setShowVerification(false)
    }
  }, [isOpen])

  // Update selected appointment type when selection changes
  useEffect(() => {
    if (formData.appointmentTypeId) {
      const selected = appointmentTypes.find(at => at.id === formData.appointmentTypeId)
      setSelectedAppointmentType(selected)
      // Reset time when service changes
      if (formData.appointmentTime) {
        setFormData(prev => ({ ...prev, appointmentTime: '' }))
      }
    } else {
      setSelectedAppointmentType(null)
    }
  }, [formData.appointmentTypeId, appointmentTypes])

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required'
    if (!formData.address.trim()) newErrors.address = 'Address is required'
    if (!formData.reasonForBooking.trim()) newErrors.reasonForBooking = 'Reason for booking is required'
    if (!formData.appointmentTypeId) newErrors.appointmentTypeId = 'Please select a service'
    if (!formData.selectedPharmacy) newErrors.selectedPharmacy = 'Please select a pharmacy'
    if (!formData.appointmentDate) newErrors.appointmentDate = 'Please select an appointment date'
    if (!formData.appointmentTime) newErrors.appointmentTime = 'Please select an appointment time'
    if (!formData.acceptTerms) newErrors.acceptTerms = 'You must accept the Terms and Conditions'
    if (!formData.acceptPrivacy) newErrors.acceptPrivacy = 'You must accept the Privacy Policy'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  const handleDateSelect = (date) => {
    handleInputChange('appointmentDate', date)
    // Reset time selection when date changes
    if (formData.appointmentTime) {
      handleInputChange('appointmentTime', '')
    }
  }

  const handleTimeSlotSelect = (time) => {
    handleInputChange('appointmentTime', time)
  }

  const handleSubmit = async () => {
    if (!validateForm()) return

    setIsSubmitting(true)
    
    try {
      // Move to payment step
      setCurrentStep(2)
    } catch (error) {
      console.error('Error processing form:', error)
      toast.error('Failed to process form. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handlePayment = async () => {
    try {
      // Send verification email (mock)
      await sendVerificationEmail()
      
      // Show verification modal
      setShowVerification(true)
      
      toast.info('Verification code sent to your email')
    } catch (error) {
      console.error('Error sending verification email:', error)
      toast.error('Failed to send verification email. Please try again.')
    }
  }

  const sendVerificationEmail = async () => {
    // Mock email sending - in production, this would call your email service
    console.log('Sending verification email to:', formData.email)
    
    // Simulate API call delay
    return new Promise(resolve => setTimeout(resolve, 1000))
  }

  const generateGoogleMeetLink = () => {
    // Generate a unique Google Meet link (mock)
    const meetingId = Math.random().toString(36).substring(2, 15)
    return `https://meet.google.com/${meetingId}`
  }

  const formatTimeSlot = (time) => {
    const [hours, minutes] = time.split(':')
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour
    return `${displayHour}:${minutes} ${ampm}`
  }

  const handlePaymentVerification = async () => {
    setIsSubmitting(true)
    
    try {
      const googleMeetLink = generateGoogleMeetLink()
      const doctor = doctors.find(d => d.id === selectedAppointmentType?.doctorId)
      
      // Create appointment object
      const newAppointment = {
        id: `apt-${Date.now()}`,
        patientName: formData.name,
        patientEmail: formData.email,
        patientPhone: formData.phone,
        patientDateOfBirth: formData.dateOfBirth,
        patientAddress: formData.address,
        
        doctorId: selectedAppointmentType?.doctorId,
        doctorName: doctor ? `Dr. ${doctor.firstName} ${doctor.lastName}` : '',
        appointmentType: selectedAppointmentType?.name,
        appointmentTypeId: formData.appointmentTypeId,
        
        date: formData.appointmentDate.toISOString().split('T')[0],
        time: formData.appointmentTime,
        
        reasonForVisit: formData.reasonForBooking,
        reasonForBooking: formData.reasonForBooking,
        allergies: formData.allergies,
        selectedPharmacy: formData.selectedPharmacy,
        
        consultationFee: selectedAppointmentType?.consultationFee || 0,
        googleMeetLink: googleMeetLink,
        
        status: 'Confirmed',
        paymentStatus: 'Paid',
        bookingSource: 'Online',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        
        // Medical documentation (initially empty)
        medicalNotes: '',
        prescriptions: [],
        certificates: [],
        referrals: []
      }

      // Call the callback to add appointment to the main state
      if (onAppointmentBooked) {
        onAppointmentBooked(newAppointment)
      }

      // Send confirmation emails
      await sendConfirmationEmails(newAppointment)

      // Move to confirmation step
      setCurrentStep(3)
      setShowVerification(false)

    } catch (error) {
      console.error('Error processing payment:', error)
      toast.error('Payment failed. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const sendConfirmationEmails = async (appointment) => {
    // Mock email sending - in production, this would call your email service
    console.log('Sending confirmation email to patient:', appointment.patientEmail)
    console.log('Sending notification email to doctor:', appointment.doctorName)
    console.log('Google Meet link:', appointment.googleMeetLink)
    console.log('Selected pharmacy:', appointment.selectedPharmacy)
    
    // Simulate API call delay
    return new Promise(resolve => setTimeout(resolve, 1000))
  }

  const getSelectedDoctor = () => {
    if (!selectedAppointmentType) return null
    return doctors.find(d => d.id === selectedAppointmentType.doctorId)
  }

  const getSelectedPharmacy = () => {
    return pharmacies.find(p => p.id === formData.selectedPharmacy)
  }

  const renderBookingForm = () => (
    <div className="space-y-8">
      {/* Patient Information Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-100 rounded-lg">
            <User className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Patient Information</h3>
            <p className="text-sm text-gray-600">Please provide your personal details</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <Label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter your full name"
              className={`mt-1 ${errors.name ? 'border-red-500' : ''}`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>
          
          <div>
            <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="your.email@example.com"
              className={`mt-1 ${errors.email ? 'border-red-500' : ''}`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
          
          <div>
            <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="+44 20 1234 5678"
              className={`mt-1 ${errors.phone ? 'border-red-500' : ''}`}
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
          
          <div>
            <Label htmlFor="dateOfBirth" className="text-sm font-medium text-gray-700">Date of Birth *</Label>
            <Input
              id="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
              className={`mt-1 ${errors.dateOfBirth ? 'border-red-500' : ''}`}
            />
            {errors.dateOfBirth && <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth}</p>}
          </div>
        </div>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="address" className="text-sm font-medium text-gray-700">Address *</Label>
            <Textarea
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              placeholder="Enter your full address"
              rows={3}
              className={`mt-1 ${errors.address ? 'border-red-500' : ''}`}
            />
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
          </div>
          
          <div>
            <Label htmlFor="reasonForBooking" className="text-sm font-medium text-gray-700">Reason for Booking *</Label>
            <Textarea
              id="reasonForBooking"
              value={formData.reasonForBooking}
              onChange={(e) => handleInputChange('reasonForBooking', e.target.value)}
              placeholder="Briefly describe the reason for your appointment"
              rows={3}
              className={`mt-1 ${errors.reasonForBooking ? 'border-red-500' : ''}`}
            />
            {errors.reasonForBooking && <p className="text-red-500 text-xs mt-1">{errors.reasonForBooking}</p>}
          </div>
          
          <div>
            <Label htmlFor="allergies" className="text-sm font-medium text-gray-700">Allergies</Label>
            <Textarea
              id="allergies"
              value={formData.allergies}
              onChange={(e) => handleInputChange('allergies', e.target.value)}
              placeholder="List any known allergies (optional)"
              rows={2}
              className="mt-1"
            />
          </div>
        </div>
      </section>

      {/* Service Selection Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-green-100 rounded-lg">
            <FileText className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Service Selection</h3>
            <p className="text-sm text-gray-600">Choose your preferred service and pharmacy</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="appointmentTypeId" className="text-sm font-medium text-gray-700">Service *</Label>
            <SimpleSelect
              value={formData.appointmentTypeId}
              onValueChange={(value) => handleInputChange('appointmentTypeId', value)}
              placeholder="Select a service"
            >
              {appointmentTypes.map(type => {
                const doctor = doctors.find(d => d.id === type.doctorId)
                return (
                  <option key={type.id} value={type.id}>
                    {type.name} - Dr. {doctor?.firstName} {doctor?.lastName} - £{type.consultationFee}
                  </option>
                )
              })}
            </SimpleSelect>
            {errors.appointmentTypeId && <p className="text-red-500 text-xs mt-1">{errors.appointmentTypeId}</p>}
          </div>

          <div>
            <Label htmlFor="selectedPharmacy" className="text-sm font-medium text-gray-700">Select Pharmacy *</Label>
            <SimpleSelect
              value={formData.selectedPharmacy}
              onValueChange={(value) => handleInputChange('selectedPharmacy', value)}
              placeholder="Choose your preferred pharmacy"
            >
              {pharmacies.filter(p => p.isActive).map(pharmacy => (
                <option key={pharmacy.id} value={pharmacy.id}>
                  {pharmacy.name} - {pharmacy.address}
                </option>
              ))}
            </SimpleSelect>
            {errors.selectedPharmacy && <p className="text-red-500 text-xs mt-1">{errors.selectedPharmacy}</p>}
          </div>
        </div>
      </section>

      {/* Date and Time Selection Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-100 rounded-lg">
            <CalendarIcon className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Select Date & Time</h3>
            <p className="text-sm text-gray-600">Choose your preferred appointment date and time</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Enhanced Calendar */}
          <div className="space-y-2">
            <AppointmentCalendar
              selectedDate={formData.appointmentDate}
              onDateSelect={handleDateSelect}
              existingAppointments={existingAppointments}
              selectedDoctorId={selectedAppointmentType?.doctorId}
            />
            {errors.appointmentDate && (
              <p className="text-red-500 text-xs">{errors.appointmentDate}</p>
            )}
          </div>
          
          {/* Time Slots */}
          <div className="space-y-2">
            <TimeSlotSelector
              selectedDate={formData.appointmentDate}
              selectedDoctorId={selectedAppointmentType?.doctorId}
              selectedTimeSlot={formData.appointmentTime}
              onTimeSlotSelect={handleTimeSlotSelect}
              existingAppointments={existingAppointments}
              isLoading={isLoadingSlots}
            />
            {errors.appointmentTime && (
              <p className="text-red-500 text-xs">{errors.appointmentTime}</p>
            )}
          </div>
        </div>
      </section>

      {/* Summary Cards */}
      {(selectedAppointmentType || formData.selectedPharmacy) && (
        <section className="space-y-4">
          {/* Selected Service Summary */}
          {selectedAppointmentType && (
            <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 shadow-sm">
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3 text-blue-800 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Selected Service Details
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
                  <div>
                    <p><strong>Service:</strong> {selectedAppointmentType.name}</p>
                    <p><strong>Doctor:</strong> Dr. {getSelectedDoctor()?.firstName} {getSelectedDoctor()?.lastName}</p>
                    <p><strong>Specialization:</strong> {getSelectedDoctor()?.specialization}</p>
                  </div>
                  <div>
                    <p><strong>Duration:</strong> {selectedAppointmentType.duration} minutes</p>
                    <p><strong>Consultation Fee:</strong> £{selectedAppointmentType.consultationFee}</p>
                    {formData.appointmentDate && formData.appointmentTime && (
                      <>
                        <p><strong>Date:</strong> {formData.appointmentDate.toLocaleDateString('en-US', { 
                          weekday: 'short', 
                          month: 'short', 
                          day: 'numeric' 
                        })}</p>
                        <p><strong>Time:</strong> {formatTimeSlot(formData.appointmentTime)}</p>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Selected Pharmacy Summary */}
          {formData.selectedPharmacy && (
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 shadow-sm">
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3 flex items-center text-green-800">
                  <MapPin className="w-4 h-4 mr-2" />
                  Selected Pharmacy
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-green-700">
                  <div>
                    <p><strong>Name:</strong> {getSelectedPharmacy()?.name}</p>
                    <p><strong>Address:</strong> {getSelectedPharmacy()?.address}</p>
                  </div>
                  <div>
                    <p><strong>Phone:</strong> {getSelectedPharmacy()?.phone}</p>
                    <p className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      <strong>Hours:</strong> {getSelectedPharmacy()?.openingHours}
                    </p>
                    {getSelectedPharmacy()?.deliveryAvailable && (
                      <Badge variant="secondary" className="mt-2 bg-green-100 text-green-800">
                        Delivery Available
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </section>
      )}
        
      {/* Terms and Conditions Section */}
      <section className="border-t pt-6">
        <h4 className="font-semibold mb-4 text-gray-900">Terms and Conditions</h4>
        
        <div className="space-y-3">
          <label className="flex items-start space-x-3">
            <input
              type="checkbox"
              checked={formData.acceptTerms}
              onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
              className="mt-1 w-4 h-4"
            />
            <span className="text-sm text-gray-700">
              I accept the <button type="button" className="text-blue-600 underline hover:text-blue-800">Terms and Conditions</button> *
            </span>
          </label>
          {errors.acceptTerms && <p className="text-red-500 text-xs ml-7">{errors.acceptTerms}</p>}
          
          <label className="flex items-start space-x-3">
            <input
              type="checkbox"
              checked={formData.acceptPrivacy}
              onChange={(e) => handleInputChange('acceptPrivacy', e.target.checked)}
              className="mt-1 w-4 h-4"
            />
            <span className="text-sm text-gray-700">
              I accept the <button type="button" className="text-blue-600 underline hover:text-blue-800">Privacy Policy</button> *
            </span>
          </label>
          {errors.acceptPrivacy && <p className="text-red-500 text-xs ml-7">{errors.acceptPrivacy}</p>}
        </div>
      </section>

      {/* Emergency Notice */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Phone className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm">
            <p className="font-semibold text-red-800 mb-1">Emergency Notice</p>
            <p className="text-red-700">
              For urgent medical situations, call <strong>999</strong> (Emergency) or <strong>111</strong> (Non-Emergency NHS).
              For same-day appointments within one hour, please call our practice directly at <strong>+44 20 7946 0958</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderPaymentStep = () => (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-green-100 rounded-lg">
            <CreditCard className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Payment Details</h3>
            <p className="text-sm text-gray-600">Review your appointment and proceed with payment</p>
          </div>
        </div>
        
        <Card className="mb-6 shadow-sm">
          <CardHeader className="bg-gray-50 border-b">
            <CardTitle className="text-lg text-gray-800">Appointment Summary</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Patient:</span>
                  <span className="text-gray-900">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Email:</span>
                  <span className="text-gray-900 text-sm">{formData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Service:</span>
                  <span className="text-gray-900">{selectedAppointmentType?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Doctor:</span>
                  <span className="text-gray-900">Dr. {getSelectedDoctor()?.firstName} {getSelectedDoctor()?.lastName}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Date:</span>
                  <span className="text-gray-900">{formData.appointmentDate?.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Time:</span>
                  <span className="text-gray-900">{formatTimeSlot(formData.appointmentTime)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Duration:</span>
                  <span className="text-gray-900">{selectedAppointmentType?.duration} minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Pharmacy:</span>
                  <span className="text-gray-900 text-sm">{getSelectedPharmacy()?.name}</span>
                </div>
              </div>
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between text-xl font-bold">
                <span className="text-gray-800">Total:</span>
                <span className="text-blue-600">£{selectedAppointmentType?.consultationFee}</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold text-yellow-800">Payment Verification Required</p>
              <p className="text-yellow-700">
                When you click "Pay Now", we'll send a verification code to {formData.email}. 
                You'll need to enter this code to complete your payment securely.
              </p>
            </div>
          </div>
        </div>
        
        <Button 
          onClick={handlePayment}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          size="lg"
        >
          <CreditCard className="w-4 h-4 mr-2" />
          Pay Now - £{selectedAppointmentType?.consultationFee}
        </Button>
      </div>
    </div>
  )

  const renderConfirmation = () => {
    const doctor = getSelectedDoctor()
    const selectedPharmacy = getSelectedPharmacy()
    
    return (
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <div className="p-4 bg-green-100 rounded-full">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>
        </div>
        
        <div>
          <h3 className="text-2xl font-semibold text-green-600 mb-2">
            Appointment Booked Successfully!
          </h3>
          <p className="text-gray-600">
            Your appointment has been confirmed and payment has been processed.
          </p>
        </div>
        
        <Card className="text-left max-w-lg mx-auto shadow-sm">
          <CardHeader className="bg-green-50 border-b">
            <CardTitle className="text-lg text-green-800">Appointment Details</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-3">
            <div className="grid grid-cols-1 gap-3">
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Patient:</span>
                <span className="text-gray-900">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Email:</span>
                <span className="text-gray-900 text-sm">{formData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Service:</span>
                <span className="text-gray-900">{selectedAppointmentType?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Doctor:</span>
                <span className="text-gray-900">Dr. {doctor?.firstName} {doctor?.lastName}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Date:</span>
                <span className="text-gray-900">{formData.appointmentDate?.toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Time:</span>
                <span className="text-gray-900">{formatTimeSlot(formData.appointmentTime)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Pharmacy:</span>
                <span className="text-gray-900 text-sm">{selectedPharmacy?.name}</span>
              </div>
              <div className="flex justify-between pt-2 border-t">
                <span className="font-medium text-gray-700">Status:</span>
                <Badge variant="default" className="bg-green-500">Confirmed</Badge>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Payment:</span>
                <Badge variant="default" className="bg-blue-500">Paid</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
            <div className="text-sm text-left">
              <p className="font-semibold text-blue-800">Next Steps:</p>
              <ul className="text-blue-700 space-y-1 mt-2">
                <li>• You will receive a confirmation email with Google Meet link</li>
                <li>• The doctor has been notified about your appointment</li>
                <li>• Your selected pharmacy has been informed for prescriptions</li>
                <li>• Join the consultation 5 minutes before your appointment time</li>
                <li>• Prepare any questions or medical history you'd like to discuss</li>
              </ul>
            </div>
          </div>
        </div>
        
        <Button onClick={onClose} className="mt-6 bg-blue-600 hover:bg-blue-700" size="lg">
          Close
        </Button>
      </div>
    )
  }

  const getStepDescription = () => {
    switch (currentStep) {
      case 1:
        return "Complete your details, select your service, and choose your appointment date and time with our enhanced calendar system featuring 7-day availability."
      case 2:
        return "Review your appointment details and proceed with secure payment verification."
      case 3:
        return "Your appointment has been successfully booked and confirmed with email notifications sent."
      default:
        return "Book your appointment with our healthcare professionals."
    }
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
          <DialogHeader className="border-b pb-4">
            <DialogTitle className="text-xl font-semibold flex items-center justify-between">
              <span>{currentStep === 3 ? 'Booking Confirmed' : 'Book an Appointment'}</span>
              <div className="flex items-center gap-2 text-sm font-normal">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-medium ${
                  currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>1</div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-medium ${
                  currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>2</div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-medium ${
                  currentStep >= 3 ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>3</div>
              </div>
            </DialogTitle>
            <DialogDescription className="text-muted-foreground mt-2">
              {getStepDescription()}
            </DialogDescription>
          </DialogHeader>
          
          <div className="mt-6">
            <div className="min-h-[600px]">
              {currentStep === 1 && renderBookingForm()}
              {currentStep === 2 && renderPaymentStep()}
              {currentStep === 3 && renderConfirmation()}
            </div>
            
            {currentStep < 3 && (
              <div className="flex justify-between pt-6 border-t mt-6">
                <Button
                  variant="outline"
                  onClick={currentStep === 1 ? onClose : () => setCurrentStep(1)}
                  className="px-6"
                >
                  {currentStep === 1 ? 'Cancel' : (
                    <>
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      Back
                    </>
                  )}
                </Button>
                
                {currentStep === 1 && (
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="px-6 bg-blue-600 hover:bg-blue-700"
                  >
                    {isSubmitting ? 'Processing...' : (
                      <>
                        Continue to Payment
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                )}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Email Verification Modal */}
      <EmailVerificationModal
        isOpen={showVerification}
        onClose={() => setShowVerification(false)}
        onVerify={handlePaymentVerification}
        patientEmail={formData.email}
      />
    </>
  )
}