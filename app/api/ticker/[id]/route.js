import { NextResponse } from 'next/server';
import { TICKER_STORAGE, TICKER_SETTINGS } from '../route.js';

export const runtime = 'nodejs';

// GET specific ticker message by ID
export async function GET(request, { params }) {
  try {
    const { id } = params;
    console.log(`📢 Fetching ticker message with ID: ${id}`);
    
    if (id === 'settings') {
      return NextResponse.json({
        success: true,
        data: TICKER_SETTINGS
      });
    }
    
    const message = TICKER_STORAGE.find(m => m.id === id);
    
    if (!message) {
      return NextResponse.json(
        { error: 'Ticker message not found' },
        { status: 404 }
      );
    }
    
    console.log('✅ Ticker message found:', message.message.substring(0, 50) + '...');
    
    return NextResponse.json({
      success: true,
      data: message
    });
    
  } catch (error) {
    console.error('❌ Get ticker message error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch ticker message' },
      { status: 500 }
    );
  }
}

// PUT - Update ticker message
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const updateData = await request.json();
    
    console.log(`📢 Updating ticker message with ID: ${id}`, updateData);
    
    if (id === 'settings') {
      // Update settings
      Object.assign(TICKER_SETTINGS, updateData, {
        updatedAt: new Date().toISOString()
      });
      
      return NextResponse.json({
        success: true,
        message: 'Ticker settings updated successfully',
        data: TICKER_SETTINGS
      });
    }
    
    const messageIndex = TICKER_STORAGE.findIndex(m => m.id === id);
    
    if (messageIndex === -1) {
      return NextResponse.json(
        { error: 'Ticker message not found' },
        { status: 404 }
      );
    }
    
    // Update ticker message
    TICKER_STORAGE[messageIndex] = {
      ...TICKER_STORAGE[messageIndex],
      ...updateData,
      id, // Ensure ID doesn't change
      updatedAt: new Date().toISOString()
    };
    
    console.log('✅ Ticker message updated successfully');
    
    return NextResponse.json({
      success: true,
      message: 'Ticker message updated successfully',
      data: TICKER_STORAGE[messageIndex]
    });
    
  } catch (error) {
    console.error('❌ Update ticker message error:', error);
    return NextResponse.json(
      { error: 'Failed to update ticker message' },
      { status: 500 }
    );
  }
}

// DELETE ticker message
export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    
    console.log(`📢 Deleting ticker message with ID: ${id}`);
    
    const messageIndex = TICKER_STORAGE.findIndex(m => m.id === id);
    
    if (messageIndex === -1) {
      return NextResponse.json(
        { error: 'Ticker message not found' },
        { status: 404 }
      );
    }
    
    const deletedMessage = TICKER_STORAGE[messageIndex];
    TICKER_STORAGE.splice(messageIndex, 1);
    
    console.log('✅ Ticker message deleted successfully');
    
    return NextResponse.json({
      success: true,
      message: 'Ticker message deleted successfully',
      data: deletedMessage
    });
    
  } catch (error) {
    console.error('❌ Delete ticker message error:', error);
    return NextResponse.json(
      { error: 'Failed to delete ticker message' },
      { status: 500 }
    );
  }
}