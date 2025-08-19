import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

// In-memory storage for development (in production, this would be a database)
let NEWS_STORAGE = [
  {
    id: '1',
    title: 'New COVID-19 Vaccination Schedule Available',
    content: 'We are pleased to announce that our practice is now offering updated COVID-19 vaccinations. Please contact reception to book your appointment.',
    excerpt: 'Updated COVID-19 vaccinations now available at our practice.',
    author: 'Dr. Sarah Johnson',
    authorId: '1',
    publishedAt: new Date('2024-01-15T10:00:00Z').toISOString(),
    status: 'published',
    category: 'Health Updates',
    tags: ['COVID-19', 'Vaccination', 'Public Health'],
    priority: 'high',
    featuredImage: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800',
    createdAt: new Date('2024-01-14T10:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-15T10:00:00Z').toISOString()
  },
  {
    id: '2',
    title: 'Extended Practice Hours During Winter Months',
    content: 'To better serve our patients during the busy winter season, we are extending our practice hours. We will now be open from 7:00 AM to 8:00 PM Monday through Friday.',
    excerpt: 'Practice hours extended during winter months for better patient care.',
    author: 'Practice Manager',
    authorId: 'admin_1',
    publishedAt: new Date('2024-01-10T14:30:00Z').toISOString(),
    status: 'published',
    category: 'Practice Updates',
    tags: ['Practice Hours', 'Winter', 'Patient Care'],
    priority: 'medium',
    featuredImage: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800',
    createdAt: new Date('2024-01-09T14:30:00Z').toISOString(),
    updatedAt: new Date('2024-01-10T14:30:00Z').toISOString()
  },
  {
    id: '3',
    title: 'Flu Season Preparation: Book Your Appointment',
    content: 'Flu season is approaching. We strongly recommend all eligible patients to book their flu vaccination appointment as early as possible.',
    excerpt: 'Flu vaccination appointments now available for the upcoming season.',
    author: 'Dr. Michael Chen',
    authorId: '2',
    publishedAt: new Date('2024-01-08T09:15:00Z').toISOString(),
    status: 'published',
    category: 'Health Updates',
    tags: ['Flu Vaccination', 'Prevention', 'Seasonal Health'],
    priority: 'high',
    featuredImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800',
    createdAt: new Date('2024-01-07T09:15:00Z').toISOString(),
    updatedAt: new Date('2024-01-08T09:15:00Z').toISOString()
  },
  {
    id: '4',
    title: 'New Pediatric Specialist Joins Our Team',
    content: 'We are delighted to welcome Dr. Emily Rodriguez to our team. Dr. Rodriguez specializes in pediatric care and will be seeing patients starting February 1st.',
    excerpt: 'New pediatric specialist Dr. Emily Rodriguez joins our medical team.',
    author: 'Practice Manager',
    authorId: 'admin_1',
    publishedAt: new Date('2024-01-05T11:00:00Z').toISOString(),
    status: 'published',
    category: 'Team Updates',
    tags: ['New Doctor', 'Pediatrics', 'Team'],
    priority: 'medium',
    featuredImage: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800',
    createdAt: new Date('2024-01-04T11:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-05T11:00:00Z').toISOString()
  }
];

// GET specific news article by ID
export async function GET(request, { params }) {
  try {
    const { id } = params;
    console.log(`📰 Fetching news article with ID: ${id}`);
    
    const article = NEWS_STORAGE.find(a => a.id === id);
    
    if (!article) {
      return NextResponse.json(
        { error: 'News article not found' },
        { status: 404 }
      );
    }
    
    console.log('✅ News article found:', article.title);
    
    return NextResponse.json({
      success: true,
      data: article
    });
    
  } catch (error) {
    console.error('❌ Get news article error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news article' },
      { status: 500 }
    );
  }
}

// PUT - Update news article
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const updateData = await request.json();
    
    console.log(`📰 Updating news article with ID: ${id}`, updateData);
    
    const articleIndex = NEWS_STORAGE.findIndex(a => a.id === id);
    
    if (articleIndex === -1) {
      return NextResponse.json(
        { error: 'News article not found' },
        { status: 404 }
      );
    }
    
    // Generate excerpt if content changed and no excerpt provided
    if (updateData.content && !updateData.excerpt) {
      updateData.excerpt = updateData.content.length > 100 
        ? updateData.content.substring(0, 100) + '...' 
        : updateData.content;
    }
    
    // Update publishedAt if status changed to published
    if (updateData.status === 'published' && NEWS_STORAGE[articleIndex].status !== 'published') {
      updateData.publishedAt = new Date().toISOString();
    }
    
    // Update article
    NEWS_STORAGE[articleIndex] = {
      ...NEWS_STORAGE[articleIndex],
      ...updateData,
      id, // Ensure ID doesn't change
      updatedAt: new Date().toISOString()
    };
    
    console.log('✅ News article updated successfully:', NEWS_STORAGE[articleIndex].title);
    
    return NextResponse.json({
      success: true,
      message: 'News article updated successfully',
      data: NEWS_STORAGE[articleIndex]
    });
    
  } catch (error) {
    console.error('❌ Update news article error:', error);
    return NextResponse.json(
      { error: 'Failed to update news article' },
      { status: 500 }
    );
  }
}

// DELETE news article
export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    
    console.log(`📰 Deleting news article with ID: ${id}`);
    
    const articleIndex = NEWS_STORAGE.findIndex(a => a.id === id);
    
    if (articleIndex === -1) {
      return NextResponse.json(
        { error: 'News article not found' },
        { status: 404 }
      );
    }
    
    const deletedArticle = NEWS_STORAGE[articleIndex];
    NEWS_STORAGE.splice(articleIndex, 1);
    
    console.log('✅ News article deleted successfully:', deletedArticle.title);
    
    return NextResponse.json({
      success: true,
      message: 'News article deleted successfully',
      data: deletedArticle
    });
    
  } catch (error) {
    console.error('❌ Delete news article error:', error);
    return NextResponse.json(
      { error: 'Failed to delete news article' },
      { status: 500 }
    );
  }
}

// Export storage for main route to access
export { NEWS_STORAGE };