import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Upload, 
  FileImage, 
  Check, 
  X, 
  Settings, 
  Eye, 
  Monitor, 
  Tablet, 
  Smartphone, 
  ImageIcon 
} from 'lucide-react';

interface BrandingUploadTabProps {
  config: any;
  selectedFile: File | null;
  previewUrl: string;
  altText: string;
  bannerName: string;
  currentAsset?: any;
  isBannerType: boolean;
  type: string;
  onFileSelect: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onAltTextChange: (value: string) => void;
  onBannerNameChange: (value: string) => void;
  onClearSelection: () => void;
}

export function BrandingUploadTab({
  config,
  selectedFile,
  previewUrl,
  altText,
  bannerName,
  currentAsset,
  isBannerType,
  type,
  onFileSelect,
  onAltTextChange,
  onBannerNameChange,
  onClearSelection
}: BrandingUploadTabProps) {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">
          Upload New {isBannerType ? 'Banner' : config.title.replace('Manage ', '')}
        </h3>
        <p className="text-muted-foreground">
          Add a new {isBannerType ? 'banner' : type} to your collection
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            {/* File Upload Area */}
            <Card>
              <CardContent className="p-8">
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-gray-400 transition-colors">
                  <input
                    type="file"
                    accept={config.acceptedFormats}
                    onChange={onFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer block">
                    <FileImage className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h4 className="text-xl font-medium mb-2">
                      Click to Select File
                    </h4>
                    <p className="text-muted-foreground mb-4">
                      Drag and drop or browse to choose
                    </p>
                    <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                      <span>Supported: {config.acceptedFormats}</span>
                      <span>•</span>
                      <span>Max: {config.maxSize}</span>
                    </div>
                  </label>
                </div>

                {/* Selected File Info */}
                {selectedFile && (
                  <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <Check className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-green-800">{selectedFile.name}</p>
                          <p className="text-sm text-green-600">
                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" onClick={onClearSelection}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* File Details Form */}
            {selectedFile && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    File Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {isBannerType && (
                    <div>
                      <Label htmlFor="banner-name">Banner Name *</Label>
                      <Input
                        id="banner-name"
                        value={bannerName}
                        onChange={(e) => onBannerNameChange(e.target.value)}
                        placeholder="Enter a descriptive name"
                        className="mt-2"
                      />
                    </div>
                  )}

                  <div>
                    <Label htmlFor="alt-text">Alt Text (Accessibility)</Label>
                    <Input
                      id="alt-text"
                      value={altText}
                      onChange={(e) => onAltTextChange(e.target.value)}
                      placeholder="Describe the image content"
                      className="mt-2"
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      Helps screen readers understand the image
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Preview Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Live Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {previewUrl ? (
                    <div className="border rounded-xl p-4 bg-gray-50">
                      <div className={isBannerType ? "aspect-[16/9]" : "flex justify-center items-center min-h-[200px]"}>
                        <img
                          src={previewUrl}
                          alt={altText || 'Preview'}
                          className={isBannerType ? "w-full h-full object-cover rounded-lg" : "max-h-32 object-contain"}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className={`border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center ${isBannerType ? "aspect-[16/9]" : "h-48"}`}>
                      <div className="text-center">
                        <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-muted-foreground">Preview will appear here</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Responsive Preview (for banners) */}
            {isBannerType && previewUrl && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Responsive Preview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Monitor className="w-4 h-4" />
                      <span>Desktop (1200px+)</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Tablet className="w-4 h-4" />
                      <span>Tablet (768-1199px)</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Smartphone className="w-4 h-4" />
                      <span>Mobile (below 768px)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Current Asset (for single assets) */}
            {!isBannerType && currentAsset && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Current {type === 'logo' ? 'Logo' : 'Favicon'}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4 bg-gray-50">
                      <div className="flex justify-center items-center min-h-[120px]">
                        <img
                          src={currentAsset.url}
                          alt={currentAsset.alt}
                          className="max-h-20 object-contain"
                        />
                      </div>
                    </div>
                    <div className="text-sm space-y-1">
                      <p><strong>Alt Text:</strong> {currentAsset.alt}</p>
                      <p><strong>Updated:</strong> {new Date(currentAsset.uploadDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}