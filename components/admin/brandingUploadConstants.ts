export const UPLOAD_CONFIGS = {
  logo: {
    title: 'Manage Logo',
    description: 'Upload and manage your practice logo',
    acceptedFormats: '.png,.jpg,.jpeg,.svg',
    maxSize: '2MB',
    recommendedSize: '200x80px',
    usageAreas: ['Header', 'Footer', 'Business Cards', 'Letterheads'],
    preview: { width: 'w-full', height: 'h-32' },
    isBanner: false,
    icon: '🏥',
    color: 'blue'
  },
  favicon: {
    title: 'Manage Favicon',
    description: 'Upload and manage your browser favicon',
    acceptedFormats: '.png,.ico,.svg',
    maxSize: '1MB',
    recommendedSize: '32x32px',
    usageAreas: ['Browser Tab', 'Bookmarks', 'Desktop Shortcuts'],
    preview: { width: 'w-24', height: 'h-24' },
    isBanner: false,
    icon: '🌐',
    color: 'green'
  },
  heroBanners: {
    title: 'Homepage Banners',
    description: 'Manage hero banners for your homepage',
    acceptedFormats: '.jpg,.jpeg,.png,.webp',
    maxSize: '5MB',
    recommendedSize: '1200x600px',
    usageAreas: ['Homepage Hero Section', 'Main Landing Area'],
    preview: { width: 'w-full', height: 'h-48' },
    isBanner: true,
    icon: '🏠',
    color: 'blue'
  },
  aboutBanners: {
    title: 'About Page Banners',
    description: 'Manage banners for your about page',
    acceptedFormats: '.jpg,.jpeg,.png,.webp',
    maxSize: '5MB',
    recommendedSize: '1200x400px',
    usageAreas: ['About Page Header', 'Team Introduction'],
    preview: { width: 'w-full', height: 'h-40' },
    isBanner: true,
    icon: '👥',
    color: 'green'
  },
  servicesBanners: {
    title: 'Services Page Banners',
    description: 'Manage banners for your services page',
    acceptedFormats: '.jpg,.jpeg,.png,.webp',
    maxSize: '5MB',
    recommendedSize: '1200x400px',
    usageAreas: ['Services Page Header', 'Medical Services Showcase'],
    preview: { width: 'w-full', height: 'h-40' },
    isBanner: true,
    icon: '🏥',
    color: 'purple'
  },
  contactBanners: {
    title: 'Contact Page Banners',
    description: 'Manage banners for your contact page',
    acceptedFormats: '.jpg,.jpeg,.png,.webp',
    maxSize: '5MB',
    recommendedSize: '1200x400px',
    usageAreas: ['Contact Page Header', 'Location Information'],
    preview: { width: 'w-full', height: 'h-40' },
    isBanner: true,
    icon: '📞',
    color: 'orange'
  }
} as const;

export const COLOR_CLASSES = {
  blue: {
    header: 'bg-gradient-to-r from-blue-500 to-blue-600',
    accent: 'bg-blue-50 border-blue-200 text-blue-800',
    button: 'bg-blue-600 hover:bg-blue-700'
  },
  green: {
    header: 'bg-gradient-to-r from-green-500 to-green-600',
    accent: 'bg-green-50 border-green-200 text-green-800',
    button: 'bg-green-600 hover:bg-green-700'
  },
  purple: {
    header: 'bg-gradient-to-r from-purple-500 to-purple-600',
    accent: 'bg-purple-50 border-purple-200 text-purple-800',
    button: 'bg-purple-600 hover:bg-purple-700'
  },
  orange: {
    header: 'bg-gradient-to-r from-orange-500 to-orange-600',
    accent: 'bg-orange-50 border-orange-200 text-orange-800',
    button: 'bg-orange-600 hover:bg-orange-700'
  }
} as const;