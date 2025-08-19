import { Doctor, NewsArticle, TickerItem } from './types';

export const calculateStats = (doctors: Doctor[], newsArticles: NewsArticle[], tickerItems: TickerItem[]) => {
  return {
    totalPatients: 2847,
    appointmentsToday: 24,
    appointmentsWeek: 156,
    totalDoctors: doctors.length,
    totalNewsArticles: newsArticles.length,
    publishedArticles: newsArticles.filter(article => article.status === 'Published').length,
    totalNewsViews: newsArticles.reduce((total, article) => total + article.views, 0),
    activeTickerItems: tickerItems.filter(item => item.isActive).length
  };
};

export const getStatusBadgeVariant = (status: string) => {
  switch (status.toLowerCase()) {
    case 'active':
    case 'confirmed':
    case 'published':
      return 'default' as const;
    case 'pending':
    case 'draft':
    case 'scheduled':
      return 'secondary' as const;
    case 'on leave':
    case 'inactive':
    case 'cancelled':
      return 'outline' as const;
    default:
      return 'secondary' as const;
  }
};

export const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .replace(/^-|-$/g, ''); // Remove leading/trailing hyphens
};

export const estimateReadTime = (content: string): string => {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
};

// Mock image upload function - in a real app, this would upload to a server
export const handleImageUpload = async (
  event: React.ChangeEvent<HTMLInputElement>,
  setImagePreview: (url: string) => void,
  setUploading: (uploading: boolean) => void,
  onSuccess: (url: string) => void,
  maxSize: number = 5 * 1024 * 1024 // 5MB default
) => {
  const file = event.target.files?.[0];
  if (!file) return;

  // Validate file size
  if (file.size > maxSize) {
    alert(`File size too large. Maximum size is ${Math.round(maxSize / (1024 * 1024))}MB`);
    return;
  }

  // Validate file type
  if (!file.type.startsWith('image/')) {
    alert('Please select a valid image file');
    return;
  }

  setUploading(true);

  try {
    // Create a local URL for preview
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string;
      setImagePreview(imageUrl);
      onSuccess(imageUrl);
      setUploading(false);
    };
    reader.readAsDataURL(file);
  } catch (error) {
    console.error('Error uploading image:', error);
    alert('Error uploading image. Please try again.');
    setUploading(false);
  }
};

export const removeUploadedImage = (
  setImagePreview: (url: string) => void,
  onRemove: () => void,
  inputId: string
) => {
  setImagePreview('');
  onRemove();
  
  // Reset file input
  const fileInput = document.getElementById(inputId) as HTMLInputElement;
  if (fileInput) {
    fileInput.value = '';
  }
};

// Doctor form validation function
export const validateDoctorForm = (form: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Required field validations
  if (!form.name?.trim()) {
    errors.push('Doctor name is required');
  }

  if (!form.title?.trim()) {
    errors.push('Doctor title is required');
  }

  if (!form.email?.trim()) {
    errors.push('Email address is required');
  } else if (!validateEmail(form.email)) {
    errors.push('Please enter a valid email address');
  }

  if (!form.phone?.trim()) {
    errors.push('Phone number is required');
  } else if (!validatePhone(form.phone)) {
    errors.push('Please enter a valid phone number');
  }

  if (!form.experience?.trim()) {
    errors.push('Experience is required');
  }

  if (!form.bio?.trim()) {
    errors.push('Biography is required');
  }

  if (!form.licenseNumber?.trim()) {
    errors.push('License number is required');
  }

  if (!form.room?.trim()) {
    errors.push('Room number is required');
  }

  if (!form.consultationFee || form.consultationFee <= 0) {
    errors.push('Valid consultation fee is required');
  }

  if (!form.joinDate?.trim()) {
    errors.push('Join date is required');
  }

  if (!form.emergencyContact?.trim()) {
    errors.push('Emergency contact is required');
  }

  // Array validations
  if (!form.specializations || form.specializations.length === 0) {
    errors.push('At least one specialization is required');
  }

  if (!form.qualifications || form.qualifications.length === 0) {
    errors.push('At least one qualification is required');
  }

  if (!form.languages || form.languages.length === 0) {
    errors.push('At least one language is required');
  }

  // Availability validation (at least one day should be available)
  const hasAvailableDay = Object.values(form.availability || {}).some(
    (day: any) => day.available === true
  );
  
  if (!hasAvailableDay) {
    errors.push('Doctor must be available on at least one day');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Mock function to simulate saving to backend
export const saveToBackend = async (data: any, endpoint: string) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In a real app, this would make an actual API call
  console.log(`Saving to ${endpoint}:`, data);
  
  return { success: true, id: Date.now() };
};

// Format date for display
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

// Format time for display
export const formatTime = (timeString: string): string => {
  const [hours, minutes] = timeString.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};

// Validate email format
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate phone number format
export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
  return phoneRegex.test(phone);
};

// Generate a random ID
export const generateId = (): number => {
  return Date.now() + Math.floor(Math.random() * 1000);
};

// Truncate text to specified length
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).replace(/\s+\S*$/, '') + '...';
};

// Convert bytes to human readable format
export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};