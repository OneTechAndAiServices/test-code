import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Settings, Zap } from 'lucide-react';
import { COLOR_CLASSES } from './brandingUploadConstants';

interface BrandingGuidelinesTabProps {
  config: any;
  colors: typeof COLOR_CLASSES[keyof typeof COLOR_CLASSES];
  isBannerType: boolean;
  type: string;
}

export function BrandingGuidelinesTab({
  config,
  colors,
  isBannerType,
  type
}: BrandingGuidelinesTabProps) {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Technical Guidelines & Best Practices</h3>
        <p className="text-muted-foreground">
          Follow these guidelines for optimal results
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Technical Requirements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Technical Requirements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium mb-2">Recommended Size</h4>
                <Badge variant="outline" className="text-base px-3 py-1">
                  {config.recommendedSize}
                </Badge>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">File Size Limit</h4>
                <Badge variant="outline" className="text-base px-3 py-1">
                  {config.maxSize} maximum
                </Badge>
              </div>

              <div>
                <h4 className="font-medium mb-3">Supported Formats</h4>
                <div className="flex flex-wrap gap-2">
                  {config.acceptedFormats.split(',').map((format: string, index: number) => (
                    <Badge key={index} variant="secondary" className="uppercase">
                      {format.replace('.', '')}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">Usage Areas</h4>
                <div className="space-y-2">
                  {config.usageAreas.map((area: string, index: number) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Best Practices */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Best Practices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {!isBannerType && type === 'logo' && (
                  <div className={`${colors.accent} rounded-lg p-4`}>
                    <h4 className="font-medium mb-3">Logo Guidelines:</h4>
                    <ul className="text-sm space-y-2">
                      <li>• Use transparent background (PNG) for versatility</li>
                      <li>• Ensure logo is readable at small sizes</li>
                      <li>• Use vector format (SVG) when possible</li>
                      <li>• Maintain consistent branding across materials</li>
                      <li>• Test logo on light and dark backgrounds</li>
                    </ul>
                  </div>
                )}
                
                {!isBannerType && type === 'favicon' && (
                  <div className={`${colors.accent} rounded-lg p-4`}>
                    <h4 className="font-medium mb-3">Favicon Guidelines:</h4>
                    <ul className="text-sm space-y-2">
                      <li>• Use simple, recognizable design</li>
                      <li>• Ensure visibility at 16x16 pixels</li>
                      <li>• Use high contrast colors</li>
                      <li>• Keep design minimal and clean</li>
                      <li>• Test on various browser tabs</li>
                    </ul>
                  </div>
                )}
                
                {isBannerType && (
                  <div className={`${colors.accent} rounded-lg p-4`}>
                    <h4 className="font-medium mb-3">Banner Guidelines:</h4>
                    <ul className="text-sm space-y-2">
                      <li>• Use high-quality images for professional appearance</li>
                      <li>• Ensure image is relevant to page content</li>
                      <li>• Consider responsive design for mobile devices</li>
                      <li>• Only one banner can be active at a time per page</li>
                      <li>• Optimize images for web loading speed</li>
                      <li>• Maintain consistent visual style</li>
                    </ul>
                  </div>
                )}

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">💡 Pro Tip:</h4>
                  <p className="text-sm text-blue-800">
                    Always provide meaningful alt text for better accessibility and SEO. 
                    This helps users with screen readers understand your content.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}