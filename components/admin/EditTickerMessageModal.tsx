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
  Save, 
  AlertTriangle, 
  Clock, 
  Link2, 
  Calendar, 
  MessageSquare, 
  Settings,
  Eye,
  Edit3,
  Play,
  Info,
  BarChart3
} from 'lucide-react';
import { TickerItem } from './types';

interface EditTickerMessageModalProps {
  tickerItem: TickerItem;
  tickerItems: TickerItem[];
  setTickerItems: (items: TickerItem[]) => void;
  onClose: () => void;
}

interface EditTickerMessageForm {
  message: string;
  priority: string;
  isActive: boolean;
  link: string;
  expiryDate: string;
  autoExpire: boolean;
}

const PRIORITY_LEVELS = [
  { value: 'normal', label: 'Normal', color: 'bg-blue-100 text-blue-800', description: 'Standard ticker display' },
  { value: 'urgent', label: 'Urgent', color: 'bg-orange-100 text-orange-800', description: 'Prominent display with urgent styling' },
  { value: 'emergency', label: 'Emergency', color: 'bg-red-100 text-red-800', description: 'High visibility with flashing effect' }
];

export function EditTickerMessageModal({ tickerItem, tickerItems, setTickerItems, onClose }: EditTickerMessageModalProps) {
  const [editMessageForm, setEditMessageForm] = useState<EditTickerMessageForm>({
    message: '',
    priority: 'normal',
    isActive: true,
    link: '',
    expiryDate: '',
    autoExpire: false
  });

  // Initialize form with ticker item data
  useEffect(() => {
    if (tickerItem) {
      setEditMessageForm({
        message: tickerItem.message,
        priority: tickerItem.priority,
        isActive: tickerItem.isActive,
        link: tickerItem.link || '',
        expiryDate: tickerItem.expiryDate || '',
        autoExpire: Boolean(tickerItem.expiryDate)
      });
    }
  }, [tickerItem]);

  const validateForm = () => {
    if (!editMessageForm.message.trim()) {
      alert('Please enter a ticker message');
      return false;
    }
    if (editMessageForm.message.length > 200) {
      alert('Message is too long. Please keep it under 200 characters.');
      return false;
    }
    if (editMessageForm.link && !isValidUrl(editMessageForm.link)) {
      alert('Please enter a valid URL (including http:// or https://)');
      return false;
    }
    if (editMessageForm.autoExpire && !editMessageForm.expiryDate) {
      alert('Please select an expiry date or disable auto-expire');
      return false;
    }
    if (editMessageForm.expiryDate && new Date(editMessageForm.expiryDate) <= new Date()) {
      alert('Expiry date must be in the future');
      return false;
    }
    return true;
  };

  const isValidUrl = (string: string): boolean => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleUpdateMessage = () => {
    if (!validateForm()) return;

    const updatedMessage: TickerItem = {
      ...tickerItem,
      message: editMessageForm.message.trim(),
      priority: editMessageForm.priority,
      isActive: editMessageForm.isActive,
      link: editMessageForm.link.trim() || undefined,
      expiryDate: editMessageForm.autoExpire ? editMessageForm.expiryDate : undefined
    };

    const updatedItems = tickerItems.map(item => 
      item.id === tickerItem.id ? updatedMessage : item
    );
    setTickerItems(updatedItems);
    onClose();
    
    setTimeout(() => {
      alert(`✅ Ticker message has been successfully updated!`);
    }, 300);
  };

  const getPriorityColor = (priority: string) => {
    const level = PRIORITY_LEVELS.find(p => p.value === priority);
    return level ? level.color : 'bg-gray-100 text-gray-800';
  };

  const getExpiryDateMin = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-6 -m-6 mb-8 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
            <Edit3 className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <DialogTitle className="text-2xl mb-2">Edit Ticker Message</DialogTitle>
            <DialogDescription className="text-orange-100 text-lg">
              Update "{tickerItem.message}" content and settings
            </DialogDescription>
          </div>
          <div className="flex gap-2">
            <Badge className="bg-white/20 text-white border-white/30" variant="outline">
              Created: {tickerItem.createdDate}
            </Badge>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto min-h-0 pb-4">
        <Tabs defaultValue="content" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 h-auto p-1">
            <TabsTrigger value="content" className="flex flex-col gap-1 py-4">
              <MessageSquare className="w-5 h-5" />
              <span className="text-sm font-medium">Message</span>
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

          {/* Message Content Tab */}
          <TabsContent value="content" className="space-y-8">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Edit Message Content</h3>
                <p className="text-muted-foreground">Update your ticker message text and optional link</p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Message Content
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="edit-ticker-message" className="text-base font-medium">Ticker Message *</Label>
                    <Textarea
                      id="edit-ticker-message"
                      value={editMessageForm.message}
                      onChange={(e) => setEditMessageForm(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="Enter your ticker message here... Keep it concise and informative for maximum impact."
                      rows={4}
                      maxLength={200}
                      className="resize-none text-base"
                    />
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">
                        {editMessageForm.message.length}/200 characters
                      </p>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          editMessageForm.message.length <= 100 ? 'bg-green-500' : 
                          editMessageForm.message.length <= 150 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}></div>
                        <p className="text-sm text-muted-foreground">
                          {editMessageForm.message.length <= 100 ? 'Excellent length' :
                           editMessageForm.message.length <= 150 ? 'Good length' : 
                           'Consider shortening for better readability'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="edit-message-link" className="text-base font-medium">Optional Link</Label>
                    <Input
                      id="edit-message-link"
                      value={editMessageForm.link}
                      onChange={(e) => setEditMessageForm(prev => ({ ...prev, link: e.target.value }))}
                      placeholder="https://example.com/more-info"
                      className="h-11"
                    />
                    <p className="text-sm text-muted-foreground">
                      Add a clickable link for more information (must include http:// or https://)
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Original Message Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Info className="w-5 h-5" />
                    Original Message Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Created:</span>
                        <span className="text-sm font-medium">{tickerItem.createdDate}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Views:</span>
                        <span className="text-sm font-medium">{tickerItem.views}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Original Priority:</span>
                        <Badge className={getPriorityColor(tickerItem.priority)} variant="outline">
                          {tickerItem.priority}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Original Status:</span>
                        <Badge variant={tickerItem.isActive ? 'default' : 'outline'}>
                          {tickerItem.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-8">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Message Settings</h3>
                <p className="text-muted-foreground">Update priority, activation, and expiry options</p>
              </div>

              {/* Priority Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Priority Level
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="edit-message-priority" className="text-base font-medium">Select Priority Level</Label>
                    <Select
                      value={editMessageForm.priority}
                      onValueChange={(value) => setEditMessageForm(prev => ({ ...prev, priority: value }))}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {PRIORITY_LEVELS.map((level) => (
                          <SelectItem key={level.value} value={level.value}>
                            <div className="flex items-center gap-2">
                              {level.value === 'emergency' && <AlertTriangle className="w-4 h-4 text-red-500" />}
                              {level.value === 'urgent' && <Clock className="w-4 h-4 text-orange-500" />}
                              {level.value === 'normal' && <MessageSquare className="w-4 h-4 text-blue-500" />}
                              {level.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-sm text-muted-foreground">
                      {PRIORITY_LEVELS.find(p => p.value === editMessageForm.priority)?.description}
                    </p>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {PRIORITY_LEVELS.map((level) => (
                      <div 
                        key={level.value}
                        className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                          editMessageForm.priority === level.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                        }`}
                        onClick={() => setEditMessageForm(prev => ({ ...prev, priority: level.value }))}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          {level.value === 'emergency' && <AlertTriangle className="w-5 h-5 text-red-500" />}
                          {level.value === 'urgent' && <Clock className="w-5 h-5 text-orange-500" />}
                          {level.value === 'normal' && <MessageSquare className="w-5 h-5 text-blue-500" />}
                          <span className="font-medium">{level.label}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{level.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Activation Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Play className="w-5 h-5" />
                    Activation Settings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Switch
                        id="edit-message-active"
                        checked={editMessageForm.isActive}
                        onCheckedChange={(checked) => setEditMessageForm(prev => ({ ...prev, isActive: checked }))}
                      />
                      <div>
                        <Label htmlFor="edit-message-active" className="text-base font-medium">Message is Active</Label>
                        <p className="text-sm text-muted-foreground">
                          {editMessageForm.isActive 
                            ? 'Message will appear on the ticker' 
                            : 'Message will be hidden from the ticker'}
                        </p>
                      </div>
                    </div>
                    <Badge variant={editMessageForm.isActive ? 'default' : 'secondary'}>
                      {editMessageForm.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Expiry Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Expiry Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Switch
                        id="edit-auto-expire"
                        checked={editMessageForm.autoExpire}
                        onCheckedChange={(checked) => setEditMessageForm(prev => ({ ...prev, autoExpire: checked }))}
                      />
                      <div>
                        <Label htmlFor="edit-auto-expire" className="text-base font-medium">Set Expiry Date</Label>
                        <p className="text-sm text-muted-foreground">
                          Automatically remove message after a specific date
                        </p>
                      </div>
                    </div>
                    <Badge variant={editMessageForm.autoExpire ? 'default' : 'outline'}>
                      {editMessageForm.autoExpire ? 'Auto-expire' : 'Permanent'}
                    </Badge>
                  </div>
                  
                  {editMessageForm.autoExpire && (
                    <div className="space-y-2">
                      <Label htmlFor="edit-expiry-date" className="text-base font-medium">Expiry Date</Label>
                      <Input
                        id="edit-expiry-date"
                        type="date"
                        value={editMessageForm.expiryDate}
                        onChange={(e) => setEditMessageForm(prev => ({ ...prev, expiryDate: e.target.value }))}
                        min={getExpiryDateMin()}
                        className="h-11"
                      />
                      <p className="text-sm text-muted-foreground">
                        Message will be automatically deactivated on this date at midnight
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
                <h3 className="text-xl font-semibold mb-2">Updated Message Preview</h3>
                <p className="text-muted-foreground">See how your changes will appear in the news ticker</p>
              </div>

              <Card className="overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Play className="w-5 h-5" />
                    Live Ticker Preview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Simulated Ticker */}
                  <div className={`
                    relative overflow-hidden rounded-xl p-6 border-2 min-h-[120px] flex items-center
                    ${editMessageForm.priority === 'emergency' ? 'bg-red-50 border-red-200' : ''}
                    ${editMessageForm.priority === 'urgent' ? 'bg-orange-50 border-orange-200' : ''}
                    ${editMessageForm.priority === 'normal' ? 'bg-blue-50 border-blue-200' : ''}
                  `}>
                    <div className="w-full space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge className={getPriorityColor(editMessageForm.priority)}>
                            {editMessageForm.priority.toUpperCase()}
                          </Badge>
                          {!editMessageForm.isActive && (
                            <Badge variant="outline" className="text-xs">
                              INACTIVE
                            </Badge>
                          )}
                        </div>
                        {editMessageForm.autoExpire && editMessageForm.expiryDate && (
                          <Badge variant="outline" className="text-xs">
                            <Calendar className="w-3 h-3 mr-1" />
                            Expires: {new Date(editMessageForm.expiryDate).toLocaleDateString()}
                          </Badge>
                        )}
                      </div>
                      
                      <div className="bg-white/50 rounded-lg p-4">
                        <p className="text-base font-medium">
                          {editMessageForm.message || 'Your ticker message will appear here...'}
                        </p>
                        
                        {editMessageForm.link && (
                          <div className="mt-3 flex items-center gap-2 text-blue-600">
                            <Link2 className="w-4 h-4" />
                            <span className="text-sm font-medium">Clickable link available</span>
                            <span className="text-xs text-muted-foreground">({editMessageForm.link})</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Current Changes */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Current Changes</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Priority:</span>
                          <Badge className={getPriorityColor(editMessageForm.priority)} variant="outline">
                            {editMessageForm.priority}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Status:</span>
                          <span className="text-sm font-medium">{editMessageForm.isActive ? 'Active' : 'Inactive'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Length:</span>
                          <span className="text-sm font-medium">{editMessageForm.message.length}/200 chars</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Link:</span>
                          <span className="text-sm font-medium">{editMessageForm.link ? 'Yes' : 'No'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Auto-expire:</span>
                          <span className="text-sm font-medium">{editMessageForm.autoExpire ? 'Yes' : 'No'}</span>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Changes Summary */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Changes Made</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        {editMessageForm.message !== tickerItem.message && (
                          <div className="flex items-center gap-2 p-2 bg-yellow-50 border border-yellow-200 rounded">
                            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                            <span className="text-sm text-yellow-800">Message content updated</span>
                          </div>
                        )}
                        {editMessageForm.priority !== tickerItem.priority && (
                          <div className="flex items-center gap-2 p-2 bg-blue-50 border border-blue-200 rounded">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span className="text-sm text-blue-800">Priority changed from {tickerItem.priority} to {editMessageForm.priority}</span>
                          </div>
                        )}
                        {editMessageForm.isActive !== tickerItem.isActive && (
                          <div className="flex items-center gap-2 p-2 bg-green-50 border border-green-200 rounded">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-sm text-green-800">Status changed to {editMessageForm.isActive ? 'Active' : 'Inactive'}</span>
                          </div>
                        )}
                        {editMessageForm.link !== (tickerItem.link || '') && (
                          <div className="flex items-center gap-2 p-2 bg-purple-50 border border-purple-200 rounded">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span className="text-sm text-purple-800">Link {editMessageForm.link ? 'updated' : 'removed'}</span>
                          </div>
                        )}
                        {(editMessageForm.message === tickerItem.message && 
                          editMessageForm.priority === tickerItem.priority && 
                          editMessageForm.isActive === tickerItem.isActive && 
                          editMessageForm.link === (tickerItem.link || '')) && (
                          <div className="flex items-center gap-2 p-2 bg-gray-50 border border-gray-200 rounded">
                            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                            <span className="text-sm text-gray-600">No changes made</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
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
        <Button onClick={handleUpdateMessage} className="bg-orange-600 hover:bg-orange-700">
          <Save className="w-4 h-4 mr-2" />
          Update Message
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}