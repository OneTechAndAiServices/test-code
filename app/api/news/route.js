import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

// Mock news articles data for development
const MOCK_NEWS_ARTICLES = [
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

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const category = searchParams.get('category');
    const author = searchParams.get('author');
    const priority = searchParams.get('priority');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;
    
    console.log('📰 Fetching news articles with filters:', { status, category, author, priority, search, page, limit });
    
    let filteredArticles = [...MOCK_NEWS_ARTICLES];
    
    // Apply filters
    if (status) {
      filteredArticles = filteredArticles.filter(article => article.status === status);
    }
    
    if (category) {
      filteredArticles = filteredArticles.filter(article => 
        article.category.toLowerCase().includes(category.toLowerCase())
      );
    }
    
    if (author) {
      filteredArticles = filteredArticles.filter(article => 
        article.author.toLowerCase().includes(author.toLowerCase()) ||
        article.authorId === author
      );
    }
    
    if (priority) {
      filteredArticles = filteredArticles.filter(article => article.priority === priority);
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filteredArticles = filteredArticles.filter(article => 
        article.title.toLowerCase().includes(searchLower) ||
        article.content.toLowerCase().includes(searchLower) ||
        article.excerpt.toLowerCase().includes(searchLower) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }
    
    // Sort by publishedAt date (newest first)
    filteredArticles.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    
    // Apply pagination
    const total = filteredArticles.length;
    const startIndex = (page - 1) * limit;
    const paginatedArticles = filteredArticles.slice(startIndex, startIndex + limit);
    
    console.log(`✅ Returning ${paginatedArticles.length} news articles (${total} total)`);
    
    return NextResponse.json({
      success: true,
      data: paginatedArticles,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
    
  } catch (error) {
    console.error('❌ Get news articles error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news articles' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const articleData = await request.json();
    
    console.log('📰 Creating new news article:', articleData);
    
    // Validate required fields
    const requiredFields = ['title', 'content', 'author'];
    
    for (const field of requiredFields) {
      if (!articleData[field]) {
        return NextResponse.json(
          { error: `${field} is required` },
          { status: 400 }
        );
      }
    }
    
    // Generate excerpt if not provided
    const excerpt = articleData.excerpt || 
      (articleData.content.length > 100 ? 
        articleData.content.substring(0, 100) + '...' : 
        articleData.content
      );
    
    // Create new news article
    const newArticle = {
      id: (MOCK_NEWS_ARTICLES.length + 1).toString(),
      ...articleData,
      excerpt,
      status: articleData.status || 'draft',
      category: articleData.category || 'General',
      tags: articleData.tags || [],
      priority: articleData.priority || 'medium',
      publishedAt: articleData.status === 'published' ? new Date().toISOString() : null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Add to mock data (in real app, this would be saved to database)
    MOCK_NEWS_ARTICLES.push(newArticle);
    
    console.log('✅ News article created successfully:', newArticle.id);
    
    return NextResponse.json({
      success: true,
      message: 'News article created successfully',
      data: newArticle
    }, { status: 201 });
    
  } catch (error) {
    console.error('❌ Create news article error:', error);
    return NextResponse.json(
      { error: 'Failed to create news article' },
      { status: 500 }
    );
  }
}