import React from 'react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Twitter, 
  Instagram,
  Heart,
  Shield,
  FileText
} from 'lucide-react';

interface FooterProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export function Footer({ currentPage, setCurrentPage }: FooterProps) {
  const quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Our Services' },
    { id: 'about', label: 'About Us' },
    { id: 'news', label: 'News & Updates' },
    { id: 'contact', label: 'Contact' },
  ];

  const legalLinks = [
    { id: 'privacy', label: 'Privacy Policy' },
    { id: 'terms', label: 'Terms of Service' },
    { id: 'cookies', label: 'Cookie Policy' },
    { id: 'gdpr', label: 'GDPR Notice' },
  ];

  const socialLinks = [
    { icon: <Facebook className="w-4 h-4" />, label: 'Facebook', url: '#' },
    { icon: <Twitter className="w-4 h-4" />, label: 'Twitter', url: '#' },
    { icon: <Instagram className="w-4 h-4" />, label: 'Instagram', url: '#' },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Practice Information */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary-foreground rounded-full flex items-center justify-center">
                <span className="text-primary font-semibold">GP</span>
              </div>
              <div>
                <h3 className="font-semibold">HealthCare Plus</h3>
                <p className="text-sm text-primary-foreground/80">Your Family Medical Practice</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm mb-4">
              Providing comprehensive, compassionate healthcare services for you and your family 
              for over 15 years.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  size="sm"
                  variant="secondary"
                  className="w-8 h-8 p-0"
                  aria-label={social.label}
                >
                  {social.icon}
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <Button
                  key={link.id}
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 text-primary-foreground/80 hover:text-primary-foreground justify-start"
                  onClick={() => setCurrentPage(link.id)}
                >
                  {link.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-primary-foreground/60" />
                <div className="text-primary-foreground/80">
                  123 Healthcare Street<br />
                  Medical District<br />
                  London, SW1A 1AA
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">+44 123 456 7890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary-foreground/60" />
                <span className="text-primary-foreground/80">info@healthcareplus.com</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 text-primary-foreground/60" />
                <div className="text-primary-foreground/80">
                  Mon-Fri: 8:00 AM - 6:00 PM<br />
                  Sat: 9:00 AM - 2:00 PM<br />
                  Sun: Closed
                </div>
              </div>
            </div>
          </div>

          {/* Services & Legal */}
          <div>
            <h4 className="font-semibold mb-4">Services & Legal</h4>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Heart className="w-4 h-4" />
                <span>General Practice</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Shield className="w-4 h-4" />
                <span>Preventive Care</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <FileText className="w-4 h-4" />
                <span>Health Screenings</span>
              </div>
            </div>
            <Separator className="my-4 bg-primary-foreground/20" />
            <div className="space-y-2">
              {legalLinks.map((link) => (
                <Button
                  key={link.id}
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 text-primary-foreground/60 hover:text-primary-foreground justify-start text-xs"
                  onClick={() => setCurrentPage(link.id)}
                >
                  {link.label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/20" />

        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="text-sm text-primary-foreground/60 text-center lg:text-left">
            <p>© 2024 HealthCare Plus. All rights reserved.</p>
            <p className="mt-1">
              Registered with the Care Quality Commission (CQC) • Practice Code: GP123456
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-primary-foreground/60">
            <span>🏥 NHS Practice</span>
            <span>✓ CQC Registered</span>
            <span>🔒 GDPR Compliant</span>
            <span>🛡️ Data Protection Act 2018</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentPage('admin')}
              className="text-xs text-primary-foreground/40 hover:text-primary-foreground/80 h-auto p-1"
            >
              Admin
            </Button>
          </div>
        </div>
      </div>

      {/* Emergency Banner */}
      <div className="bg-red-600 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-sm">
            <span className="font-semibold">🚨 Emergency:</span>
            <span>For life-threatening emergencies, call 999 immediately</span>
            <span className="hidden sm:inline">•</span>
            <span>Non-emergency: NHS 111</span>
          </div>
        </div>
      </div>
    </footer>
  );
}