import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Eye, 
  Edit, 
  Calendar, 
  Users, 
  User, 
  Star, 
  Info, 
  Building,
  Mail,
  Phone,
  FileText,
  GraduationCap,
  Stethoscope,
  Languages,
  Clock,
  MapPin,
  CreditCard,
  Activity,
  Settings
} from 'lucide-react';
import { Doctor } from './types';

interface ViewDoctorModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctor?: Doctor;
  onEdit: () => void;
}

export function ViewDoctorModal({ isOpen, onClose, doctor, onEdit }: ViewDoctorModalProps) {
  if (!doctor) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Enhanced Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 -m-6 mb-8 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
              <Eye className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-2xl mb-2">Doctor Profile</DialogTitle>
              <DialogDescription className="text-blue-100 text-lg">
                Complete information for "{doctor.name}"
              </DialogDescription>
            </div>
            <div className="flex gap-2">
              <Badge className="bg-white/20 text-white border-white/30" variant="outline">
                {doctor.status}
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30" variant="outline">
                ID: {doctor.id}
              </Badge>
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto min-h-0 pb-4">
          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4 h-auto p-1">
              <TabsTrigger value="overview" className="flex flex-col gap-1 py-4">
                <User className="w-5 h-5" />
                <span className="text-sm font-medium">Overview</span>
              </TabsTrigger>
              <TabsTrigger value="professional" className="flex flex-col gap-1 py-4">
                <Stethoscope className="w-5 h-5" />
                <span className="text-sm font-medium">Professional</span>
              </TabsTrigger>
              <TabsTrigger value="practice" className="flex flex-col gap-1 py-4">
                <Building className="w-5 h-5" />
                <span className="text-sm font-medium">Practice</span>
              </TabsTrigger>
              <TabsTrigger value="analytics" className="flex flex-col gap-1 py-4">
                <Activity className="w-5 h-5" />
                <span className="text-sm font-medium">Analytics</span>
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-8">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                  <h3 className="text-xl font-semibold mb-2">Doctor Overview</h3>
                  <p className="text-muted-foreground">Essential information and profile summary</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Profile Card */}
                  <div className="lg:col-span-1">
                    <Card className="overflow-hidden">
                      <div className="relative">
                        <div className="w-full h-32 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                        <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
                          <Avatar className="w-24 h-24 border-4 border-white">
                            <AvatarImage 
                              src={doctor.profileImage} 
                              alt={doctor.name} 
                            />
                            <AvatarFallback className="text-lg">
                              {doctor.name.split(' ').map((n: string) => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                      <CardContent className="pt-16 pb-6 text-center">
                        <h3 className="text-lg font-semibold mb-1">{doctor.name}</h3>
                        <p className="text-sm text-muted-foreground mb-4">{doctor.title}</p>
                        
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="text-center">
                            <p className="text-2xl font-bold text-blue-600">{doctor.totalAppointments || 0}</p>
                            <p className="text-xs text-muted-foreground">Total Appointments</p>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <p className="text-2xl font-bold text-yellow-600">{doctor.patientRating || 0}</p>
                            </div>
                            <p className="text-xs text-muted-foreground">Patient Rating</p>
                          </div>
                        </div>
                        
                        <Badge variant={doctor.status === 'Active' ? 'default' : 'secondary'} className="mb-4">
                          {doctor.status}
                        </Badge>

                        <div className="space-y-2">
                          <Button 
                            className="w-full" 
                            size="sm" 
                            onClick={onEdit}
                          >
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Profile
                          </Button>
                          <Button variant="outline" className="w-full" size="sm">
                            <Calendar className="w-4 h-4 mr-2" />
                            View Schedule
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Basic Information */}
                  <div className="lg:col-span-2 space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <FileText className="w-5 h-5" />
                          Basic Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                              <p className="font-medium">{doctor.name}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">Professional Title</p>
                              <p className="font-medium">{doctor.title}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">Experience</p>
                              <p className="font-medium">{doctor.experience}</p>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">Status</p>
                              <Badge variant={doctor.status === 'Active' ? 'default' : 'secondary'}>
                                {doctor.status}
                              </Badge>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">Join Date</p>
                              <p className="font-medium">{doctor.joinDate || 'Not provided'}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">Consultation Fee</p>
                              <p className="font-medium">£{doctor.consultationFee || 'Not set'}</p>
                            </div>
                          </div>
                        </div>
                        
                        {doctor.bio && (
                          <div className="mt-6">
                            <p className="text-sm text-muted-foreground mb-2">Biography</p>
                            <p className="text-sm leading-relaxed">{doctor.bio}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Mail className="w-5 h-5" />
                          Contact Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="flex items-center gap-2">
                              <Mail className="w-4 h-4 text-muted-foreground" />
                              <div>
                                <p className="text-sm text-muted-foreground">Email</p>
                                <p className="font-medium">{doctor.email}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-muted-foreground" />
                              <div>
                                <p className="text-sm text-muted-foreground">Phone</p>
                                <p className="font-medium">{doctor.phone || 'Not provided'}</p>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-muted-foreground" />
                              <div>
                                <p className="text-sm text-muted-foreground">Room</p>
                                <p className="font-medium">{doctor.room || 'Not assigned'}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-muted-foreground" />
                              <div>
                                <p className="text-sm text-muted-foreground">Emergency Contact</p>
                                <p className="font-medium">{doctor.emergencyContact || 'Not provided'}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Professional Details Tab */}
            <TabsContent value="professional" className="space-y-8">
              <div className="max-w-4xl mx-auto space-y-8">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Professional Details</h3>
                  <p className="text-muted-foreground">Qualifications, specializations, and expertise</p>
                </div>

                {/* Qualifications */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <GraduationCap className="w-5 h-5" />
                      Qualifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {doctor.qualifications && doctor.qualifications.length > 0 ? (
                      <div className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                          Professional qualifications and certifications
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {doctor.qualifications.map((qual: string, index: number) => (
                            <Badge key={index} variant="secondary" className="px-3 py-1">
                              {qual}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No qualifications listed</p>
                    )}
                  </CardContent>
                </Card>

                {/* Specializations */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Stethoscope className="w-5 h-5" />
                      Specializations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {doctor.specializations && doctor.specializations.length > 0 ? (
                      <div className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                          Medical specializations and areas of expertise
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {doctor.specializations.map((spec: string, index: number) => (
                            <Badge key={index} variant="default" className="px-3 py-1">
                              {spec}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No specializations listed</p>
                    )}
                  </CardContent>
                </Card>

                {/* Languages */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Languages className="w-5 h-5" />
                      Languages
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {doctor.languages && doctor.languages.length > 0 ? (
                      <div className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                          Languages spoken for patient communication
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {doctor.languages.map((lang: string, index: number) => (
                            <Badge key={index} variant="outline" className="px-3 py-1">
                              {lang}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No languages listed</p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Practice Details Tab */}
            <TabsContent value="practice" className="space-y-8">
              <div className="max-w-4xl mx-auto space-y-8">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Practice Details</h3>
                  <p className="text-muted-foreground">Practice-specific information and settings</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Building className="w-5 h-5" />
                        Practice Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">License Number</span>
                        <span className="font-medium">{doctor.licenseNumber || 'Not provided'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Room/Office</span>
                        <span className="font-medium">{doctor.room || 'Not assigned'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Join Date</span>
                        <span className="font-medium">{doctor.joinDate || 'Not provided'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Current Status</span>
                        <Badge variant={doctor.status === 'Active' ? 'default' : 'secondary'}>
                          {doctor.status}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CreditCard className="w-5 h-5" />
                        Financial Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Consultation Fee</span>
                        <span className="font-medium text-lg">£{doctor.consultationFee || 'Not set'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Total Appointments</span>
                        <span className="font-medium">{doctor.totalAppointments || 0}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Patient Rating</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{doctor.patientRating || 0}/5</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Availability Schedule */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      Availability Schedule
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {doctor.availability ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {Object.entries(doctor.availability).map(([day, schedule]) => (
                          <div key={day} className="p-3 border rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-medium capitalize">{day}</span>
                              <Badge variant={schedule.available ? 'default' : 'secondary'}>
                                {schedule.available ? 'Available' : 'Unavailable'}
                              </Badge>
                            </div>
                            {schedule.available && (
                              <p className="text-sm text-muted-foreground">
                                {schedule.start} - {schedule.end}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No availability schedule set</p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-8">
              <div className="max-w-4xl mx-auto space-y-8">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Performance Analytics</h3>
                  <p className="text-muted-foreground">Statistics and performance metrics</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <Users className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                      <p className="text-2xl font-bold">{doctor.totalAppointments || 0}</p>
                      <p className="text-sm text-muted-foreground">Total Appointments</p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6 text-center">
                      <Star className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                      <p className="text-2xl font-bold">{doctor.patientRating || 0}</p>
                      <p className="text-sm text-muted-foreground">Patient Rating</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <Calendar className="w-8 h-8 mx-auto mb-2 text-green-600" />
                      <p className="text-2xl font-bold">
                        {doctor.availability ? 
                          Object.values(doctor.availability).filter(schedule => schedule.available).length : 0}
                      </p>
                      <p className="text-sm text-muted-foreground">Available Days</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <Activity className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                      <p className="text-2xl font-bold">{doctor.status === 'Active' ? '100%' : '0%'}</p>
                      <p className="text-sm text-muted-foreground">Active Status</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Button 
                        className="w-full justify-start"
                        onClick={onEdit}
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Doctor Profile
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Calendar className="w-4 h-4 mr-2" />
                        Manage Schedule
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Users className="w-4 h-4 mr-2" />
                        View Patient List
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Status Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Info className="w-5 h-5" />
                      Status Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Current Status</span>
                          <Badge variant={doctor.status === 'Active' ? 'default' : 'secondary'}>
                            {doctor.status}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Available Today</span>
                          <Badge variant={doctor.status === 'Active' ? 'default' : 'secondary'}>
                            {doctor.status === 'Active' ? 'Yes' : 'No'}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Profile Complete</span>
                          <Badge variant="default">
                            {doctor.bio && doctor.qualifications?.length && doctor.specializations?.length ? 'Yes' : 'Partial'}
                          </Badge>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Last Updated</span>
                          <span className="text-sm font-medium">Today</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Account Created</span>
                          <span className="text-sm font-medium">{doctor.joinDate || 'Unknown'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Profile Views</span>
                          <span className="text-sm font-medium">145</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <DialogFooter className="flex-shrink-0 pt-6 border-t bg-gray-50 -m-6 mt-4 p-6 gap-3">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={onEdit} className="bg-blue-600 hover:bg-blue-700">
            <Edit className="w-4 h-4 mr-2" />
            Edit Doctor
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}