import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Dialog } from './ui/dialog';
import { Separator } from './ui/separator';
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Settings,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Save,
  Eye,
  TrendingUp,
  Clock,
  UserCheck,
  Newspaper,
  Star,
  Megaphone,
  PlayCircle,
  StopCircle,
  Stethoscope,
  Settings2,
  Scale,
  Shield,
  Phone,
  Mail,
  ClipboardList,
  MapPin,
  Globe,
  Palette,
  AlertTriangle,
  CheckCircle,
  Image as ImageIcon,
  Sliders,
  Upload
} from 'lucide-react';

import { DoctorManagement } from './admin/DoctorManagement';
import { ServicesManagement } from './admin/ServicesManagement';
import { AppointmentTypesManagement } from './admin/AppointmentTypesManagement';
import { CreateArticleModal } from './admin/CreateArticleModal';
import { EditArticleModal } from './admin/EditArticleModal';
import { ViewArticleModal } from './admin/ViewArticleModal';
import { AddTickerMessageModal } from './admin/AddTickerMessageModal';
import { EditTickerMessageModal } from './admin/EditTickerMessageModal';
import { BrandingUploadModal } from './admin/BrandingUploadModal';
import { LegalDocumentsModal } from './admin/LegalDocumentsModal';
import { NewAppointmentModal } from './admin/NewAppointmentModal';
import { ViewAppointmentModal } from './admin/ViewAppointmentModal';
import { EditAppointmentModal } from './admin/EditAppointmentModal';
import { AdminPanelProps, NewsArticle, TickerItem, Banner, Appointment } from './admin/types';
import { calculateStats, getStatusBadgeVariant } from './admin/helpers';

export function AdminPanel({ 
  doctors, 
  setDoctors, 
  appointments, 
  setAppointments, 
  appointmentTypes, 
  setAppointmentTypes, 
  brandingAssets, 
  setBrandingAssets, 
  legalDocuments, 
  setLegalDocuments,
  services,
  setServices,
  newsArticles,
  setNewsArticles,
  tickerItems,
  setTickerItems,
  tickerSettings,
  setTickerSettings,
  siteContent,
  setSiteContent,
  onLogout 
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [editMode, setEditMode] = useState<{ [key: string]: boolean }>({});
  const [showCreateArticleModal, setShowCreateArticleModal] = useState(false);
  const [showEditArticleModal, setShowEditArticleModal] = useState(false);
  const [showViewArticleModal, setShowViewArticleModal] = useState(false);
  const [showAddTickerMessageModal, setShowAddTickerMessageModal] = useState(false);
  const [showEditTickerMessageModal, setShowEditTickerMessageModal] = useState(false);
  const [showBrandingUploadModal, setShowBrandingUploadModal] = useState(false);
  const [showLegalDocumentsModal, setShowLegalDocumentsModal] = useState(false);
  const [showNewAppointmentModal, setShowNewAppointmentModal] = useState(false);
  const [showViewAppointmentModal, setShowViewAppointmentModal] = useState(false);
  const [showEditAppointmentModal, setShowEditAppointmentModal] = useState(false);
  const [brandingUploadType, setBrandingUploadType] = useState<'logo' | 'favicon' | 'heroBanners' | 'aboutBanners' | 'servicesBanners' | 'contactBanners'>('logo');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [selectedTickerItem, setSelectedTickerItem] = useState<TickerItem | null>(null);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const stats = calculateStats(doctors, newsArticles, tickerItems);

  const toggleEditMode = (section: string) => {
    setEditMode(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const saveContent = (section: string) => {
    setEditMode(prev => ({ ...prev, [section]: false }));
    alert(`${section} content saved successfully!`);
  };

  const getStatusBadge = (status: string) => {
    return <Badge variant={getStatusBadgeVariant(status)}>{status}</Badge>;
  };

  const handleEditArticle = (article: NewsArticle) => {
    setSelectedArticle(article);
    setShowEditArticleModal(true);
  };

  const handleViewArticle = (article: NewsArticle) => {
    setSelectedArticle(article);
    setShowViewArticleModal(true);
  };

  const handleEditFromView = () => {
    setShowViewArticleModal(false);
    setShowEditArticleModal(true);
  };

  const handlePublishArticle = (articleId: number) => {
    const updatedArticles = newsArticles.map(article => 
      article.id === articleId 
        ? { ...article, status: 'Published' }
        : article
    );
    setNewsArticles(updatedArticles);
    
    const article = newsArticles.find(a => a.id === articleId);
    if (article) {
      setTimeout(() => {
        alert(`✅ "${article.title}" has been published successfully!`);
      }, 300);
    }
  };

  const handleDeleteArticle = (articleId: number) => {
    const article = newsArticles.find(a => a.id === articleId);
    if (article && confirm(`Are you sure you want to delete this article?\n\n"${article.title}"`)) {
      const updatedArticles = newsArticles.filter(article => article.id !== articleId);
      setNewsArticles(updatedArticles);
      
      setTimeout(() => {
        alert('✅ Article has been deleted!');
      }, 300);
    }
  };

  const handleEditTickerItem = (item: TickerItem) => {
    setSelectedTickerItem(item);
    setShowEditTickerMessageModal(true);
  };

  const handleToggleTickerItem = (itemId: number) => {
    const updatedItems = tickerItems.map(item => 
      item.id === itemId 
        ? { ...item, isActive: !item.isActive }
        : item
    );
    setTickerItems(updatedItems);
    
    const item = tickerItems.find(i => i.id === itemId);
    if (item) {
      const statusText = item.isActive ? 'deactivated' : 'activated';
      setTimeout(() => {
        alert(`✅ Ticker message has been ${statusText}!`);
      }, 300);
    }
  };

  const handleDeleteTickerItem = (itemId: number) => {
    const item = tickerItems.find(i => i.id === itemId);
    if (item && confirm(`Are you sure you want to delete this ticker message?\n\n"${item.message}"`)) {
      const updatedItems = tickerItems.filter(item => item.id !== itemId);
      setTickerItems(updatedItems);
      
      setTimeout(() => {
        alert('✅ Ticker message has been deleted!');
      }, 300);
    }
  };

  const handleBrandingUpload = (type: 'logo' | 'favicon' | 'heroBanners' | 'aboutBanners' | 'servicesBanners' | 'contactBanners') => {
    setBrandingUploadType(type);
    setShowBrandingUploadModal(true);
  };

  const handleViewAppointment = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setShowViewAppointmentModal(true);
  };

  const handleEditAppointment = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setShowEditAppointmentModal(true);
  };

  const handleEditFromViewAppointment = () => {
    setShowViewAppointmentModal(false);
    setShowEditAppointmentModal(true);
  };

  const getActiveBanner = (banners: Banner[]) => {
    return banners.find(banner => banner.isActive) || banners[0];
  };

  // Banner Management Section Component
  const BannerManagementSection = ({ 
    bannerKey, 
    title, 
    description, 
    activeBanner, 
    banners, 
    onManage, 
    colorTheme 
  }: {
    bannerKey: string;
    title: string;
    description: string;
    activeBanner: any;
    banners: any[];
    onManage: () => void;
    colorTheme: 'blue' | 'green' | 'purple' | 'orange';
  }) => {
    const colorClasses = {
      blue: {
        bg: 'bg-blue-50',
        border: 'border-blue-200',
        accent: 'bg-blue-100',
        text: 'text-blue-700',
        button: 'bg-blue-600 hover:bg-blue-700'
      },
      green: {
        bg: 'bg-green-50',
        border: 'border-green-200',
        accent: 'bg-green-100',
        text: 'text-green-700',
        button: 'bg-green-600 hover:bg-green-700'
      },
      purple: {
        bg: 'bg-purple-50',
        border: 'border-purple-200',
        accent: 'bg-purple-100',
        text: 'text-purple-700',
        button: 'bg-purple-600 hover:bg-purple-700'
      },
      orange: {
        bg: 'bg-orange-50',
        border: 'border-orange-200',
        accent: 'bg-orange-100',
        text: 'text-orange-700',
        button: 'bg-orange-600 hover:bg-orange-700'
      }
    };

    const colors = colorClasses[colorTheme];

    return (
      <div className="space-y-8">
        <div className="text-center">
          <h4 className="text-xl font-semibold mb-2">{title}</h4>
          <p className="text-muted-foreground">{description}</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className={`${colors.bg} ${colors.border} overflow-hidden hover:shadow-xl transition-all duration-300`}>
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-lg">Current Active Banner</CardTitle>
              <CardDescription>This banner is currently displayed to website visitors</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Large Banner Preview */}
              <div className="relative">
                <div className="aspect-[16/9] relative overflow-hidden rounded-xl border-2 border-gray-200 shadow-lg">
                  <img 
                    src={activeBanner.url} 
                    alt={activeBanner.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={`${colors.accent} ${colors.text} border-0 px-3 py-1 font-medium`}>
                      ✓ Currently Active
                    </Badge>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                    <p className="text-white font-medium text-lg">{activeBanner.name}</p>
                    <p className="text-white/80 text-sm">
                      Uploaded: {new Date(activeBanner.uploadDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Banner Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="text-center p-6 bg-white border-gray-200">
                  <div className={`w-12 h-12 ${colors.accent} rounded-full flex items-center justify-center mx-auto mb-3`}>
                    <ImageIcon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <p className="font-medium mb-1">{banners.length}</p>
                  <p className="text-sm text-muted-foreground">Total Banners</p>
                </Card>

                <Card className="text-center p-6 bg-white border-gray-200">
                  <div className={`w-12 h-12 ${colors.accent} rounded-full flex items-center justify-center mx-auto mb-3`}>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <p className="font-medium mb-1">Live</p>
                  <p className="text-sm text-muted-foreground">Status</p>
                </Card>

                <Card className="text-center p-6 bg-white border-gray-200">
                  <div className={`w-12 h-12 ${colors.accent} rounded-full flex items-center justify-center mx-auto mb-3`}>
                    <Settings2 className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <p className="font-medium mb-1">Ready</p>
                  <p className="text-sm text-muted-foreground">Management</p>
                </Card>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={onManage}
                  className={`flex-1 ${colors.button} text-white`}
                  size="lg"
                >
                  <Settings2 className="w-5 h-5 mr-2" />
                  Manage All {title}
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  className="flex-1"
                >
                  <Eye className="w-5 h-5 mr-2" />
                  Preview on Website
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPatients.toLocaleString()}</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
              +12% from last month
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Today's Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.appointmentsToday}</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <Clock className="w-3 h-3 mr-1" />
              8 completed, 16 upcoming
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.appointmentsWeek}</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <Calendar className="w-3 h-3 mr-1" />
              +8% from last week
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Doctors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalDoctors}</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <UserCheck className="w-3 h-3 mr-1" />
              All available today
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Appointments</CardTitle>
            <CardDescription>Latest appointment bookings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {appointments.slice(0, 4).map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <p className="font-medium">{appointment.patient}</p>
                    <p className="text-sm text-muted-foreground">{appointment.doctor}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{appointment.date} at {appointment.time}</p>
                    {getStatusBadge(appointment.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" onClick={() => setActiveTab('doctors')}>
                <Users className="w-4 h-4 mr-2" />
                Manage Doctors
              </Button>
              <Button variant="outline" onClick={() => setActiveTab('appointments')}>
                <Calendar className="w-4 h-4 mr-2" />
                View Appointments
              </Button>
              <Button variant="outline" onClick={() => setActiveTab('content')}>
                <FileText className="w-4 h-4 mr-2" />
                Edit Content
              </Button>
              <Button variant="outline" onClick={() => setActiveTab('news')}>
                <Newspaper className="w-4 h-4 mr-2" />
                Manage News
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Appointment Management</h2>
          <p className="text-muted-foreground">View and manage patient appointments</p>
        </div>
        <Button onClick={() => setShowNewAppointmentModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Appointment
        </Button>
      </div>

      {/* Appointment Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{appointments.length}</div>
            <p className="text-sm text-muted-foreground">Total Appointments</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {appointments.filter(apt => apt.status === 'Confirmed').length}
            </div>
            <p className="text-sm text-muted-foreground">Confirmed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {appointments.filter(apt => apt.status === 'Pending').length}
            </div>
            <p className="text-sm text-muted-foreground">Pending</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {appointments.filter(apt => apt.date === new Date().toISOString().split('T')[0]).length}
            </div>
            <p className="text-sm text-muted-foreground">Today</p>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Recent Appointments</CardTitle>
          <CardDescription>Latest appointment bookings and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {appointments.map((appointment) => (
                <TableRow key={appointment.id}>
                  <TableCell className="font-medium">{appointment.patient}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Phone className="w-3 h-3 mr-1" />
                        {appointment.patientPhone}
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Mail className="w-3 h-3 mr-1" />
                        {appointment.patientEmail}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{appointment.doctor}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div>{appointment.date}</div>
                      <div className="text-sm text-muted-foreground">{appointment.time} ({appointment.duration}min)</div>
                    </div>
                  </TableCell>
                  <TableCell>{appointment.type}</TableCell>
                  <TableCell>{getStatusBadge(appointment.status)}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEditAppointment(appointment)}
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleViewAppointment(appointment)}
                      >
                        <Eye className="w-3 h-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  const renderContent = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Content Management</h2>
          <p className="text-muted-foreground">Manage your website content and branding</p>
        </div>
      </div>

      <Tabs defaultValue="site-info" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="site-info">Site Information</TabsTrigger>
          <TabsTrigger value="branding">Branding & Assets</TabsTrigger>
          <TabsTrigger value="legal">Legal Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="site-info" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Practice Information</CardTitle>
                  <CardDescription>Basic information about your practice</CardDescription>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => toggleEditMode('practice-info')}
                >
                  {editMode['practice-info'] ? <Save className="w-4 h-4 mr-2" /> : <Edit className="w-4 h-4 mr-2" />}
                  {editMode['practice-info'] ? 'Save' : 'Edit'}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="practice-name">Practice Name</Label>
                  {editMode['practice-info'] ? (
                    <Input
                      id="practice-name"
                      value={siteContent.practiceName}
                      onChange={(e) => setSiteContent({...siteContent, practiceName: e.target.value})}
                    />
                  ) : (
                    <div className="p-2 bg-gray-50 rounded border">{siteContent.practiceName}</div>
                  )}
                </div>
                <div>
                  <Label htmlFor="tagline">Tagline</Label>
                  {editMode['practice-info'] ? (
                    <Input
                      id="tagline"
                      value={siteContent.tagline}
                      onChange={(e) => setSiteContent({...siteContent, tagline: e.target.value})}
                    />
                  ) : (
                    <div className="p-2 bg-gray-50 rounded border">{siteContent.tagline}</div>
                  )}
                </div>
              </div>
              <div>
                <Label htmlFor="hero-title">Hero Title</Label>
                {editMode['practice-info'] ? (
                  <Input
                    id="hero-title"
                    value={siteContent.heroTitle}
                    onChange={(e) => setSiteContent({...siteContent, heroTitle: e.target.value})}
                  />
                ) : (
                  <div className="p-2 bg-gray-50 rounded border">{siteContent.heroTitle}</div>
                )}
              </div>
              <div>
                <Label htmlFor="hero-subtitle">Hero Subtitle</Label>
                {editMode['practice-info'] ? (
                  <Textarea
                    id="hero-subtitle"
                    value={siteContent.heroSubtitle}
                    onChange={(e) => setSiteContent({...siteContent, heroSubtitle: e.target.value})}
                    rows={3}
                  />
                ) : (
                  <div className="p-2 bg-gray-50 rounded border">{siteContent.heroSubtitle}</div>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  {editMode['practice-info'] ? (
                    <Input
                      id="phone"
                      value={siteContent.phone}
                      onChange={(e) => setSiteContent({...siteContent, phone: e.target.value})}
                    />
                  ) : (
                    <div className="p-2 bg-gray-50 rounded border">{siteContent.phone}</div>
                  )}
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  {editMode['practice-info'] ? (
                    <Input
                      id="email"
                      value={siteContent.email}
                      onChange={(e) => setSiteContent({...siteContent, email: e.target.value})}
                    />
                  ) : (
                    <div className="p-2 bg-gray-50 rounded border">{siteContent.email}</div>
                  )}
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                {editMode['practice-info'] ? (
                  <Textarea
                    id="address"
                    value={siteContent.address}
                    onChange={(e) => setSiteContent({...siteContent, address: e.target.value})}
                    rows={2}
                  />
                ) : (
                  <div className="p-2 bg-gray-50 rounded border">{siteContent.address}</div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Opening Hours</CardTitle>
                  <CardDescription>Practice opening hours for each day</CardDescription>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => toggleEditMode('opening-hours')}
                >
                  {editMode['opening-hours'] ? <Save className="w-4 h-4 mr-2" /> : <Edit className="w-4 h-4 mr-2" />}
                  {editMode['opening-hours'] ? 'Save' : 'Edit'}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(siteContent.openingHours).map(([day, hours]) => (
                  <div key={day}>
                    <Label htmlFor={day} className="capitalize">{day}</Label>
                    {editMode['opening-hours'] ? (
                      <Input
                        id={day}
                        value={hours}
                        onChange={(e) => setSiteContent({
                          ...siteContent, 
                          openingHours: {...siteContent.openingHours, [day]: e.target.value}
                        })}
                      />
                    ) : (
                      <div className="p-2 bg-gray-50 rounded border">{hours}</div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="branding" className="space-y-10">
          {/* Logo & Favicon Section */}
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-3">Core Branding Assets</h3>
              <p className="text-muted-foreground text-lg">Manage your primary brand identity elements</p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center pb-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ImageIcon className="w-8 h-8 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">Practice Logo</CardTitle>
                    <CardDescription className="text-base">Main logo displayed throughout the website</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="bg-gray-50 rounded-xl p-8 text-center">
                      <img 
                        src={brandingAssets.logo.url} 
                        alt={brandingAssets.logo.alt}
                        className="h-20 w-auto object-contain mx-auto max-w-[200px]"
                      />
                    </div>
                    <div className="text-center space-y-4">
                      <div>
                        <p className="font-medium text-lg mb-2">{brandingAssets.logo.alt}</p>
                        <p className="text-muted-foreground">
                          Uploaded: {new Date(brandingAssets.logo.uploadDate).toLocaleDateString()}
                        </p>
                      </div>
                      <Button 
                        onClick={() => handleBrandingUpload('logo')}
                        className="w-full"
                        size="lg"
                      >
                        <Upload className="w-5 h-5 mr-2" />
                        Update Logo
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center pb-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Globe className="w-8 h-8 text-green-600" />
                    </div>
                    <CardTitle className="text-xl">Website Favicon</CardTitle>
                    <CardDescription className="text-base">Small icon displayed in browser tabs</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="bg-gray-50 rounded-xl p-8 text-center">
                      <img 
                        src={brandingAssets.favicon.url} 
                        alt={brandingAssets.favicon.alt}
                        className="h-16 w-16 object-contain mx-auto border rounded-lg"
                      />
                    </div>
                    <div className="text-center space-y-4">
                      <div>
                        <p className="font-medium text-lg mb-2">{brandingAssets.favicon.alt}</p>
                        <p className="text-muted-foreground">
                          Uploaded: {new Date(brandingAssets.favicon.uploadDate).toLocaleDateString()}
                        </p>
                      </div>
                      <Button 
                        onClick={() => handleBrandingUpload('favicon')}
                        className="w-full"
                        size="lg"
                      >
                        <Upload className="w-5 h-5 mr-2" />
                        Update Favicon
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <div className="py-8">
            <Separator />
          </div>

          {/* Page Banners Section */}
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-3">Page Banner Management</h3>
              <p className="text-muted-foreground text-lg">Organize and manage hero banners for different pages</p>
            </div>

            {/* Banner Management Tabs */}
            <div className="max-w-6xl mx-auto">
              <Tabs defaultValue="homepage" className="w-full">
                <TabsList className="grid w-full grid-cols-4 mb-8 h-auto p-1">
                  <TabsTrigger value="homepage" className="py-4 px-6 data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700">
                    <div className="text-center">
                      <div className="text-2xl mb-1">🏠</div>
                      <div className="font-medium">Homepage</div>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger value="about" className="py-4 px-6 data-[state=active]:bg-green-100 data-[state=active]:text-green-700">
                    <div className="text-center">
                      <div className="text-2xl mb-1">👥</div>
                      <div className="font-medium">About Page</div>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger value="services" className="py-4 px-6 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
                    <div className="text-center">
                      <div className="text-2xl mb-1">🏥</div>
                      <div className="font-medium">Services</div>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger value="contact" className="py-4 px-6 data-[state=active]:bg-orange-100 data-[state=active]:text-orange-700">
                    <div className="text-center">
                      <div className="text-2xl mb-1">📞</div>
                      <div className="font-medium">Contact</div>
                    </div>
                  </TabsTrigger>
                </TabsList>

                {/* Homepage Banners */}
                <TabsContent value="homepage" className="space-y-8">
                  <BannerManagementSection 
                    bannerKey="heroBanners"
                    title="Homepage Hero Banners"
                    description="Main hero banners that welcome visitors to your practice"
                    activeBanner={getActiveBanner(brandingAssets.heroBanners)}
                    banners={brandingAssets.heroBanners}
                    onManage={() => handleBrandingUpload('heroBanners')}
                    colorTheme="blue"
                  />
                </TabsContent>

                {/* About Page Banners */}
                <TabsContent value="about" className="space-y-8">
                  <BannerManagementSection 
                    bannerKey="aboutBanners"
                    title="About Page Banners"
                    description="Professional banners showcasing your medical team and practice values"
                    activeBanner={getActiveBanner(brandingAssets.aboutBanners)}
                    banners={brandingAssets.aboutBanners}
                    onManage={() => handleBrandingUpload('aboutBanners')}
                    colorTheme="green"
                  />
                </TabsContent>

                {/* Services Page Banners */}
                <TabsContent value="services" className="space-y-8">
                  <BannerManagementSection 
                    bannerKey="servicesBanners"
                    title="Services Page Banners"
                    description="Medical service showcase banners highlighting your healthcare offerings"
                    activeBanner={getActiveBanner(brandingAssets.servicesBanners)}
                    banners={brandingAssets.servicesBanners}
                    onManage={() => handleBrandingUpload('servicesBanners')}
                    colorTheme="purple"
                  />
                </TabsContent>

                {/* Contact Page Banners */}
                <TabsContent value="contact" className="space-y-8">
                  <BannerManagementSection 
                    bannerKey="contactBanners"
                    title="Contact Page Banners"
                    description="Welcoming banners encouraging patients to get in touch"
                    activeBanner={getActiveBanner(brandingAssets.contactBanners)}
                    banners={brandingAssets.contactBanners}
                    onManage={() => handleBrandingUpload('contactBanners')}
                    colorTheme="orange"
                  />
                </TabsContent>
              </Tabs>
            </div>
          </div>

          <div className="py-6">
            <Separator />
          </div>

          {/* Help Information */}
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Palette className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-blue-900 mb-4">Banner Management Guidelines</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    <div className="space-y-3">
                      <h5 className="font-medium text-blue-800">Technical Requirements:</h5>
                      <ul className="text-sm text-blue-700 space-y-2">
                        <li>• <strong>Recommended size:</strong> 1200x400 pixels</li>
                        <li>• <strong>File formats:</strong> JPG, PNG, WebP</li>
                        <li>• <strong>Max file size:</strong> 5MB per image</li>
                        <li>• <strong>Aspect ratio:</strong> 16:9 for best results</li>
                      </ul>
                    </div>
                    <div className="space-y-3">
                      <h5 className="font-medium text-blue-800">Best Practices:</h5>
                      <ul className="text-sm text-blue-700 space-y-2">
                        <li>• Use high-quality, professional images</li>
                        <li>• Maintain consistent brand colors and style</li>
                        <li>• Ensure images are relevant to page content</li>
                        <li>• Test banner readability on mobile devices</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="legal">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="w-5 h-5" />
                Legal Documents
              </CardTitle>
              <CardDescription>Manage your legal documents and compliance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { key: 'privacyPolicy', title: 'Privacy Policy', description: 'Data collection and usage policy' },
                  { key: 'termsOfService', title: 'Terms of Service', description: 'Service terms and conditions' },
                  { key: 'cookiePolicy', title: 'Cookie Policy', description: 'Cookie usage and preferences' },
                  { key: 'gdprNotice', title: 'GDPR Notice', description: 'GDPR compliance information' }
                ].map(({ key, title, description }) => {
                  const doc = legalDocuments[key as keyof typeof legalDocuments];
                  return (
                    <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-medium">{title}</p>
                          <p className="text-sm text-muted-foreground">{description}</p>
                          <p className="text-xs text-muted-foreground">Last updated: {doc.lastUpdated}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {doc.isActive ? (
                          <Badge variant="default">Active</Badge>
                        ) : (
                          <Badge variant="secondary">Inactive</Badge>
                        )}
                        <Button size="sm" variant="outline">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6">
                <Button onClick={() => setShowLegalDocumentsModal(true)}>
                  <Settings2 className="w-4 h-4 mr-2" />
                  Manage Legal Documents
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );

  const renderNews = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">News Management</h2>
          <p className="text-muted-foreground">Create and manage news articles</p>
        </div>
        <Button onClick={() => setShowCreateArticleModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Article
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{newsArticles.length}</div>
            <p className="text-sm text-muted-foreground">Total Articles</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {newsArticles.filter(article => article.status === 'Published').length}
            </div>
            <p className="text-sm text-muted-foreground">Published</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {newsArticles.filter(article => article.status === 'Draft').length}
            </div>
            <p className="text-sm text-muted-foreground">Drafts</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {newsArticles.filter(article => article.featured).length}
            </div>
            <p className="text-sm text-muted-foreground">Featured</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Articles</CardTitle>
          <CardDescription>Manage your news articles and publications</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Views</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {newsArticles.map((article) => (
                <TableRow key={article.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div>
                        <p className="font-medium">{article.title}</p>
                        <p className="text-sm text-muted-foreground">{article.readTime}</p>
                      </div>
                      {article.featured && <Star className="w-4 h-4 text-yellow-500" />}
                    </div>
                  </TableCell>
                  <TableCell>{article.author}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{article.category}</Badge>
                  </TableCell>
                  <TableCell>{getStatusBadge(article.status)}</TableCell>
                  <TableCell>{article.publishDate}</TableCell>
                  <TableCell>{article.views.toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleViewArticle(article)}
                      >
                        <Eye className="w-3 h-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEditArticle(article)}
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                      {article.status === 'Draft' && (
                        <Button 
                          size="sm" 
                          onClick={() => handlePublishArticle(article.id)}
                        >
                          Publish
                        </Button>
                      )}
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => handleDeleteArticle(article.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  const renderTicker = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">News Ticker Management</h2>
          <p className="text-muted-foreground">Manage ticker messages and settings</p>
        </div>
        <Button onClick={() => setShowAddTickerMessageModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Message
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{tickerItems.length}</div>
            <p className="text-sm text-muted-foreground">Total Messages</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {tickerItems.filter(item => item.isActive).length}
            </div>
            <p className="text-sm text-muted-foreground">Active</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {tickerItems.filter(item => item.priority === 'urgent').length}
            </div>
            <p className="text-sm text-muted-foreground">Urgent</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">
              {tickerItems.reduce((sum, item) => sum + item.views, 0).toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">Total Views</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Ticker Messages</CardTitle>
            <CardDescription>Manage your news ticker messages</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tickerItems.map((item) => (
                <div key={item.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {item.priority === 'urgent' ? (
                        <AlertTriangle className="w-4 h-4 text-red-500" />
                      ) : (
                        <CheckCircle className="w-4 h-4 text-blue-500" />
                      )}
                      <Badge variant={item.priority === 'urgent' ? 'destructive' : 'default'}>
                        {item.priority}
                      </Badge>
                      {item.isActive ? (
                        <Badge variant="default">Active</Badge>
                      ) : (
                        <Badge variant="secondary">Inactive</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleToggleTickerItem(item.id)}
                      >
                        {item.isActive ? <StopCircle className="w-3 h-3" /> : <PlayCircle className="w-3 h-3" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditTickerItem(item)}
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDeleteTickerItem(item.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm mb-2">{item.message}</p>
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>Views: {item.views.toLocaleString()}</span>
                    <span>Created: {item.createdDate}</span>
                    {item.expiryDate && <span>Expires: {item.expiryDate}</span>}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sliders className="w-5 h-5" />
              Ticker Settings
            </CardTitle>
            <CardDescription>Configure ticker behavior and appearance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Speed: {tickerSettings.speed} pixels/second</Label>
              <input
                type="range"
                min="10"
                max="100"
                value={tickerSettings.speed}
                onChange={(e) => setTickerSettings({...tickerSettings, speed: parseInt(e.target.value)})}
                className="w-full"
              />
            </div>
            <Separator />
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Pause on Hover</Label>
                  <p className="text-sm text-muted-foreground">Pause ticker when user hovers</p>
                </div>
                <Switch
                  checked={tickerSettings.pauseOnHover}
                  onCheckedChange={(checked) => setTickerSettings({...tickerSettings, pauseOnHover: checked})}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Show Priority Icons</Label>
                  <p className="text-sm text-muted-foreground">Display icons for message priority</p>
                </div>
                <Switch
                  checked={tickerSettings.showPriorityIcon}
                  onCheckedChange={(checked) => setTickerSettings({...tickerSettings, showPriorityIcon: checked})}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Emergency Flash</Label>
                  <p className="text-sm text-muted-foreground">Flash urgent messages</p>
                </div>
                <Switch
                  checked={tickerSettings.emergencyFlash}
                  onCheckedChange={(checked) => setTickerSettings({...tickerSettings, emergencyFlash: checked})}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">System Settings</h2>
        <p className="text-muted-foreground">Configure system-wide settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              General Settings
            </CardTitle>
            <CardDescription>Basic system configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>System Status</Label>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-sm">All systems operational</span>
              </div>
            </div>
            <Separator />
            <div className="space-y-4">
              <div>
                <Label>Time Zone</Label>
                <Select value="UTC+0">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="UTC+0">GMT (UTC+0)</SelectItem>
                    <SelectItem value="UTC+1">BST (UTC+1)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Date Format</Label>
                <Select value="DD/MM/YYYY">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                    <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                    <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Security Settings
            </CardTitle>
            <CardDescription>Security and access control</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Two-Factor Authentication</Label>
                  <p className="text-sm text-muted-foreground">Enable 2FA for admin access</p>
                </div>
                <Switch defaultChecked={false} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Session Timeout</Label>
                  <p className="text-sm text-muted-foreground">Auto-logout after inactivity</p>
                </div>
                <Select value="30">
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15m</SelectItem>
                    <SelectItem value="30">30m</SelectItem>
                    <SelectItem value="60">1h</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Notification Settings
            </CardTitle>
            <CardDescription>Configure system notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>New Appointment Alerts</Label>
                  <p className="text-sm text-muted-foreground">Email alerts for new bookings</p>
                </div>
                <Switch defaultChecked={true} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Daily Summary Reports</Label>
                  <p className="text-sm text-muted-foreground">Daily email summaries</p>
                </div>
                <Switch defaultChecked={true} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>System Maintenance Alerts</Label>
                  <p className="text-sm text-muted-foreground">Notifications about system updates</p>
                </div>
                <Switch defaultChecked={false} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Information</CardTitle>
            <CardDescription>Current system status and information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <Label className="text-muted-foreground">Version</Label>
                <p className="font-medium">1.0.0</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Last Update</Label>
                <p className="font-medium">2024-01-15</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Total Storage</Label>
                <p className="font-medium">2.5 GB</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Database Size</Label>
                <p className="font-medium">156 MB</p>
              </div>
            </div>
            <Separator />
            <div className="flex justify-between items-center">
              <div>
                <Label>System Health</Label>
                <p className="text-sm text-green-600">Excellent</p>
              </div>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
            <p className="text-gray-600">HealthCare Plus Management System</p>
          </div>
          <Button variant="outline" onClick={onLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r min-h-screen">
          <nav className="p-4 space-y-2">
            <Button
              variant={activeTab === 'dashboard' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('dashboard')}
            >
              <LayoutDashboard className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
            <Button
              variant={activeTab === 'doctors' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('doctors')}
            >
              <Users className="w-4 h-4 mr-2" />
              Doctors
            </Button>
            <Button
              variant={activeTab === 'appointments' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('appointments')}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Appointments
            </Button>
            <Button
              variant={activeTab === 'appointment-types' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('appointment-types')}
            >
              <ClipboardList className="w-4 h-4 mr-2" />
              Appointment Types
            </Button>
            <Button
              variant={activeTab === 'services' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('services')}
            >
              <Stethoscope className="w-4 h-4 mr-2" />
              Services
            </Button>
            <Button
              variant={activeTab === 'content' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('content')}
            >
              <FileText className="w-4 h-4 mr-2" />
              Content
            </Button>
            <Button
              variant={activeTab === 'news' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('news')}
            >
              <Newspaper className="w-4 h-4 mr-2" />
              News
            </Button>
            <Button
              variant={activeTab === 'ticker' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('ticker')}
            >
              <Megaphone className="w-4 h-4 mr-2" />
              News Ticker
            </Button>
            <Button
              variant={activeTab === 'settings' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('settings')}
            >
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'doctors' && <DoctorManagement doctors={doctors} setDoctors={setDoctors} />}
          {activeTab === 'appointments' && renderAppointments()}
          {activeTab === 'appointment-types' && <AppointmentTypesManagement doctors={doctors} appointmentTypes={appointmentTypes} setAppointmentTypes={setAppointmentTypes} />}
          {activeTab === 'services' && <ServicesManagement services={services} setServices={setServices} />}
          {activeTab === 'content' && renderContent()}
          {activeTab === 'news' && renderNews()}
          {activeTab === 'ticker' && renderTicker()}
          {activeTab === 'settings' && renderSettings()}
        </div>
      </div>

      {/* Modals */}
      <Dialog open={showNewAppointmentModal} onOpenChange={setShowNewAppointmentModal}>
        <NewAppointmentModal
          doctors={doctors}
          appointments={appointments}
          setAppointments={setAppointments}
          onClose={() => setShowNewAppointmentModal(false)}
        />
      </Dialog>

      <Dialog open={showViewAppointmentModal} onOpenChange={setShowViewAppointmentModal}>
        {selectedAppointment && (
          <ViewAppointmentModal
            appointment={selectedAppointment}
            doctors={doctors}
            onClose={() => {
              setShowViewAppointmentModal(false);
              setSelectedAppointment(null);
            }}
            onEdit={handleEditFromViewAppointment}
          />
        )}
      </Dialog>

      <Dialog open={showEditAppointmentModal} onOpenChange={setShowEditAppointmentModal}>
        {selectedAppointment && (
          <EditAppointmentModal
            appointment={selectedAppointment}
            doctors={doctors}
            appointments={appointments}
            setAppointments={setAppointments}
            onClose={() => {
              setShowEditAppointmentModal(false);
              setSelectedAppointment(null);
            }}
          />
        )}
      </Dialog>

      <Dialog open={showCreateArticleModal} onOpenChange={setShowCreateArticleModal}>
        <CreateArticleModal
          articles={newsArticles}
          setArticles={setNewsArticles}
          onClose={() => setShowCreateArticleModal(false)}
        />
      </Dialog>

      <Dialog open={showViewArticleModal} onOpenChange={setShowViewArticleModal}>
        {selectedArticle && (
          <ViewArticleModal
            article={selectedArticle}
            onClose={() => {
              setShowViewArticleModal(false);
              setSelectedArticle(null);
            }}
            onEdit={handleEditFromView}
          />
        )}
      </Dialog>

      <Dialog open={showEditArticleModal} onOpenChange={setShowEditArticleModal}>
        {selectedArticle && (
          <EditArticleModal
            article={selectedArticle}
            articles={newsArticles}
            setArticles={setNewsArticles}
            onClose={() => {
              setShowEditArticleModal(false);
              setSelectedArticle(null);
            }}
          />
        )}
      </Dialog>

      <Dialog open={showAddTickerMessageModal} onOpenChange={setShowAddTickerMessageModal}>
        <AddTickerMessageModal
          tickerItems={tickerItems}
          setTickerItems={setTickerItems}
          onClose={() => setShowAddTickerMessageModal(false)}
        />
      </Dialog>

      <Dialog open={showEditTickerMessageModal} onOpenChange={setShowEditTickerMessageModal}>
        {selectedTickerItem && (
          <EditTickerMessageModal
            tickerItem={selectedTickerItem}
            tickerItems={tickerItems}
            setTickerItems={setTickerItems}
            onClose={() => {
              setShowEditTickerMessageModal(false);
              setSelectedTickerItem(null);
            }}
          />
        )}
      </Dialog>

      <Dialog open={showBrandingUploadModal} onOpenChange={setShowBrandingUploadModal}>
        <BrandingUploadModal
          type={brandingUploadType}
          brandingAssets={brandingAssets}
          setBrandingAssets={setBrandingAssets}
          onClose={() => setShowBrandingUploadModal(false)}
        />
      </Dialog>

      <Dialog open={showLegalDocumentsModal} onOpenChange={setShowLegalDocumentsModal}>
        <LegalDocumentsModal
          legalDocuments={legalDocuments}
          setLegalDocuments={setLegalDocuments}
          onClose={() => setShowLegalDocumentsModal(false)}
        />
      </Dialog>
    </div>
  );
}