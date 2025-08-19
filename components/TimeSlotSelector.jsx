'use client'

import React, { useState, useEffect } from 'react'
import { Clock, User, CheckCircle, AlertTriangle } from 'lucide-react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'

export function TimeSlotSelector({ 
  selectedDate, 
  selectedDoctorId, 
  selectedTimeSlot, 
  onTimeSlotSelect,
  existingAppointments = [],
  isLoading = false
}) {
  const [availableSlots, setAvailableSlots] = useState([])

  // Enhanced doctor schedules for 7-day availability
  const defaultDoctorSchedules = {
    'doc-1': {
      monday: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'],
      tuesday: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'],
      wednesday: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'],
      thursday: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'],
      friday: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'],
      saturday: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00'],
      sunday: ['10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30']
    },
    'doc-2': {
      monday: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'],
      tuesday: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'],
      wednesday: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'],
      thursday: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'],
      friday: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'],
      saturday: ['10:00', '10:30', '11:00', '11:30', '15:00', '15:30', '16:00'],
      sunday: ['10:00', '10:30', '11:00', '11:30', '15:00', '15:30']
    },
    'doc-3': {
      monday: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00'],
      tuesday: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00'],
      wednesday: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00'],
      thursday: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00'],
      friday: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '13:30', '14:00', '14:30', '15:00', '15:30'],
      saturday: ['09:00', '09:30', '10:00', '10:30', '11:00', '15:00', '15:30'],
      sunday: ['10:00', '10:30', '11:00', '15:00', '15:30']
    }
  }

  useEffect(() => {
    if (selectedDate && selectedDoctorId) {
      generateAvailableSlots()
    }
  }, [selectedDate, selectedDoctorId, existingAppointments])

  const generateAvailableSlots = () => {
    if (!selectedDate || !selectedDoctorId) {
      setAvailableSlots([])
      return
    }

    const date = new Date(selectedDate)
    const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'lowercase' })
    const dateString = date.toISOString().split('T')[0]
    
    // Get doctor's schedule for this day
    const schedule = defaultDoctorSchedules[selectedDoctorId]
    if (!schedule || !schedule[dayOfWeek]) {
      setAvailableSlots([])
      return
    }

    const daySlots = schedule[dayOfWeek]
    
    // Filter out already booked slots
    const bookedSlotsForDate = existingAppointments
      .filter(apt => apt.date === dateString && apt.doctorId === selectedDoctorId)
      .map(apt => apt.time)

    // Filter out past time slots for today and within 1 hour
    const now = new Date()
    const isToday = dateString === now.toISOString().split('T')[0]
    const oneHourFromNow = new Date(now.getTime() + 60 * 60 * 1000)
    const oneHourFromNowTime = oneHourFromNow.toTimeString().substring(0, 5)

    const availableSlots = daySlots
      .filter(slot => !bookedSlotsForDate.includes(slot))
      .filter(slot => !isToday || slot > oneHourFromNowTime) // Changed from current time to 1 hour from now
      .map(slot => ({
        time: slot,
        available: true,
        label: formatTimeSlot(slot),
        withinOneHour: isToday && slot <= oneHourFromNowTime
      }))

    setAvailableSlots(availableSlots)
  }

  const formatTimeSlot = (time) => {
    const [hours, minutes] = time.split(':')
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour
    return `${displayHour}:${minutes} ${ampm}`
  }

  const getTimeSlotPeriod = (time) => {
    const hour = parseInt(time.split(':')[0])
    if (hour < 12) return 'morning'
    if (hour < 17) return 'afternoon'
    return 'evening'
  }

  const groupSlotsByPeriod = () => {
    const groups = {
      morning: availableSlots.filter(slot => getTimeSlotPeriod(slot.time) === 'morning'),
      afternoon: availableSlots.filter(slot => getTimeSlotPeriod(slot.time) === 'afternoon'),
      evening: availableSlots.filter(slot => getTimeSlotPeriod(slot.time) === 'evening')
    }
    
    return Object.entries(groups).filter(([, slots]) => slots.length > 0)
  }

  const getPeriodLabel = (period) => {
    switch (period) {
      case 'morning': return 'Morning (Before 12 PM)'
      case 'afternoon': return 'Afternoon (12 PM - 5 PM)'
      case 'evening': return 'Evening (After 5 PM)'
      default: return period
    }
  }

  const getPeriodIcon = (period) => {
    switch (period) {
      case 'morning': return '🌅'
      case 'afternoon': return '☀️'
      case 'evening': return '🌆'
      default: return '🕒'
    }
  }

  if (!selectedDate) {
    return (
      <Card className="h-full">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
          <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            Available Time Slots
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 text-center flex items-center justify-center min-h-[300px]">
          <div className="space-y-3">
            <div className="p-4 bg-gray-100 rounded-full w-fit mx-auto">
              <Clock className="w-8 h-8 text-gray-400" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">Select a Date First</h4>
              <p className="text-gray-600 text-sm">Choose your preferred appointment date to view available time slots</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!selectedDoctorId) {
    return (
      <Card className="h-full">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
          <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            Available Time Slots
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 text-center flex items-center justify-center min-h-[300px]">
          <div className="space-y-3">
            <div className="p-4 bg-gray-100 rounded-full w-fit mx-auto">
              <User className="w-8 h-8 text-gray-400" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">Select a Service First</h4>
              <p className="text-gray-600 text-sm">Choose your preferred service to view available time slots</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (isLoading) {
    return (
      <Card className="h-full">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
          <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            Available Time Slots
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="space-y-3">
                <div className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></div>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3, 4, 5, 6].map(j => (
                    <div key={j} className="h-10 bg-gray-200 rounded animate-pulse"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (availableSlots.length === 0) {
    const selectedDateObj = new Date(selectedDate)
    const dayName = selectedDateObj.toLocaleDateString('en-US', { weekday: 'long' })
    const formattedDate = selectedDateObj.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
    
    return (
      <Card className="h-full">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
          <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            Available Time Slots
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8 flex items-center justify-center min-h-[300px]">
          <div className="space-y-4">
            <div className="p-4 bg-orange-100 rounded-full w-fit mx-auto">
              <AlertTriangle className="w-12 h-12 text-orange-600" />
            </div>
            <div>
              <h4 className="text-lg font-medium mb-2 text-gray-900">No Available Slots</h4>
              <p className="text-gray-600 mb-4">
                No time slots are available for {formattedDate}.
              </p>
            </div>
            <div className="space-y-2 text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
              <p className="flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" />
                <strong>For urgent bookings within one hour, please call:</strong>
              </p>
              <p className="text-lg font-semibold text-blue-600">+44 20 7946 0958</p>
              <p>💡 Try selecting a different date or check back later</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const slotGroups = groupSlotsByPeriod()

  return (
    <Card className="h-full">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
        <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Clock className="w-5 h-5 text-blue-600" />
          </div>
          Available Time Slots
        </CardTitle>
        <div className="mt-2">
          <p className="text-sm text-gray-600">
            {new Date(selectedDate).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
          <Badge variant="outline" className="mt-1 border-green-500 text-green-700 bg-green-50">
            {availableSlots.length} slots available
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {slotGroups.map(([period, slots]) => (
          <div key={period}>
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium flex items-center gap-2 text-gray-800">
                <span className="text-lg">{getPeriodIcon(period)}</span>
                {getPeriodLabel(period)}
              </h4>
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                {slots.length} available
              </Badge>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {slots.map(slot => (
                <Button
                  key={slot.time}
                  variant={selectedTimeSlot === slot.time ? "default" : "outline"}
                  size="sm"
                  onClick={() => onTimeSlotSelect(slot.time)}
                  className={`h-12 text-sm font-medium transition-all duration-200 ${
                    selectedTimeSlot === slot.time 
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md transform scale-105' 
                      : 'hover:bg-blue-50 hover:border-blue-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <span>{slot.label}</span>
                    {selectedTimeSlot === slot.time && (
                      <CheckCircle className="w-3 h-3 mt-0.5" />
                    )}
                  </div>
                </Button>
              ))}
            </div>
          </div>
        ))}

        {selectedTimeSlot && (
          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-blue-800">Selected Appointment Time</h4>
                <p className="text-blue-700">
                  <strong>{formatTimeSlot(selectedTimeSlot)}</strong> on {new Date(selectedDate).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-gradient-to-r from-gray-50 to-blue-50 border rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-gray-700">
              <p className="font-medium text-gray-800 mb-1">Important Information:</p>
              <ul className="space-y-1">
                <li>• Each appointment is 30 minutes</li>
                <li>• Please arrive 5 minutes early</li>
                <li>• For bookings within one hour, call <strong>+44 20 7946 0958</strong></li>
                <li>• 24-hour notice required for cancellations</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}