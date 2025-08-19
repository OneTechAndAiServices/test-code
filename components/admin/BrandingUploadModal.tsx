import React, { useState } from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Upload, Images, Info } from 'lucide-react';
import { BrandingAssets, Banner } from './types';
import { UPLOAD_CONFIGS, COLOR_CLASSES } from './brandingUploadConstants';
import { 
  validateFile, 
  createPreviewUrl, 
  generateFileName, 
  handleFileUpload, 
  toggleBannerActive, 
  deleteBanner 
} from './brandingUploadHelpers';
import { BrandingGalleryTab } from './BrandingGalleryTab';
import { BrandingUploadTab } from './BrandingUploadTab';
import { BrandingGuidelinesTab } from './BrandingGuidelinesTab';

interface BrandingUploadModalProps {
  type: 'logo' | 'favicon' | 'heroBanners' | 'aboutBanners' | 'servicesBanners' | 'contactBanners';
  brandingAssets: BrandingAssets;
  setBrandingAssets: (assets: BrandingAssets) => void;
  onClose: () => void;
}

export function BrandingUploadModal({ type, brandingAssets, setBrandingAssets, onClose }: BrandingUploadModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [altText, setAltText] = useState('');
  const [bannerName, setBannerName] = useState('');
  const [uploading, setUploading] = useState(false);

  const config = UPLOAD_CONFIGS[type];
  const isBannerType = config.isBanner;
  const banners = isBannerType ? brandingAssets[type] as Banner[] : null;
  const currentAsset = !isBannerType ? brandingAssets[type as 'logo' | 'favicon'] : null;
  const activeBanner = isBannerType ? banners?.find(b => b.isActive) : null;
  const colors = COLOR_CLASSES[config.color as keyof typeof COLOR_CLASSES];

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validationError = validateFile(file, config.acceptedFormats, config.maxSize);
    if (validationError) {
      alert(validationError);
      return;
    }

    setSelectedFile(file);
    setAltText(generateFileName(file));
    setBannerName(generateFileName(file));
    setPreviewUrl(createPreviewUrl(file));
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);

    try {
      await handleFileUpload(
        selectedFile,
        bannerName,
        altText,
        isBannerType,
        type,
        brandingAssets,
        setBrandingAssets,
        banners,
        currentAsset
      );

      // Reset form
      clearSelection();

      setTimeout(() => {
        alert(`✅ ${isBannerType ? 'Banner' : config.title.replace('Manage ', '')} has been uploaded successfully!`);
      }, 300);

    } catch (error) {
      alert(error instanceof Error ? error.message : 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleToggleBanner = (bannerId: number) => {
    if (!isBannerType || !banners) return;
    toggleBannerActive(bannerId, banners, type, brandingAssets, setBrandingAssets);
  };

  const handleDeleteBanner = (bannerId: number) => {
    if (!isBannerType || !banners) return;
    deleteBanner(bannerId, banners, type, brandingAssets, setBrandingAssets);
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setPreviewUrl('');
    setAltText('');
    setBannerName('');
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
  };

  const switchToUploadTab = () => {
    const uploadTab = document.querySelector('[data-value="upload"]') as HTMLButtonElement;
    uploadTab?.click();
  };

  return (
    <DialogContent className="max-w-7xl max-h-[95vh] overflow-hidden">
      {/* Custom Header with Gradient */}
      <div className={`${colors.header} text-white p-6 -m-6 mb-6`}>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl">
            {config.icon}
          </div>
          <div>
            <DialogTitle className="text-2xl text-white mb-2">{config.title}</DialogTitle>
            <DialogDescription className="text-white/90 text-lg">
              {config.description}
            </DialogDescription>
          </div>
        </div>
      </div>

      {/* Tabbed Content */}
      <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-300px)]">
        <Tabs defaultValue={isBannerType ? "gallery" : "upload"} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            {isBannerType && (
              <TabsTrigger value="gallery" className="flex items-center gap-2">
                <Images className="w-4 h-4" />
                Gallery ({banners?.length || 0})
              </TabsTrigger>
            )}
            <TabsTrigger value="upload" className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Upload New
            </TabsTrigger>
            <TabsTrigger value="info" className="flex items-center gap-2">
              <Info className="w-4 h-4" />
              Guidelines
            </TabsTrigger>
          </TabsList>

          {/* Gallery Tab (for banners only) */}
          {isBannerType && (
            <TabsContent value="gallery" className="space-y-6">
              <BrandingGalleryTab
                banners={banners || []}
                activeBanner={activeBanner}
                config={config}
                colors={colors}
                onToggleBanner={handleToggleBanner}
                onDeleteBanner={handleDeleteBanner}
                onSwitchToUpload={switchToUploadTab}
              />
            </TabsContent>
          )}

          {/* Upload Tab */}
          <TabsContent value="upload" className="space-y-8">
            <BrandingUploadTab
              config={config}
              selectedFile={selectedFile}
              previewUrl={previewUrl}
              altText={altText}
              bannerName={bannerName}
              currentAsset={currentAsset}
              isBannerType={isBannerType}
              type={type}
              onFileSelect={handleFileSelect}
              onAltTextChange={setAltText}
              onBannerNameChange={setBannerName}
              onClearSelection={clearSelection}
            />
          </TabsContent>

          {/* Guidelines Tab */}
          <TabsContent value="info" className="space-y-8">
            <BrandingGuidelinesTab
              config={config}
              colors={colors}
              isBannerType={isBannerType}
              type={type}
            />
          </TabsContent>
        </Tabs>
      </div>

      <DialogFooter className="pt-6">
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
        {selectedFile && (
          <Button 
            onClick={handleUpload}
            disabled={uploading || (isBannerType && !bannerName.trim())}
            className={colors.button}
          >
            {uploading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Uploading...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Upload {isBannerType ? 'Banner' : (type === 'logo' ? 'Logo' : 'Favicon')}
              </>
            )}
          </Button>
        )}
      </DialogFooter>
    </DialogContent>
  );
}