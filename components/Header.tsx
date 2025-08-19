import React from 'react';
import { Button } from './ui/button';
import { Phone, Clock, MapPin } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  brandingAssets?: any;
}

export function Header({ currentPage, setCurrentPage, brandingAssets }: HeaderProps) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'news', label: 'News' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="bg-white shadow-sm border-b">
      {/* Top bar with contact info */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+44 123 456 7890</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Mon-Fri: 8AM-6PM</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">123 Healthcare St, Medical District</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setCurrentPage('doctor')}
              >
                Doctor Portal
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setCurrentPage('admin')}
              >
                Admin Login
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-semibold">GP</span>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-primary">HealthCare Plus</h1>
              <p className="text-sm text-muted-foreground">Your Family Medical Practice</p>
            </div>
          </div>

          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={currentPage === item.id ? "default" : "ghost"}
                onClick={() => setCurrentPage(item.id)}
                className="px-4 py-2"
              >
                {item.label}
              </Button>
            ))}
            <Button className="ml-4" size="sm">
              Book Appointment
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}