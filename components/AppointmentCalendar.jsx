'use client'

import React, { useState } from 'react'
import { Calendar } from './ui/calendar'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { CalendarIcon, Clock, AlertCircle, Phone, Info } from 'lucide-react'

export function AppointmentCalendar({ 
  selectedDate, 
  onDateSelect, 
  existingAppointments = [],
  selectedDoctorId,
  className = "" 
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  // Helper function to get the minimum selectable date (tomorrow)
  const getMinDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow
  }

  // Helper function to get the maximum selectable date (3 months from now)
  const getMaxDate = () => {
    const maxDate = new Date()
    maxDate.setMonth(maxDate.getMonth() + 3)
    return maxDate
  }

  // Helper function to check if a date is disabled
  const isDateDisabled = (date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    // Disable past dates (including today)
    if (date <= today) return true
    
    // Check if date is beyond 3 months
    const maxDate = getMaxDate()
    if (date > maxDate) return true
    
    return false
  }

  // Get appointment count for a specific date
  const getAppointmentCount = (date) => {
    const dateString = date.toISOString().split('T')[0]
    let count = existingAppointments.filter(apt => apt.date === dateString).length
    
    // If a specific doctor is selected, only count their appointments
    if (selectedDoctorId) {
      count = existingAppointments.filter(
        apt => apt.date === dateString && apt.doctorId === selectedDoctorId
      ).length
    }
    
    return count
  }

  // Check if a date is fully booked
  const isDateFullyBooked = (date) => {
    const appointmentCount = getAppointmentCount(date)
    // Assuming max 12 appointments per day (increased for 7-day availability)
    return appointmentCount >= 12
  }

  const formatDateForDisplay = (date) => {
    return date.toLocaleDateString('en-GB', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getAvailabilityStatus = (date) => {
    if (isDateDisabled(date)) return null
    
    const appointmentCount = getAppointmentCount(date)
    if (appointmentCount === 0) return { status: 'available', text: 'Available', color: 'emerald', count: 12 }
    if (appointmentCount < 4) return { status: 'good', text: 'Good Availability', color: 'green', count: 12 - appointmentCount }
    if (appointmentCount < 8) return { status: 'limited', text: 'Limited Availability', color: 'yellow', count: 12 - appointmentCount }
    if (appointmentCount < 12) return { status: 'few', text: 'Few Slots Left', color: 'orange', count: 12 - appointmentCount }
    return { status: 'full', text: 'Fully Booked', color: 'red', count: 0 }
  }

  return (
    <Card className={`${className} overflow-hidden`}>
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
        <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
          <div className="p-2 bg-blue-100 rounded-lg">
            <CalendarIcon className="w-5 h-5 text-blue-600" />
          </div>
          Select Appointment Date
        </CardTitle>
        {selectedDate && (
          <div className="mt-3 p-3 bg-white rounded-lg border shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">{formatDateForDisplay(selectedDate)}</p>
                {selectedDate && !isDateDisabled(selectedDate) && (
                  <div className="mt-1 flex items-center gap-2">
                    <Badge 
                      variant="outline" 
                      className={`${
                        getAvailabilityStatus(selectedDate)?.color === 'emerald' ? 'border-emerald-500 text-emerald-700 bg-emerald-50' :
                        getAvailabilityStatus(selectedDate)?.color === 'green' ? 'border-green-500 text-green-700 bg-green-50' :
                        getAvailabilityStatus(selectedDate)?.color === 'yellow' ? 'border-yellow-500 text-yellow-700 bg-yellow-50' :
                        getAvailabilityStatus(selectedDate)?.color === 'orange' ? 'border-orange-500 text-orange-700 bg-orange-50' :
                        'border-red-500 text-red-700 bg-red-50'
                      }`}
                    >
                      {getAvailabilityStatus(selectedDate)?.text}
                    </Badge>
                    <span className="text-sm text-gray-600">
                      {getAvailabilityStatus(selectedDate)?.count} slots available
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-6">
          {/* Calendar */}
          <div className="flex justify-center">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={onDateSelect}
              disabled={isDateDisabled}
              fromDate={getMinDate()}
              toDate={getMaxDate()}
              month={currentMonth}
              onMonthChange={setCurrentMonth}
              className="rounded-lg border shadow-sm bg-white"
              classNames={{
                months: "flex flex-col sm:flex-row gap-4 justify-center",
                month: "space-y-4 w-full",
                caption: "flex justify-center pt-1 relative items-center mb-4",
                caption_label: "text-base font-semibold text-gray-800",
                nav: "flex items-center gap-4",
                nav_button: "h-9 w-9 bg-white border-2 border-gray-200 p-0 opacity-70 hover:opacity-100 hover:bg-blue-50 hover:border-blue-300 rounded-lg transition-all duration-200",
                nav_button_previous: "absolute left-1",
                nav_button_next: "absolute right-1",
                table: "w-full border-collapse space-y-1",
                head_row: "flex justify-between mb-3",
                head_cell: "text-gray-600 rounded-md w-14 font-medium text-sm text-center py-2",
                row: "flex justify-between mt-1",
                cell: "text-center text-sm p-0 relative focus-within:relative focus-within:z-20 w-14 h-14 hover:bg-blue-50 rounded-lg transition-colors",
                day: "h-14 w-14 p-0 font-normal aria-selected:opacity-100 hover:bg-blue-100 rounded-lg transition-all duration-200 flex flex-col items-center justify-center relative",
                day_selected: "bg-blue-600 text-white hover:bg-blue-700 hover:text-white focus:bg-blue-600 focus:text-white rounded-lg shadow-md",
                day_today: "bg-gray-100 text-gray-900 font-semibold border-2 border-blue-300",
                day_outside: "text-gray-400 opacity-50",
                day_disabled: "text-gray-300 opacity-30 cursor-not-allowed hover:bg-transparent",
                day_range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
                day_hidden: "invisible"
              }}
              components={{
                DayContent: ({ date }) => {
                  const appointmentCount = getAppointmentCount(date)
                  const isFullyBooked = isDateFullyBooked(date)
                  const isToday = date.toDateString() === new Date().toDateString()
                  const isSelected = selectedDate?.toDateString() === date.toDateString()
                  
                  return (
                    <div className="relative w-full h-full flex flex-col items-center justify-center">
                      <span className={`text-sm ${isToday ? 'font-bold' : 'font-medium'}`}>
                        {date.getDate()}
                      </span>
                      {appointmentCount > 0 && !isFullyBooked && (
                        <div className={`absolute -bottom-1 flex gap-0.5 ${isSelected ? 'opacity-80' : ''}`}>
                          {Array.from({ length: Math.min(appointmentCount, 3) }).map((_, i) => (
                            <div key={i} className={`w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-blue-400'}`}></div>
                          ))}
                          {appointmentCount > 3 && (
                            <div className={`w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-blue-600'}`}></div>
                          )}
                        </div>
                      )}
                      {isFullyBooked && (
                        <div className={`absolute -bottom-1 w-6 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-red-400'}`}></div>
                      )}
                    </div>
                  )
                }
              }}
            />
          </div>
          
          {/* Availability Legend */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium mb-3 text-gray-800 flex items-center gap-2">
              <Info className="w-4 h-4" />
              Availability Legend
            </h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                  <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                </div>
                <span className="text-gray-700">Some bookings</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-1 bg-red-400 rounded-full"></div>
                <span className="text-gray-700">Fully booked</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gray-100 border-2 border-blue-300 rounded"></div>
                <span className="text-gray-700">Today</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gray-300 rounded opacity-50"></div>
                <span className="text-gray-700">Past dates</span>
              </div>
            </div>
          </div>

          {/* Booking Guidelines */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-800 mb-3 flex items-center gap-2">
              <div className="p-1 bg-blue-100 rounded">
                <CalendarIcon className="w-4 h-4 text-blue-600" />
              </div>
              📅 Booking Guidelines
            </h4>
            <ul className="space-y-2 text-blue-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0"></span>
                <span><strong>Appointments available 7 Days a Week</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0"></span>
                <span><strong>Bookings within one hour require calling the practice</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0"></span>
                <span><strong>Emergency appointments: Call 999 or 111</strong></span>
              </li>
            </ul>
          </div>

          {/* Quick Contact */}
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-800 mb-1">Need immediate assistance?</h4>
                <p className="text-sm text-gray-600">Call our practice for urgent bookings</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Phone className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-800">+44 20 7946 0958</p>
                  <p className="text-xs text-gray-600">Mon-Sun 8AM-8PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}