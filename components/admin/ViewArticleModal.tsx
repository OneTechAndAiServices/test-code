import React from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Eye, 
  Calendar, 
  User, 
  Tag, 
  TrendingUp, 
  MessageSquare, 
  Share2, 
  ImageIcon, 
  Clock, 
  FileText,
  BarChart3,
  Globe,
  Heart,
  Bookmark,
  ExternalLink
} from 'lucide-react';
import { NewsArticle } from './types';

interface ViewArticleModalProps {
  article: NewsArticle;
  onClose: () => void;
  onEdit: () => void;
}

export function ViewArticleModal({ article, onClose, onEdit }: ViewArticleModalProps) {
  // Mock statistics for demo purposes
  const mockStats = {
    totalViews: article.views + Math.floor(Math.random() * 100),
    monthlyViews: Math.floor(Math.random() * 50) + 10,
    weeklyViews: Math.floor(Math.random() * 25) + 5,
    avgReadTime: article.readTime,
    shares: Math.floor(Math.random() * 25) + 5,
    comments: Math.floor(Math.random() * 15) + 2,
    likes: Math.floor(Math.random() * 50) + 10,
    bookmarks: Math.floor(Math.random() * 20) + 3
  };

  return (
    <DialogContent className="max-w-7xl max-h-[90vh] overflow-hidden flex flex-col">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 -m-6 mb-8 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
            <FileText className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <DialogTitle className="text-2xl mb-2">Article Preview</DialogTitle>
            <DialogDescription className="text-green-100 text-lg">
              Complete preview and analytics for "{article.title}"
            </DialogDescription>
          </div>
          <div className="flex gap-2">
            <Badge className="bg-white/20 text-white border-white/30" variant="outline">
              {article.status}
            </Badge>
            {article.featured && (
              <Badge className="bg-yellow-500 text-yellow-50">Featured</Badge>
            )}
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto min-h-0 pb-4">
        <Tabs defaultValue="preview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 h-auto p-1">
            <TabsTrigger value="preview" className="flex flex-col gap-1 py-4">
              <Eye className="w-5 h-5" />
              <span className="text-sm font-medium">Article Preview</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex flex-col gap-1 py-4">
              <BarChart3 className="w-5 h-5" />
              <span className="text-sm font-medium">Analytics</span>
            </TabsTrigger>
            <TabsTrigger value="details" className="flex flex-col gap-1 py-4">
              <FileText className="w-5 h-5" />
              <span className="text-sm font-medium">Details</span>
            </TabsTrigger>
          </TabsList>

          {/* Article Preview Tab */}
          <TabsContent value="preview" className="space-y-8">
            <div className="max-w-4xl mx-auto">
              <Card className="overflow-hidden">
                <CardContent className="p-8">
                  <div className="max-w-3xl mx-auto space-y-6">
                    {/* Featured Image */}
                    {article.image && (
                      <div className="aspect-video rounded-xl overflow-hidden border shadow-lg">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    
                    {/* Article Badges */}
                    <div className="flex items-center gap-3 flex-wrap">
                      <Badge variant="outline" className="text-sm">
                        {article.category}
                      </Badge>
                      {article.featured && (
                        <Badge className="bg-yellow-500 text-yellow-50">Featured</Badge>
                      )}
                      <Badge variant={article.status === 'Published' ? 'default' : 'secondary'}>
                        {article.status}
                      </Badge>
                    </div>
                    
                    {/* Article Title */}
                    <h1 className="text-4xl font-bold leading-tight">{article.title}</h1>
                    
                    {/* Article Meta */}
                    <div className="flex items-center gap-4 text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {article.author}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(article.publishDate).toLocaleDateString()}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {article.readTime}
                      </span>
                      {article.views > 0 && (
                        <>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {article.views} views
                          </span>
                        </>
                      )}
                    </div>
                    
                    {/* Article Excerpt */}
                    <p className="text-xl text-muted-foreground leading-relaxed">{article.excerpt}</p>
                    
                    <Separator />
                    
                    {/* Article Content */}
                    <div className="prose prose-lg max-w-none">
                      <div className="whitespace-pre-wrap leading-relaxed">{article.content}</div>
                    </div>
                    
                    {/* Article Tags */}
                    {article.tags.length > 0 && (
                      <div className="border-t pt-6">
                        <h4 className="font-medium mb-3">Related Topics:</h4>
                        <div className="flex flex-wrap gap-2">
                          {article.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-sm">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-8">
            <div className="max-w-6xl mx-auto space-y-8">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Article Performance</h3>
                <p className="text-muted-foreground">Detailed analytics and engagement metrics</p>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Eye className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="text-3xl font-bold text-blue-600 mb-1">{mockStats.totalViews}</div>
                    <p className="text-sm text-muted-foreground font-medium">Total Views</p>
                    <p className="text-xs text-green-600 mt-1">+12% this month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="text-3xl font-bold text-green-600 mb-1">{mockStats.monthlyViews}</div>
                    <p className="text-sm text-muted-foreground font-medium">This Month</p>
                    <p className="text-xs text-green-600 mt-1">+{mockStats.weeklyViews} this week</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Share2 className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="text-3xl font-bold text-purple-600 mb-1">{mockStats.shares}</div>
                    <p className="text-sm text-muted-foreground font-medium">Total Shares</p>
                    <p className="text-xs text-purple-600 mt-1">Social media</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageSquare className="w-6 h-6 text-orange-600" />
                    </div>
                    <div className="text-3xl font-bold text-orange-600 mb-1">{mockStats.comments}</div>
                    <p className="text-sm text-muted-foreground font-medium">Comments</p>
                    <p className="text-xs text-orange-600 mt-1">Engagement</p>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Analytics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Engagement Metrics */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="w-5 h-5" />
                      Reader Engagement
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Average Read Time:</span>
                        <span className="font-medium">{mockStats.avgReadTime}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Likes:</span>
                        <span className="font-medium">{mockStats.likes}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Bookmarks:</span>
                        <span className="font-medium">{mockStats.bookmarks}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Word Count:</span>
                        <span className="font-medium">{article.content.split(' ').length}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Character Count:</span>
                        <span className="font-medium">{article.content.length}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Content Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Content Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm font-medium text-muted-foreground block mb-1">Category</span>
                        <Badge variant="outline">{article.category}</Badge>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-muted-foreground block mb-1">Author</span>
                        <span className="font-medium">{article.author}</span>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-muted-foreground block mb-1">Publication Date</span>
                        <span className="font-medium">{new Date(article.publishDate).toLocaleDateString()}</span>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-muted-foreground block mb-1">Status</span>
                        <Badge variant={article.status === 'Published' ? 'default' : 'secondary'}>
                          {article.status}
                        </Badge>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-muted-foreground block mb-1">Featured</span>
                        <Badge variant={article.featured ? 'default' : 'outline'}>
                          {article.featured ? 'Yes' : 'No'}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Tags and Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Article Tags */}
                {article.tags.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Tag className="w-5 h-5" />
                        Article Tags ({article.tags.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {article.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-sm">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="w-5 h-5" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start" onClick={onEdit}>
                      <FileText className="w-4 h-4 mr-2" />
                      Edit Article
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View on Website
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Article
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      View Comments
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Details Tab */}
          <TabsContent value="details" className="space-y-8">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Article Information</h3>
                <p className="text-muted-foreground">Technical details and metadata</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Basic Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Basic Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Article ID</Label>
                      <p className="text-base mt-1 font-mono">{article.id}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Article Title</Label>
                      <p className="text-base mt-1">{article.title}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">URL Slug</Label>
                      <p className="text-base mt-1 font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                        /news/{article.slug}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Article Summary</Label>
                      <p className="text-base mt-1">{article.excerpt}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Featured Image */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ImageIcon className="w-5 h-5" />
                      Featured Image
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {article.image ? (
                      <div className="space-y-3">
                        <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden border">
                          <img
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="text-center">
                          <Button variant="outline" size="sm">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View Full Size
                          </Button>
                        </div>
                        <p className="text-sm text-muted-foreground text-center">
                          Featured image displayed at the top of the article
                        </p>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
                        <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p className="font-medium">No Featured Image</p>
                        <p className="text-sm">This article doesn't have a featured image</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Publication Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Publication Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="font-medium text-lg mb-1">{article.category}</div>
                      <p className="text-sm text-muted-foreground">Category</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="font-medium text-lg mb-1">{article.author}</div>
                      <p className="text-sm text-muted-foreground">Author</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="font-medium text-lg mb-1">{article.readTime}</div>
                      <p className="text-sm text-muted-foreground">Read Time</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <DialogFooter className="flex-shrink-0 pt-6 border-t bg-gray-50 -m-6 mt-4 p-6 gap-3">
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
        <Button onClick={onEdit}>
          <FileText className="w-4 h-4 mr-2" />
          Edit Article
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={className}>{children}</span>;
}