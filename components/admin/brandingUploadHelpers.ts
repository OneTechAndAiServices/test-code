import { BrandingAssets, Banner } from './types';

export const validateFile = (file: File, acceptedFormats: string, maxSize: string): string | null => {
  // Validate file type
  const validTypes = acceptedFormats.split(',').map(f => f.trim());
  const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
  
  if (!validTypes.includes(fileExtension)) {
    return `Please select a valid file format: ${acceptedFormats}`;
  }

  // Validate file size (convert MB to bytes)
  const maxSizeBytes = parseInt(maxSize) * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    return `File size must be less than ${maxSize}`;
  }

  return null;
};

export const createPreviewUrl = (file: File): string => {
  return URL.createObjectURL(file);
};

export const generateFileName = (file: File): string => {
  return file.name.split('.')[0].replace(/[-_]/g, ' ');
};

export const handleFileUpload = async (
  selectedFile: File,
  bannerName: string,
  altText: string,
  isBannerType: boolean,
  type: string,
  brandingAssets: BrandingAssets,
  setBrandingAssets: (assets: BrandingAssets) => void,
  banners?: Banner[] | null,
  currentAsset?: any
): Promise<void> => {
  if (!selectedFile) return;

  if (isBannerType && !bannerName.trim()) {
    throw new Error('Please enter a name for the banner');
  }

  // Simulate upload process
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Create a permanent URL
  const permanentUrl = URL.createObjectURL(selectedFile);

  if (isBannerType) {
    // Add new banner to the array
    const newBanner: Banner = {
      id: Math.max(...(banners?.map(b => b.id) || [0])) + 1,
      name: bannerName.trim(),
      url: permanentUrl,
      alt: altText.trim() || bannerName.trim(),
      uploadDate: new Date().toISOString().split('T')[0],
      isActive: false
    };

    const updatedBanners = [...(banners || []), newBanner];
    
    const updatedAssets = {
      ...brandingAssets,
      [type]: updatedBanners
    };

    setBrandingAssets(updatedAssets);
  } else {
    // Update single asset (logo/favicon)
    const updatedAssets = {
      ...brandingAssets,
      [type]: {
        url: permanentUrl,
        alt: altText.trim() || (currentAsset?.alt || ''),
        uploadDate: new Date().toISOString().split('T')[0]
      }
    };

    setBrandingAssets(updatedAssets);
  }
};

export const toggleBannerActive = (
  bannerId: number,
  banners: Banner[],
  type: string,
  brandingAssets: BrandingAssets,
  setBrandingAssets: (assets: BrandingAssets) => void
): void => {
  const updatedBanners = banners.map(banner => ({
    ...banner,
    isActive: banner.id === bannerId ? !banner.isActive : (banner.isActive && banner.id !== bannerId ? false : banner.isActive)
  }));

  const updatedAssets = {
    ...brandingAssets,
    [type]: updatedBanners
  };

  setBrandingAssets(updatedAssets);

  const banner = banners.find(b => b.id === bannerId);
  if (banner) {
    const statusText = banner.isActive ? 'deactivated' : 'activated';
    setTimeout(() => {
      alert(`✅ Banner "${banner.name}" has been ${statusText}!`);
    }, 200);
  }
};

export const deleteBanner = (
  bannerId: number,
  banners: Banner[],
  type: string,
  brandingAssets: BrandingAssets,
  setBrandingAssets: (assets: BrandingAssets) => void
): void => {
  const banner = banners.find(b => b.id === bannerId);
  if (!banner) return;

  if (confirm(`Are you sure you want to delete the banner "${banner.name}"?`)) {
    const updatedBanners = banners.filter(b => b.id !== bannerId);
    
    const updatedAssets = {
      ...brandingAssets,
      [type]: updatedBanners
    };

    setBrandingAssets(updatedAssets);

    setTimeout(() => {
      alert(`✅ Banner "${banner.name}" has been deleted!`);
    }, 200);
  }
};