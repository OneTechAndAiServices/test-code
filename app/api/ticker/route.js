import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

// In-memory storage for development
let TICKER_STORAGE = [
  {
    id: '1',
    message: 'New COVID-19 vaccines available - Book your appointment today!',
    type: 'announcement',
    priority: 'high',
    isActive: true,
    startDate: new Date('2024-01-01T00:00:00Z').toISOString(),
    endDate: new Date('2024-12-31T23:59:59Z').toISOString(),
    backgroundColor: '#dc2626',
    textColor: '#ffffff',
    icon: 'megaphone',
    link: '/services',
    linkText: 'Book Now',
    createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-01T00:00:00Z').toISOString()
  },
  {
    id: '2',
    message: 'Practice hours extended: 7AM-8PM Monday to Friday',
    type: 'info',
    priority: 'medium',
    isActive: true,
    startDate: new Date('2024-01-01T00:00:00Z').toISOString(),
    endDate: new Date('2024-03-31T23:59:59Z').toISOString(),
    backgroundColor: '#0066cc',
    textColor: '#ffffff',
    icon: 'clock',
    link: '/contact',
    linkText: 'Contact Us',
    createdAt: new Date('2024-01-02T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-02T00:00:00Z').toISOString()
  },
  {
    id: '3',
    message: 'Flu vaccination campaign starts Monday - Protect yourself and your loved ones',
    type: 'health-alert',
    priority: 'high',
    isActive: true,
    startDate: new Date('2024-01-01T00:00:00Z').toISOString(),
    endDate: new Date('2024-04-30T23:59:59Z').toISOString(),
    backgroundColor: '#059669',
    textColor: '#ffffff',
    icon: 'syringe',
    link: '/services',
    linkText: 'Learn More',
    createdAt: new Date('2024-01-03T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-03T00:00:00Z').toISOString()
  }
];

// Ticker settings
let TICKER_SETTINGS = {
  id: 'default',
  isEnabled: true,
  speed: 'normal', // slow, normal, fast, very-fast
  pauseOnHover: true,
  showIcons: true,
  showLinks: true,
  maxMessages: 5,
  rotationInterval: 10, // seconds
  backgroundColor: '#1e40af',
  textColor: '#ffffff',
  height: 50,
  position: 'top', // top, bottom
  updatedAt: new Date().toISOString()
};

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type'); // 'messages' or 'settings'
    const isActive = searchParams.get('isActive');
    const priority = searchParams.get('priority');
    
    console.log('📢 Fetching ticker data:', { type, isActive, priority });
    
    if (type === 'settings') {
      return NextResponse.json({
        success: true,
        data: TICKER_SETTINGS
      });
    }
    
    // Default to messages
    let filteredMessages = [...TICKER_STORAGE];
    
    // Apply filters
    if (isActive !== null) {
      const isActiveBoolean = isActive === 'true';
      filteredMessages = filteredMessages.filter(message => message.isActive === isActiveBoolean);
    }
    
    if (priority) {
      filteredMessages = filteredMessages.filter(message => message.priority === priority);
    }
    
    // Filter by date range (only show active messages within date range)
    const now = new Date();
    filteredMessages = filteredMessages.filter(message => {
      if (!message.isActive) return false;
      const startDate = new Date(message.startDate);
      const endDate = new Date(message.endDate);
      return now >= startDate && now <= endDate;
    });
    
    // Sort by priority (high first) then by creation date
    filteredMessages.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
    
    console.log(`✅ Returning ${filteredMessages.length} ticker messages`);
    
    return NextResponse.json({
      success: true,
      data: filteredMessages,
      settings: TICKER_SETTINGS
    });
    
  } catch (error) {
    console.error('❌ Get ticker data error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch ticker data' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const requestData = await request.json();
    
    console.log('📢 Creating new ticker item:', requestData);
    
    if (requestData.type === 'settings') {
      // Update ticker settings
      TICKER_SETTINGS = {
        ...TICKER_SETTINGS,
        ...requestData.data,
        updatedAt: new Date().toISOString()
      };
      
      console.log('✅ Ticker settings updated successfully');
      
      return NextResponse.json({
        success: true,
        message: 'Ticker settings updated successfully',
        data: TICKER_SETTINGS
      });
    }
    
    // Create new ticker message
    const messageData = requestData;
    
    // Validate required fields
    const requiredFields = ['message', 'type', 'priority'];
    
    for (const field of requiredFields) {
      if (!messageData[field]) {
        return NextResponse.json(
          { error: `${field} is required` },
          { status: 400 }
        );
      }
    }
    
    // Create new ticker message
    const newMessage = {
      id: (TICKER_STORAGE.length + 1).toString(),
      ...messageData,
      isActive: messageData.isActive !== false, // Default to true
      startDate: messageData.startDate || new Date().toISOString(),
      endDate: messageData.endDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
      backgroundColor: messageData.backgroundColor || '#0066cc',
      textColor: messageData.textColor || '#ffffff',
      icon: messageData.icon || 'megaphone',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Add to storage
    TICKER_STORAGE.push(newMessage);
    
    console.log('✅ Ticker message created successfully:', newMessage.id);
    
    return NextResponse.json({
      success: true,
      message: 'Ticker message created successfully',
      data: newMessage
    }, { status: 201 });
    
  } catch (error) {
    console.error('❌ Create ticker item error:', error);
    return NextResponse.json(
      { error: 'Failed to create ticker item' },
      { status: 500 }
    );
  }
}

// Export storage for ID route to access
export { TICKER_STORAGE, TICKER_SETTINGS };