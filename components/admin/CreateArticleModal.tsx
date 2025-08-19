import React, { useState } from 'react';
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
  Plus, 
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
  PenTool,
  Settings,
  BarChart3
} from 'lucide-react';
import { NewsArticle } from './types';
import { handleImageUpload, removeUploadedImage, generateSlug, estimateReadTime } from './helpers';
import { ARTICLE_CATEGORIES, AUTHORS } from './constants';

interface CreateArticleModalProps {
  newsArticles: NewsArticle[];
  setNewsArticles: (articles: NewsArticle[]) => void;
  onClose: () => void;
}

interface NewArticleForm {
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

export function CreateArticleModal({ newsArticles, setNewsArticles, onClose }: CreateArticleModalProps) {
  const [newArticleForm, setNewArticleForm] = useState<NewArticleForm>({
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

  const resetForm = () => {
    setNewArticleForm({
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
    setCurrentTag('');
    setImagePreview('');
  };

  const validateForm = () => {
    if (!newArticleForm.title.trim()) {
      alert('Please enter article title');
      return false;
    }
    if (!newArticleForm.excerpt.trim()) {
      alert('Please enter article excerpt');
      return false;
    }
    if (!newArticleForm.content.trim()) {
      alert('Please enter article content');
      return false;
    }
    if (!newArticleForm.category) {
      alert('Please select a category');
      return false;
    }
    if (!newArticleForm.author) {
      alert('Please select an author');
      return false;
    }
    return true;
  };

  const handleCreateArticle = () => {
    if (!validateForm()) return;

    const newArticle: NewsArticle = {
      id: Math.max(...newsArticles.map(a => a.id), 0) + 1,
      title: newArticleForm.title,
      slug: newArticleForm.slug || generateSlug(newArticleForm.title),
      excerpt: newArticleForm.excerpt,
      content: newArticleForm.content,
      category: newArticleForm.category,
      author: newArticleForm.author,
      publishDate: newArticleForm.publishDate,
      status: newArticleForm.status,
      featured: newArticleForm.featured,
      image: newArticleForm.image || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
      tags: newArticleForm.tags,
      views: 0,
      readTime: newArticleForm.readTime || estimateReadTime(newArticleForm.content)
    };

    setNewsArticles([...newsArticles, newArticle]);
    onClose();
    resetForm();
    
    setTimeout(() => {
      alert(`✅ "${newArticle.title}" has been ${newArticle.status === 'Published' ? 'published' : 'saved as draft'} successfully!`);
    }, 300);
  };

  const addTag = () => {
    if (currentTag.trim() && !newArticleForm.tags.includes(currentTag.trim())) {
      setNewArticleForm(prev => ({
        ...prev,
        tags: [...prev.tags, currentTag.trim()]
      }));
      setCurrentTag('');
    }
  };

  const removeTag = (index: number) => {
    setNewArticleForm(prev => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index)
    }));
  };

  // Auto-generate slug when title changes
  const handleTitleChange = (title: string) => {
    setNewArticleForm(prev => ({
      ...prev,
      title,
      slug: generateSlug(title)
    }));
  };

  // Auto-estimate read time when content changes
  const handleContentChange = (content: string) => {
    setNewArticleForm(prev => ({
      ...prev,
      content,
      readTime: estimateReadTime(content)
    }));
  };

  return (
    <DialogContent className="max-w-7xl w-[95vw] h-[95vh] flex flex-col p-0">
      {/* Enhanced Header - Fixed */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
            <PenTool className="w-7 h-7" />
          </div>
          <div>
            <DialogTitle className="text-2xl mb-2">Create New Article</DialogTitle>
            <DialogDescription className="text-blue-100 text-lg">
              Write and publish engaging health articles for your patients
            </DialogDescription>
          </div>
        </div>
      </div>
      
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-hidden flex flex-col min-h-0">
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <Tabs defaultValue="content" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4 h-auto p-1 sticky top-0 z-10 bg-background">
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
                  <h3 className="text-xl font-semibold mb-2">Article Content</h3>
                  <p className="text-muted-foreground">Write your article title, summary, and main content</p>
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
                      <Label htmlFor="article-title" className="text-base font-medium">Article Title *</Label>
                      <Input
                        id="article-title"
                        value={newArticleForm.title}
                        onChange={(e) => handleTitleChange(e.target.value)}
                        placeholder="Enter a compelling article title..."
                        className="text-lg h-12"
                      />
                      <p className="text-sm text-muted-foreground">
                        Make it engaging and informative - this is what readers see first
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="article-slug" className="text-base font-medium">URL Slug</Label>
                      <Input
                        id="article-slug"
                        value={newArticleForm.slug}
                        onChange={(e) => setNewArticleForm(prev => ({ ...prev, slug: e.target.value }))}
                        placeholder="url-friendly-slug"
                        className="font-mono"
                      />
                      <p className="text-sm text-muted-foreground">
                        Auto-generated from title. This will be part of your article's web address.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="article-excerpt" className="text-base font-medium">Article Summary *</Label>
                      <Textarea
                        id="article-excerpt"
                        value={newArticleForm.excerpt}
                        onChange={(e) => setNewArticleForm(prev => ({ ...prev, excerpt: e.target.value }))}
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
                      <PenTool className="w-5 h-5" />
                      Main Content
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="article-content" className="text-base font-medium">Full Article Content *</Label>
                      <Textarea
                        id="article-content"
                        value={newArticleForm.content}
                        onChange={(e) => handleContentChange(e.target.value)}
                        placeholder="Write your complete article content here...&#10;&#10;Tips:&#10;• Use clear, patient-friendly language&#10;• Break content into readable paragraphs&#10;• Include actionable health advice&#10;• Cite reputable sources when relevant"
                        rows={20}
                        className="resize-none text-base leading-relaxed"
                      />
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-muted-foreground">
                          {newArticleForm.content.length} characters • {newArticleForm.content.split(' ').filter(word => word.length > 0).length} words
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Estimated read time: {newArticleForm.readTime || 'Auto-calculated'}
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
                  <p className="text-muted-foreground">Upload a high-quality image to represent your article</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Upload Area */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Upload className="w-5 h-5" />
                        Upload Image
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
                                () => setNewArticleForm(prev => ({ ...prev, image: '' })),
                                'create-article-image-upload'
                              )}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="text-center p-8">
                            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <h4 className="text-lg font-medium mb-2">Upload Featured Image</h4>
                            <p className="text-sm text-gray-500 mb-4">
                              Choose a high-quality image that represents your article
                            </p>
                            <Button variant="outline" asChild>
                              <label htmlFor="create-article-image-upload" className="cursor-pointer">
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
                        id="create-article-image-upload"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(
                          e,
                          setImagePreview,
                          setUploadingImage,
                          (url) => setNewArticleForm(prev => ({ ...prev, image: url })),
                          5 * 1024 * 1024
                        )}
                        className="hidden"
                      />

                      {imagePreview && (
                        <div className="text-center">
                          <Button 
                            variant="outline" 
                            onClick={() => document.getElementById('create-article-image-upload')?.click()}
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Change Image
                          </Button>
                        </div>
                      )}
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
                          <li className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>Choose images that enhance understanding</span>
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
                  <p className="text-muted-foreground">Configure publication details and categorization</p>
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
                        <Label htmlFor="article-category" className="text-base font-medium">Category *</Label>
                        <Select
                          value={newArticleForm.category}
                          onValueChange={(value) => setNewArticleForm(prev => ({ ...prev, category: value }))}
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
                        <Label htmlFor="article-author" className="text-base font-medium">Author *</Label>
                        <Select
                          value={newArticleForm.author}
                          onValueChange={(value) => setNewArticleForm(prev => ({ ...prev, author: value }))}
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
                        <Label htmlFor="article-date" className="text-base font-medium">Publish Date</Label>
                        <Input
                          id="article-date"
                          type="date"
                          value={newArticleForm.publishDate}
                          onChange={(e) => setNewArticleForm(prev => ({ ...prev, publishDate: e.target.value }))}
                          className="h-11"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="article-status" className="text-base font-medium">Publication Status</Label>
                        <Select
                          value={newArticleForm.status}
                          onValueChange={(value) => setNewArticleForm(prev => ({ ...prev, status: value }))}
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
                          id="featured-article"
                          checked={newArticleForm.featured}
                          onCheckedChange={(checked) => setNewArticleForm(prev => ({ ...prev, featured: checked }))}
                        />
                        <div>
                          <Label htmlFor="featured-article" className="text-base font-medium">Featured Article</Label>
                          <p className="text-sm text-muted-foreground">
                            Featured articles appear prominently on the news page
                          </p>
                        </div>
                      </div>
                      {newArticleForm.featured && (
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
                      Add relevant tags to help organize and categorize your articles
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex gap-3">
                      <Input
                        id="article-tags"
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

                    {newArticleForm.tags.length > 0 && (
                      <div className="space-y-3">
                        <Label className="text-sm font-medium">Current Tags ({newArticleForm.tags.length})</Label>
                        <div className="flex flex-wrap gap-2">
                          {newArticleForm.tags.map((tag, index) => (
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
                  <h3 className="text-xl font-semibold mb-2">Article Preview</h3>
                  <p className="text-muted-foreground">See how your article will appear to readers</p>
                </div>

                <Card className="overflow-hidden">
                  <CardContent className="p-8">
                    {/* Article Preview */}
                    <div className="max-w-3xl mx-auto space-y-6">
                      {/* Featured Image */}
                      {(imagePreview || newArticleForm.image) && (
                        <div className="aspect-video rounded-xl overflow-hidden border">
                          <img
                            src={imagePreview || newArticleForm.image || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop'}
                            alt="Article featured image"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      {/* Article Header */}
                      <div className="space-y-4">
                        {newArticleForm.category && (
                          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                            {newArticleForm.category}
                          </Badge>
                        )}
                        
                        <h1 className="text-3xl font-bold text-gray-900">
                          {newArticleForm.title || 'Your article title will appear here...'}
                        </h1>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span>{newArticleForm.author || 'Author Name'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(newArticleForm.publishDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{newArticleForm.readTime || 'Auto-calculated'} read</span>
                          </div>
                        </div>

                        {newArticleForm.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {newArticleForm.tags.map((tag, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Article Content */}
                      <div className="prose prose-lg max-w-none">
                        <div className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
                          {newArticleForm.excerpt || 'Your article excerpt will appear here... This is the summary that readers see before the full content.'}
                        </div>
                        
                        <div className="text-base leading-relaxed whitespace-pre-line">
                          {newArticleForm.content || 'Your main article content will appear here... Start writing in the Content tab to see your text displayed in this preview.'}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Fixed Footer */}
      <DialogFooter className="flex-shrink-0 border-t bg-gray-50 p-6 gap-3">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleCreateArticle} className="bg-blue-600 hover:bg-blue-700">
          <Save className="w-4 h-4 mr-2" />
          {newArticleForm.status === 'Published' ? 'Publish Article' : 'Save as Draft'}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}