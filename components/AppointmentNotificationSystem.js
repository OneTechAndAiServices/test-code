'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { toast } from 'sonner'

const AppointmentNotificationContext = createContext()

export function useAppointmentNotifications() {
  const context = useContext(AppointmentNotificationContext)
  if (!context) {
    throw new Error('useAppointmentNotifications must be used within AppointmentNotificationProvider')
  }
  return context
}

export function AppointmentNotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([])

  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      ...notification
    }
    
    setNotifications(prev => [...prev, newNotification])
    
    // Show toast notification
    switch (notification.type) {
      case 'new_booking':
        toast.success('New Appointment Booked!', {
          description: notification.message
        })
        break
      case 'appointment_updated':
        toast.info('Appointment Updated', {
          description: notification.message
        })
        break
      case 'appointment_cancelled':
        toast.error('Appointment Cancelled', {
          description: notification.message
        })
        break
      case 'reminder':
        toast.info('Reminder', {
          description: notification.message
        })
        break
      default:
        toast(notification.message)
    }
  }

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId 
          ? { ...notif, read: true }
          : notif
      )
    )
  }

  const getUnreadCount = () => {
    return notifications.filter(notif => !notif.read).length
  }

  const value = {
    notifications,
    addNotification,
    markAsRead,
    getUnreadCount
  }

  return (
    <AppointmentNotificationContext.Provider value={value}>
      {children}
    </AppointmentNotificationContext.Provider>
  )
}

// Appointment status change handler
export function useAppointmentStatusManager() {
  const { addNotification } = useAppointmentNotifications()

  const handleStatusChange = (appointment, newStatus, oldStatus) => {
    let message = ''
    let type = 'appointment_updated'

    switch (newStatus) {
      case 'Confirmed':
        message = `Appointment confirmed for ${appointment.patientName} on ${new Date(appointment.date).toLocaleDateString()}`
        break
      case 'Completed':
        message = `Appointment completed for ${appointment.patientName}`
        break
      case 'Cancelled':
        message = `Appointment cancelled for ${appointment.patientName} on ${new Date(appointment.date).toLocaleDateString()}`
        type = 'appointment_cancelled'
        break
      case 'No Show':
        message = `Patient ${appointment.patientName} did not show for appointment`
        break
      case 'Rescheduled':
        message = `Appointment rescheduled for ${appointment.patientName}`
        break
      default:
        message = `Appointment status updated to ${newStatus} for ${appointment.patientName}`
    }

    addNotification({
      type,
      message,
      appointmentId: appointment.id,
      patientName: appointment.patientName,
      doctorId: appointment.doctorId
    })
  }

  return { handleStatusChange }
}