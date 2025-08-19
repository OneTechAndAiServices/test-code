import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Cookie, Settings, X, Info, Shield } from 'lucide-react';

interface CookieBannerProps {
  onAccept: () => void;
  onDecline: () => void;
  setCurrentPage: (page: string) => void;
}

export function CookieBanner({ onAccept, onDecline, setCurrentPage }: CookieBannerProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-background/95 backdrop-blur-sm border-t">
      <Card className="max-w-4xl mx-auto shadow-lg">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                <Cookie className="w-6 h-6 text-blue-600" />
              </div>
              <Badge variant="secondary" className="hidden sm:inline-flex">
                <Shield className="w-3 h-3 mr-1" />
                GDPR Compliant
              </Badge>
            </div>
            
            <div className="flex-1">
              <h3 className="font-semibold mb-2">We value your privacy</h3>
              <p className="text-sm text-muted-foreground mb-3">
                We use cookies to enhance your browsing experience, provide personalized content, and analyze our traffic. 
                Some cookies are essential for the website to function properly, while others help us improve our services.
              </p>
              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                <span>🍪 Essential cookies: Always active</span>
                <span>📊 Analytics cookies: Help us improve</span>
                <span>🎯 Marketing cookies: Personalized content</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setCurrentPage('cookies')}
                className="flex items-center gap-2"
              >
                <Info className="w-4 h-4" />
                Cookie Policy
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={onDecline}
                className="flex items-center gap-2"
              >
                <X className="w-4 h-4" />
                Decline Optional
              </Button>
              <Button 
                size="sm"
                onClick={onAccept}
                className="flex items-center gap-2"
              >
                <Cookie className="w-4 h-4" />
                Accept All
              </Button>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setCurrentPage('privacy')}
                  className="hover:text-foreground transition-colors"
                >
                  Privacy Policy
                </button>
                <button 
                  onClick={() => setCurrentPage('terms')}
                  className="hover:text-foreground transition-colors"
                >
                  Terms of Service
                </button>
                <button 
                  onClick={() => setCurrentPage('gdpr')}
                  className="hover:text-foreground transition-colors"
                >
                  GDPR Rights
                </button>
              </div>
              <div className="flex items-center gap-2">
                <Settings className="w-3 h-3" />
                <span>Manage preferences anytime in settings</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}