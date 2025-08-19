import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { Images, Zap, Plus, Eye, Trash2 } from 'lucide-react';
import { Banner } from './types';
import { COLOR_CLASSES } from './brandingUploadConstants';

interface BrandingGalleryTabProps {
  banners: Banner[];
  activeBanner: Banner | null;
  config: any;
  colors: typeof COLOR_CLASSES[keyof typeof COLOR_CLASSES];
  onToggleBanner: (bannerId: number) => void;
  onDeleteBanner: (bannerId: number) => void;
  onSwitchToUpload: () => void;
}

export function BrandingGalleryTab({
  banners,
  activeBanner,
  config,
  colors,
  onToggleBanner,
  onDeleteBanner,
  onSwitchToUpload
}: BrandingGalleryTabProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold mb-2">Your Banner Collection</h3>
        <p className="text-muted-foreground">
          Manage and organize your {config.title.toLowerCase()}. Only one banner can be active at a time.
        </p>
      </div>

      {/* Current Active Banner */}
      {activeBanner && (
        <Card className={`${colors.accent} border-2`}>
          <CardHeader className="text-center pb-4">
            <CardTitle className="flex items-center justify-center gap-2">
              <Zap className="w-5 h-5" />
              Currently Active Banner
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative overflow-hidden rounded-xl border-2 border-white shadow-lg">
              <div className="aspect-[16/9]">
                <img
                  src={activeBanner.url}
                  alt={activeBanner.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-4 left-4">
                <Badge className="bg-green-500 text-white border-0">
                  ✓ Live on Website
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="font-medium text-lg">{activeBanner.name}</p>
                <p className="text-sm text-muted-foreground">Banner Name</p>
              </div>
              <div>
                <p className="font-medium text-lg">{new Date(activeBanner.uploadDate).toLocaleDateString()}</p>
                <p className="text-sm text-muted-foreground">Upload Date</p>
              </div>
              <div>
                <p className="font-medium text-lg">Active</p>
                <p className="text-sm text-muted-foreground">Status</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Separator />

      {/* All Banners Grid */}
      <div>
        <h4 className="font-semibold text-lg mb-4">All Banners</h4>
        {!banners || banners.length === 0 ? (
          <Card className="border-dashed border-2">
            <CardContent className="text-center py-12">
              <Images className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
              <h3 className="text-lg font-medium mb-2">No Banners Yet</h3>
              <p className="text-muted-foreground mb-6">
                Upload your first banner to get started with your {config.title.toLowerCase()}
              </p>
              <Button 
                onClick={onSwitchToUpload}
                className={colors.button}
              >
                <Plus className="w-4 h-4 mr-2" />
                Upload First Banner
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {banners.map((banner) => (
              <Card key={banner.id} className={banner.isActive ? "ring-2 ring-green-500 bg-green-50/50" : "hover:shadow-lg transition-shadow"}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Banner Preview */}
                    <div className="relative overflow-hidden rounded-lg border">
                      <div className="aspect-[16/9]">
                        <img
                          src={banner.url}
                          alt={banner.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {banner.isActive && (
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-green-500 text-white">
                            Active
                          </Badge>
                        </div>
                      )}
                    </div>

                    {/* Banner Info */}
                    <div className="space-y-2">
                      <h4 className="font-medium text-lg">{banner.name}</h4>
                      <p className="text-sm text-muted-foreground">{banner.alt}</p>
                      <p className="text-xs text-muted-foreground">
                        Uploaded: {new Date(banner.uploadDate).toLocaleDateString()}
                      </p>
                    </div>

                    <Separator />

                    {/* Actions */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Switch
                          checked={banner.isActive}
                          onCheckedChange={() => onToggleBanner(banner.id)}
                        />
                        <Label className="text-sm">
                          {banner.isActive ? 'Active' : 'Activate'}
                        </Label>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(banner.url, '_blank')}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onDeleteBanner(banner.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}