import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Calendar, 
  Clock, 
  Search, 
  Filter,
  User,
  ArrowRight,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  RefreshCw,
  AlertTriangle
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import apiService from '../lib/apiService';

interface NewsArticle {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  authorId: string;
  publishedAt: string;
  status: string;
  category: string;
  tags: string[];
  priority: string;
  featuredImage?: string;
  createdAt: string;
  updatedAt: string;
}

interface NewsPageProps {
  articles?: NewsArticle[];
}

export function NewsPage({ articles: propArticles = [] }: NewsPageProps) {
  const [articles, setArticles] = useState<NewsArticle[]>(propArticles);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch news articles from API
  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('📰 Fetching news articles from API...');
        const response = await apiService.getNews({ status: 'published' });
        
        if (response.success && response.data) {
          setArticles(response.data);
          console.log(`✅ Loaded ${response.data.length} news articles`);
        } else {
          throw new Error('Failed to fetch news articles');
        }
      } catch (err) {
        console.error('❌ Error fetching news:', err);
        setError(err.message);
        
        // Fallback to prop articles
        if (propArticles.length > 0) {
          setArticles(propArticles);
          console.log('📋 Using fallback news data');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [propArticles]);

  // Get unique categories from articles
  const categories = ['All', ...new Set(articles.map(article => article.category))];

  // Filter news based on search and category
  const filteredNews = React.useMemo(() => {
    let filtered = articles;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(article => article.category === selectedCategory);
    }

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchLower) ||
        article.excerpt.toLowerCase().includes(searchLower) ||
        article.content.toLowerCase().includes(searchLower) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    // Sort by publish date (newest first)
    return filtered.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  }, [articles, searchTerm, selectedCategory]);

  const featuredArticles = filteredNews.filter(article => article.priority === 'high');
  const regularArticles = filteredNews.filter(article => article.priority !== 'high');

  const handleRefresh = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.getNews({ status: 'published' });
      if (response.success && response.data) {
        setArticles(response.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const calculateReadTime = (content: string) => {
    const words = content.split(' ').length;
    const readTime = Math.ceil(words / 200); // Average reading speed
    return `${readTime} min read`;
  };

  if (loading) {
    return (
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <RefreshCw className="w-8 h-8 mx-auto mb-4 animate-spin" />
            <h2 className="text-xl font-semibold mb-2">Loading News...</h2>
            <p className="text-muted-foreground">Please wait while we fetch the latest news articles.</p>
          </div>
        </div>
      </div>
    );
  }

  if (error && articles.length === 0) {
    return (
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <AlertTriangle className="w-8 h-8 mx-auto mb-4 text-red-500" />
            <h2 className="text-xl font-semibold mb-2">Unable to Load News</h2>
            <p className="text-muted-foreground mb-4">
              There was an error loading the news articles: {error}
            </p>
            <Button onClick={handleRefresh}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">Latest News & Updates</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay informed with the latest health news, practice updates, and wellness tips from our healthcare professionals.
          </p>
          {error && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-700">
                ⚠️ Some news data may be outdated. Last updated data is being displayed.
              </p>
            </div>
          )}
        </div>

        {/* Real-time indicator */}
        <div className="text-center mb-8">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            Live News Data
          </Badge>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleRefresh}
            className="ml-2"
            disabled={loading}
          >
            <RefreshCw className={`w-3 h-3 mr-1 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search articles, topics, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Articles Count */}
        <div className="text-center mb-8">
          <p className="text-sm text-muted-foreground">
            Showing {filteredNews.length} of {articles.length} published articles
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
          </p>
        </div>

        {/* Featured Articles */}
        {featuredArticles.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1 h-6 bg-primary rounded-full"></div>
              <h2 className="text-2xl font-bold">Featured Articles</h2>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-6">
              {featuredArticles.map((article, index) => (
                <Card key={article.id} className={`overflow-hidden relative ${index === 0 ? 'lg:col-span-2' : ''}`}>
                  {/* Live Data Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                      Live
                    </Badge>
                  </div>

                  <div className={`${index === 0 ? 'lg:flex' : ''}`}>
                    <div className={`${index === 0 ? 'lg:w-1/2' : ''} relative`}>
                      <ImageWithFallback
                        src={article.featuredImage || 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800'}
                        alt={article.title}
                        className={`w-full object-cover ${index === 0 ? 'h-64 lg:h-full' : 'h-48'}`}
                      />
                      <Badge className="absolute top-4 left-4 bg-red-500 hover:bg-red-600">
                        Featured
                      </Badge>
                    </div>
                    <div className={`${index === 0 ? 'lg:w-1/2' : ''} p-6`}>
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="secondary">{article.category}</Badge>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 mr-1" />
                          {formatDate(article.publishedAt)}
                        </div>
                      </div>
                      
                      <h3 className={`font-bold mb-3 ${index === 0 ? 'text-xl lg:text-2xl' : 'text-lg'}`}>
                        {article.title}
                      </h3>
                      
                      <p className="text-muted-foreground mb-4 line-clamp-3">
                        {article.excerpt}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {article.tags.slice(0, 3).map((tag, tagIndex) => (
                          <Badge key={tagIndex} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {article.author}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {calculateReadTime(article.content)}
                          </div>
                        </div>
                        <Button size="sm">
                          Read More <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Regular Articles */}
        {regularArticles.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1 h-6 bg-primary rounded-full"></div>
              <h2 className="text-2xl font-bold">Latest Articles</h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularArticles.map((article) => (
                <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow relative">
                  {/* Live Data Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs">
                      Live
                    </Badge>
                  </div>

                  <div className="relative">
                    <ImageWithFallback
                      src={article.featuredImage || 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800'}
                      alt={article.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary">{article.category}</Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      <Button size="sm" variant="ghost" className="w-8 h-8 p-0 bg-white/80 hover:bg-white">
                        <Bookmark className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="w-8 h-8 p-0 bg-white/80 hover:bg-white">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Calendar className="w-4 h-4" />
                      {formatDate(article.publishedAt)}
                    </div>
                    
                    <h3 className="font-bold mb-3 line-clamp-2">
                      {article.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4 line-clamp-3 text-sm">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {article.tags.slice(0, 2).map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {article.tags.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{article.tags.length - 2}
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <User className="w-3 h-3" />
                        {article.author}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {calculateReadTime(article.content)}
                      </div>
                    </div>
                  </CardContent>
                  
                  <div className="px-6 pb-4">
                    <Button size="sm" className="w-full">
                      Read Article <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {filteredNews.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No articles found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or browse all categories.
            </p>
            <Button 
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Newsletter Signup */}
        <Card className="mt-12 bg-primary text-primary-foreground">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="mb-6 text-primary-foreground/80">
              Subscribe to our newsletter to receive the latest health news and practice updates directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                placeholder="Your email address"
                className="bg-white text-foreground border-white"
              />
              <Button variant="secondary" size="sm">
                Subscribe
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}