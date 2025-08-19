import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, AlertCircle, Info, Megaphone, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import apiService from '../lib/apiService';

interface TickerItem {
  id: string;
  message: string;
  type: string;
  priority: 'low' | 'medium' | 'high';
  isActive: boolean;
  startDate: string;
  endDate: string;
  backgroundColor?: string;
  textColor?: string;
  icon?: string;
  link?: string;
  linkText?: string;
  createdAt: string;
  updatedAt: string;
}

interface TickerSettings {
  id: string;
  isEnabled: boolean;
  speed: 'slow' | 'normal' | 'fast' | 'very-fast';
  pauseOnHover: boolean;
  showIcons: boolean;
  showLinks: boolean;
  maxMessages: number;
  rotationInterval: number;
  backgroundColor: string;
  textColor: string;
  height: number;
  position: 'top' | 'bottom';
  updatedAt: string;
}

interface NewsTickerProps {
  items?: TickerItem[];
  settings?: TickerSettings;
}

const defaultSettings: Partial<TickerSettings> = {
  isEnabled: true,
  speed: 'normal',
  pauseOnHover: true,
  showIcons: true,
  showLinks: true,
  maxMessages: 5,
  backgroundColor: '#1e40af',
  textColor: '#ffffff',
  height: 50,
  position: 'top'
};

export function NewsTicker({ items: propItems = [], settings: propSettings }: NewsTickerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [items, setItems] = useState<TickerItem[]>(propItems);
  const [settings, setSettings] = useState<TickerSettings>({ ...defaultSettings, ...propSettings } as TickerSettings);
  const [currentItems, setCurrentItems] = useState<TickerItem[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Fetch ticker data from API
  useEffect(() => {
    const fetchTickerData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('📢 Fetching ticker data from API...');
        const response = await apiService.getTickerMessages({ isActive: true });
        
        if (response.success) {
          if (response.data && response.data.length > 0) {
            setItems(response.data);
            console.log(`✅ Loaded ${response.data.length} ticker messages`);
          }
          
          if (response.settings) {
            setSettings({ ...defaultSettings, ...response.settings } as TickerSettings);
            console.log('✅ Loaded ticker settings');
          }
        } else {
          throw new Error('Failed to fetch ticker data');
        }
      } catch (err) {
        console.error('❌ Error fetching ticker data:', err);
        setError(err.message);
        
        // Fallback to prop data
        if (propItems.length > 0) {
          setItems(propItems);
          console.log('📋 Using fallback ticker data');
        }
        if (propSettings) {
          setSettings({ ...defaultSettings, ...propSettings } as TickerSettings);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTickerData();
  }, [propItems, propSettings]);

  useEffect(() => {
    // Filter active items and check date ranges
    const now = new Date();
    const activeItems = items.filter(item => {
      if (!item.isActive) return false;
      
      const startDate = new Date(item.startDate);
      const endDate = new Date(item.endDate);
      
      return now >= startDate && now <= endDate;
    });

    // Limit to maxMessages and sort by priority
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    const sortedItems = activeItems.sort((a, b) => {
      const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    setCurrentItems(sortedItems.slice(0, settings.maxMessages || 5));
  }, [items, settings.maxMessages]);

  const refreshData = async () => {
    setLoading(true);
    try {
      const response = await apiService.getTickerMessages({ isActive: true });
      if (response.success && response.data) {
        setItems(response.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!settings.isEnabled || !isVisible || currentItems.length === 0) {
    return null;
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="w-4 h-4" />;
      case 'medium':
        return <Megaphone className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  const getMessageIcon = (iconName?: string) => {
    const iconProps = { className: "w-4 h-4" };
    switch (iconName) {
      case 'megaphone':
        return <Megaphone {...iconProps} />;
      case 'alert':
        return <AlertCircle {...iconProps} />;
      case 'info':
        return <Info {...iconProps} />;
      default:
        return <Info {...iconProps} />;
    }
  };

  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-600 text-white border-red-700';
      case 'medium':
        return 'bg-orange-500 text-white border-orange-600';
      default:
        return 'bg-blue-600 text-white border-blue-700';
    }
  };

  const getHighestPriority = () => {
    if (currentItems.some(item => item.priority === 'high')) return 'high';
    if (currentItems.some(item => item.priority === 'medium')) return 'medium';
    return 'low';
  };

  const getSpeedClass = (speed: string) => {
    switch (speed) {
      case 'slow': return 'ticker-slow';
      case 'fast': return 'ticker-fast';
      case 'very-fast': return 'ticker-very-fast';
      default: return 'ticker-normal';
    }
  };

  const highestPriority = getHighestPriority();

  // Create ticker content with separators
  const tickerContent = currentItems.map((item, index) => (
    <React.Fragment key={item.id}>
      <span className="inline-flex items-center gap-2 whitespace-nowrap">
        {settings.showIcons && getMessageIcon(item.icon)}
        <span>{item.message}</span>
        {settings.showLinks && item.link && (
          <a 
            href={item.link} 
            className="text-white/80 hover:text-white underline ml-2 text-sm"
            onClick={(e) => e.stopPropagation()}
          >
            {item.linkText || 'Learn More'}
          </a>
        )}
      </span>
      {index < currentItems.length - 1 && (
        <span className="mx-8 text-white/60">•</span>
      )}
    </React.Fragment>
  ));

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative overflow-hidden"
      >
        <div 
          className={`border-b ${getPriorityStyles(highestPriority)} ${
            highestPriority === 'high' ? 'ticker-emergency-pulse' : ''
          }`}
          style={{
            backgroundColor: settings.backgroundColor,
            color: settings.textColor,
            height: `${settings.height}px`
          }}
        >
          <div className="container mx-auto px-4 h-full">
            <div className="flex items-center gap-4 h-full">
              {/* Priority Label with Live Indicator */}
              <div className="flex items-center gap-2 flex-shrink-0 z-10 bg-inherit px-2">
                {getPriorityIcon(highestPriority)}
                <span className="text-sm font-medium">
                  {highestPriority === 'high' ? 'URGENT' : 
                   highestPriority === 'medium' ? 'NOTICE' : 'INFO'}
                </span>
                <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs ml-2">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1 animate-pulse"></div>
                  Live
                </Badge>
              </div>

              {/* Scrolling Content Container */}
              <div 
                ref={tickerRef}
                className={`flex-1 overflow-hidden relative ${
                  settings.pauseOnHover ? 'ticker-pausable' : ''
                }`}
                onMouseEnter={() => settings.pauseOnHover && setIsPaused(true)}
                onMouseLeave={() => settings.pauseOnHover && setIsPaused(false)}
              >
                <div
                  ref={contentRef}
                  className={`flex items-center gap-8 whitespace-nowrap text-sm ticker-scroll ${getSpeedClass(settings.speed)}`}
                  style={{
                    animationPlayState: isPaused ? 'paused' : 'running',
                    willChange: 'transform'
                  }}
                >
                  {/* Render content multiple times for seamless loop */}
                  {tickerContent}
                  <span className="mx-8 text-white/60">•</span>
                  {tickerContent}
                  <span className="mx-8 text-white/60">•</span>
                  {tickerContent}
                  <span className="mx-8 text-white/60">•</span>
                  {tickerContent}
                </div>
                
                {/* Gradient fade effects */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-current to-transparent opacity-20 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-current to-transparent opacity-20 pointer-events-none"></div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2">
                {/* Refresh Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={refreshData}
                  disabled={loading}
                  className="flex-shrink-0 h-8 w-8 p-0 hover:bg-white/20 text-white z-10"
                  title="Refresh ticker data"
                >
                  <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
                </Button>

                {/* Close Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsVisible(false)}
                  className="flex-shrink-0 h-8 w-8 p-0 hover:bg-white/20 text-white z-10"
                  title="Close ticker"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Error Indicator */}
        {error && (
          <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-1">
            <div className="container mx-auto">
              <p className="text-xs text-yellow-700">
                ⚠️ Ticker data may be outdated: {error}
              </p>
            </div>
          </div>
        )}

        {/* High Priority Pulse Overlay */}
        {highestPriority === 'high' && (
          <motion.div
            className="absolute inset-0 bg-red-600/20 pointer-events-none"
            animate={{
              opacity: [0, 0.3, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        )}

        {/* Development Info */}
        {process.env.NODE_ENV === 'development' && (
          <div className="absolute top-0 right-24 bg-black/50 text-white text-xs px-2 py-1 rounded-b">
            {currentItems.length} messages • Speed: {settings.speed}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

// Export types for admin panel
export type { TickerItem, TickerSettings };