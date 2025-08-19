import React, { useState, useEffect } from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import { 
  X, 
  Upload, 
  ImageIcon, 
  Save, 
  Eye, 
  Calendar, 
  User, 
  Tag, 
  FileText, 
  Clock, 
  BookOpen,
  Edit3,
  Settings,
  Plus,
  BarChart3
} from 'lucide-react';
import { NewsArticle } from './types';
import { handleImageUpload, removeUploadedImage, generateSlug, estimateReadTime } from './helpers';
import { ARTICLE_CATEGORIES, AUTHORS } from './constants';

interface EditArticleModalProps {
  article: NewsArticle;
  newsArticles: NewsArticle[];
  setNewsArticles: (articles: NewsArticle[]) => void;
  onClose: () => void;
}

interface EditArticleForm {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishDate: string;
  status: string;
  featured: boolean;
  image: string;
  tags: string[];
  readTime: string;
}

export function EditArticleModal({ article, newsArticles, setNewsArticles, onClose }: EditArticleModalProps) {
  const [editArticleForm, setEditArticleForm] = useState<EditArticleForm>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: '',
    author: '',
    publishDate: new Date().toISOString().split('T')[0],
    status: 'Draft',
    featured: false,
    image: '',
    tags: [],
    readTime: ''
  });

  const [currentTag, setCurrentTag] = useState('');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [uploadingImage, setUploadingImage] = useState(false);

  // Initialize form with article data
  useEffect(() => {
    if (article) {
      setEditArticleForm({
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt,
        content: article.content,
        category: article.category,
        author: article.author,
        publishDate: article.publishDate,
        status: article.status,
        featured: article.featured,
        image: article.image,
        tags: [...article.tags],
        readTime: article.readTime
      });
      setImagePreview(article.image);
    }
  }, [article]);

  const validateForm = () => {
    if (!editArticleForm.title.trim()) {
      alert('Please enter article title');
      return false;
    }
    if (!editArticleForm.excerpt.trim()) {
      alert('Please enter article excerpt');
      return false;
    }
    if (!editArticleForm.content.trim()) {
      alert('Please enter article content');
      return false;
    }
    if (!editArticleForm.category) {
      alert('Please select a category');
      return false;
    }
    if (!editArticleForm.author) {
      alert('Please select an author');
      return false;
    }
    return true;
  };

  const handleUpdateArticle = () => {
    if (!validateForm()) return;

    const updatedArticle: NewsArticle = {
      ...article,
      title: editArticleForm.title,
      slug: editArticleForm.slug,
      excerpt: editArticleForm.excerpt,
      content: editArticleForm.content,
      category: editArticleForm.category,
      author: editArticleForm.author,
      publishDate: editArticleForm.publishDate,
      status: editArticleForm.status,
      featured: editArticleForm.featured,
      image: editArticleForm.image,
      tags: editArticleForm.tags,
      readTime: editArticleForm.readTime
    };

    const updatedArticles = newsArticles.map(a => a.id === article.id ? updatedArticle : a);
    setNewsArticles(updatedArticles);
    onClose();
    
    setTimeout(() => {
      alert(`✅ "${updatedArticle.title}" has been successfully updated!`);
    }, 300);
  };

  const addTag = () => {
    if (currentTag.trim() && !editArticleForm.tags.includes(currentTag.trim())) {
      setEditArticleForm(prev => ({
        ...prev,
        tags: [...prev.tags, currentTag.trim()]
      }));
      setCurrentTag('');
    }
  };

  const removeTag = (index: number) => {
    setEditArticleForm(prev => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index)
    }));
  };

  // Auto-generate slug when title changes
  const handleTitleChange = (title: string) => {
    setEditArticleForm(prev => ({
      ...prev,
      title,
      slug: generateSlug(title)
    }));
  };

  // Auto-estimate read time when content changes
  const handleContentChange = (content: string) => {
    setEditArticleForm(prev => ({
      ...prev,
      content,
      readTime: estimateReadTime(content)
    }));
  };

  return (
    <DialogContent className="max-w-7xl max-h-[90vh] overflow-hidden flex flex-col">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-6 -m-6 mb-8 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
            <Edit3 className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <DialogTitle className="text-2xl mb-2">Edit Article</DialogTitle>
            <DialogDescription className="text-orange-100 text-lg">
              Update "{article.title}" content and settings
            </DialogDescription>
          </div>
          <div className="flex gap-2">
            <Badge className="bg-white/20 text-white border-white/30" variant="outline">
              Last updated: {new Date(article.publishDate).toLocaleDateString()}
            </Badge>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto min-h-0 pb-4">
        <Tabs defaultValue="content" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 h-auto p-1">
            <TabsTrigger value="content" className="flex flex-col gap-1 py-4">
              <FileText className="w-5 h-5" />
              <span className="text-sm font-medium">Content</span>
            </TabsTrigger>
            <TabsTrigger value="media" className="flex flex-col gap-1 py-4">
              <ImageIcon className="w-5 h-5" />
              <span className="text-sm font-medium">Media</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex flex-col gap-1 py-4">
              <Settings className="w-5 h-5" />
              <span className="text-sm font-medium">Settings</span>
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex flex-col gap-1 py-4">
              <Eye className="w-5 h-5" />
              <span className="text-sm font-medium">Preview</span>
            </TabsTrigger>
          </TabsList>

          {/* Content Tab */}
          <TabsContent value="content" className="space-y-8">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Edit Article Content</h3>
                <p className="text-muted-foreground">Modify your article title, summary, and main content</p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="edit-article-title" className="text-base font-medium">Article Title *</Label>
                    <Input
                      id="edit-article-title"
                      value={editArticleForm.title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      placeholder="Enter a compelling article title..."
                      className="text-lg h-12"
                    />
                    <p className="text-sm text-muted-foreground">
                      Make it engaging and informative - this is what readers see first
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="edit-article-slug" className="text-base font-medium">URL Slug</Label>
                    <Input
                      id="edit-article-slug"
                      value={editArticleForm.slug}
                      onChange={(e) => setEditArticleForm(prev => ({ ...prev, slug: e.target.value }))}
                      placeholder="url-friendly-slug"
                      className="font-mono"
                    />
                    <p className="text-sm text-muted-foreground">
                      Auto-generated from title. This will be part of your article's web address.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="edit-article-excerpt" className="text-base font-medium">Article Summary *</Label>
                    <Textarea
                      id="edit-article-excerpt"
                      value={editArticleForm.excerpt}
                      onChange={(e) => setEditArticleForm(prev => ({ ...prev, excerpt: e.target.value }))}
                      placeholder="Write a brief, engaging summary of your article (2-3 sentences)..."
                      rows={3}
                      className="resize-none"
                    />
                    <p className="text-sm text-muted-foreground">
                      This appears in article previews and search results
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Edit3 className="w-5 h-5" />
                    Main Content
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit-article-content" className="text-base font-medium">Full Article Content *</Label>
                    <Textarea
                      id="edit-article-content"
                      value={editArticleForm.content}
                      onChange={(e) => handleContentChange(e.target.value)}
                      placeholder="Write your complete article content here..."
                      rows={20}
                      className="resize-none text-base leading-relaxed"
                    />
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">
                        {editArticleForm.content.length} characters • {editArticleForm.content.split(' ').filter(word => word.length > 0).length} words
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Estimated read time: {editArticleForm.readTime || 'Auto-calculated'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Media Tab */}
          <TabsContent value="media" className="space-y-8">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Featured Image</h3>
                <p className="text-muted-foreground">Update or change the article's featured image</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Current Image & Upload */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ImageIcon className="w-5 h-5" />
                      Current Featured Image
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="aspect-video border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center bg-gray-50 relative overflow-hidden hover:border-gray-400 transition-colors">
                      {imagePreview ? (
                        <div className="relative w-full h-full">
                          <img
                            src={imagePreview}
                            alt="Article preview"
                            className="w-full h-full object-cover rounded-lg"
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="absolute top-3 right-3"
                            onClick={() => removeUploadedImage(
                              setImagePreview,
                              () => setEditArticleForm(prev => ({ ...prev, image: '' })),
                              'edit-article-image-upload'
                            )}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="text-center p-8">
                          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                          <h4 className="text-lg font-medium mb-2">No Featured Image</h4>
                          <p className="text-sm text-gray-500 mb-4">
                            Upload an image to represent your article
                          </p>
                          <Button variant="outline" asChild>
                            <label htmlFor="edit-article-image-upload" className="cursor-pointer">
                              Choose File
                            </label>
                          </Button>
                        </div>
                      )}
                      {uploadingImage && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-xl">
                          <div className="text-center text-white">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
                            <p className="text-sm">Uploading...</p>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <input
                      id="edit-article-image-upload"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(
                        e,
                        setImagePreview,
                        setUploadingImage,
                        (url) => setEditArticleForm(prev => ({ ...prev, image: url })),
                        5 * 1024 * 1024
                      )}
                      className="hidden"
                    />

                    <div className="text-center space-y-2">
                      <Button 
                        variant="outline" 
                        onClick={() => document.getElementById('edit-article-image-upload')?.click()}
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        {imagePreview ? 'Change Image' : 'Upload Image'}
                      </Button>
                      {imagePreview && (
                        <div className="text-xs text-muted-foreground">
                          Current image will be replaced when you upload a new one
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Guidelines */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Image Guidelines
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="font-medium text-blue-900">Recommended Size</div>
                        <div className="text-sm text-blue-700">800x600 pixels</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="font-medium text-green-900">Max File Size</div>
                        <div className="text-sm text-green-700">5 MB</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="font-medium text-purple-900">Aspect Ratio</div>
                        <div className="text-sm text-purple-700">16:9 or 4:3</div>
                      </div>
                      <div className="text-center p-4 bg-orange-50 rounded-lg">
                        <div className="font-medium text-orange-900">Formats</div>
                        <div className="text-sm text-orange-700">JPG, PNG, WebP</div>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="font-medium mb-3">Best Practices:</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>Use professional, relevant medical imagery</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>Ensure images are high-quality and clear</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>Avoid copyrighted material</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>Consider mobile device visibility</span>
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-8">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Article Settings</h3>
                <p className="text-muted-foreground">Update publication details and categorization</p>
              </div>

              {/* Publication Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Publication Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="edit-article-category" className="text-base font-medium">Category *</Label>
                      <Select
                        value={editArticleForm.category}
                        onValueChange={(value) => setEditArticleForm(prev => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {ARTICLE_CATEGORIES.map((category) => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="edit-article-author" className="text-base font-medium">Author *</Label>
                      <Select
                        value={editArticleForm.author}
                        onValueChange={(value) => setEditArticleForm(prev => ({ ...prev, author: value }))}
                      >
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Select author" />
                        </SelectTrigger>
                        <SelectContent>
                          {AUTHORS.map((author) => (
                            <SelectItem key={author} value={author}>{author}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="edit-article-date" className="text-base font-medium">Publish Date</Label>
                      <Input
                        id="edit-article-date"
                        type="date"
                        value={editArticleForm.publishDate}
                        onChange={(e) => setEditArticleForm(prev => ({ ...prev, publishDate: e.target.value }))}
                        className="h-11"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="edit-article-status" className="text-base font-medium">Publication Status</Label>
                      <Select
                        value={editArticleForm.status}
                        onValueChange={(value) => setEditArticleForm(prev => ({ ...prev, status: value }))}
                      >
                        <SelectTrigger className="h-11">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Draft">Draft</SelectItem>
                          <SelectItem value="Published">Published</SelectItem>
                          <SelectItem value="Scheduled">Scheduled</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Switch
                        id="edit-featured-article"
                        checked={editArticleForm.featured}
                        onCheckedChange={(checked) => setEditArticleForm(prev => ({ ...prev, featured: checked }))}
                      />
                      <div>
                        <Label htmlFor="edit-featured-article" className="text-base font-medium">Featured Article</Label>
                        <p className="text-sm text-muted-foreground">
                          Featured articles appear prominently on the news page
                        </p>
                      </div>
                    </div>
                    {editArticleForm.featured && (
                      <Badge className="bg-yellow-500 text-yellow-50">
                        Featured
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Tags Management */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Tag className="w-5 h-5" />
                    Article Tags
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Manage tags to help organize and categorize your articles
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex gap-3">
                    <Input
                      id="edit-article-tags"
                      value={currentTag}
                      onChange={(e) => setCurrentTag(e.target.value)}
                      placeholder="Enter tag name (e.g., Health Tips, Prevention)"
                      className="flex-1"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addTag();
                        }
                      }}
                    />
                    <Button type="button" onClick={addTag} disabled={!currentTag.trim()}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Tag
                    </Button>
                  </div>

                  {editArticleForm.tags.length > 0 && (
                    <div className="space-y-3">
                      <Label className="text-sm font-medium">Current Tags ({editArticleForm.tags.length})</Label>
                      <div className="flex flex-wrap gap-2">
                        {editArticleForm.tags.map((tag, index) => (
                          <Badge 
                            key={index} 
                            variant="secondary" 
                            className="cursor-pointer hover:bg-red-100 hover:text-red-700 px-3 py-1"
                            onClick={() => removeTag(index)}
                          >
                            {tag}
                            <X className="w-3 h-3 ml-2" />
                          </Badge>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Click on any tag to remove it
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Preview Tab */}
          <TabsContent value="preview" className="space-y-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold mb-2">Updated Article Preview</h3>
                <p className="text-muted-foreground">See how your changes will appear to readers</p>
              </div>

              <Card className="overflow-hidden">
                <CardContent className="p-8">
                  {/* Article Preview */}
                  <div className="max-w-3xl mx-auto space-y-6">
                    {/* Featured Image */}
                    {imagePreview && (
                      <div className="aspect-video rounded-xl overflow-hidden border shadow-lg">
                        <img
                          src={imagePreview}
                          alt={editArticleForm.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    
                    {/* Article Badges */}
                    <div className="flex items-center gap-3 flex-wrap">
                      <Badge variant="outline" className="text-sm">
                        {editArticleForm.category || 'Uncategorized'}
                      </Badge>
                      {editArticleForm.featured && (
                        <Badge className="bg-yellow-500 text-yellow-50">Featured</Badge>
                      )}
                      <Badge variant={editArticleForm.status === 'Published' ? 'default' : 'secondary'}>
                        {editArticleForm.status}
                      </Badge>
                    </div>
                    
                    {/* Article Title */}
                    <h1 className="text-4xl font-bold leading-tight">
                      {editArticleForm.title || 'Your Article Title Will Appear Here'}
                    </h1>
                    
                    {/* Article Meta */}
                    <div className="flex items-center gap-4 text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {editArticleForm.author || 'Author Name'}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(editArticleForm.publishDate).toLocaleDateString()}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {editArticleForm.readTime || 'Reading time'}
                      </span>
                    </div>
                    
                    {/* Article Excerpt */}
                    <p className="text-xl text-muted-foreground leading-relaxed">
                      {editArticleForm.excerpt || 'Your article summary will appear here. This gives readers a preview of what they can expect from your article.'}
                    </p>
                    
                    <Separator />
                    
                    {/* Article Content */}
                    <div className="prose prose-lg max-w-none">
                      <div className="whitespace-pre-wrap leading-relaxed">
                        {editArticleForm.content || 'Your article content will be displayed here. Write your content in the Content tab to see it formatted in this preview.'}
                      </div>
                    </div>
                    
                    {/* Article Tags */}
                    {editArticleForm.tags.length > 0 && (
                      <div className="border-t pt-6">
                        <h4 className="font-medium mb-3">Related Topics:</h4>
                        <div className="flex flex-wrap gap-2">
                          {editArticleForm.tags.map((tag, index) => (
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
        </Tabs>
      </div>

      <DialogFooter className="flex-shrink-0 pt-6 border-t bg-gray-50 -m-6 mt-4 p-6 gap-3">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleUpdateArticle} className="bg-orange-600 hover:bg-orange-700">
          <Save className="w-4 h-4 mr-2" />
          Update Article
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}