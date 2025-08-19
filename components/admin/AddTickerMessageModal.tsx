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
  AlertTriangle, 
  Clock, 
  Link2, 
  Play, 
  Calendar, 
  MessageSquare, 
  Settings,
  Eye,
  Megaphone,
  BarChart3,
  Info
} from 'lucide-react';
import { TickerItem } from './types';

interface AddTickerMessageModalProps {
  tickerItems: TickerItem[];
  setTickerItems: (items: TickerItem[]) => void;
  onClose: () => void;
}

interface NewTickerMessageForm {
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

export function AddTickerMessageModal({ tickerItems, setTickerItems, onClose }: AddTickerMessageModalProps) {
  const [newMessageForm, setNewMessageForm] = useState<NewTickerMessageForm>({
    message: '',
    priority: 'normal',
    isActive: true,
    link: '',
    expiryDate: '',
    autoExpire: false
  });

  const resetForm = () => {
    setNewMessageForm({
      message: '',
      priority: 'normal',
      isActive: true,
      link: '',
      expiryDate: '',
      autoExpire: false
    });
  };

  const validateForm = () => {
    if (!newMessageForm.message.trim()) {
      alert('Please enter a ticker message');
      return false;
    }
    if (newMessageForm.message.length > 200) {
      alert('Message is too long. Please keep it under 200 characters.');
      return false;
    }
    if (newMessageForm.link && !isValidUrl(newMessageForm.link)) {
      alert('Please enter a valid URL (including http:// or https://)');
      return false;
    }
    if (newMessageForm.autoExpire && !newMessageForm.expiryDate) {
      alert('Please select an expiry date or disable auto-expire');
      return false;
    }
    if (newMessageForm.expiryDate && new Date(newMessageForm.expiryDate) <= new Date()) {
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

  const handleAddMessage = () => {
    if (!validateForm()) return;

    const newMessage: TickerItem = {
      id: Math.max(...tickerItems.map(item => item.id), 0) + 1,
      message: newMessageForm.message.trim(),
      priority: newMessageForm.priority,
      isActive: newMessageForm.isActive,
      link: newMessageForm.link.trim() || undefined,
      expiryDate: newMessageForm.autoExpire ? newMessageForm.expiryDate : undefined,
      createdDate: new Date().toISOString().split('T')[0],
      views: 0
    };

    setTickerItems([...tickerItems, newMessage]);
    onClose();
    resetForm();
    
    setTimeout(() => {
      const statusText = newMessage.isActive ? 'activated' : 'created (inactive)';
      alert(`✅ Ticker message has been ${statusText} successfully!`);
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
    <DialogContent className="max-w-6xl w-[95vw] h-[95vh] flex flex-col p-0">
      {/* Enhanced Header - Fixed */}
      <div className="bg-gradient-to-r from-purple-600 to-violet-600 text-white p-6 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
            <Megaphone className="w-7 h-7" />
          </div>
          <div>
            <DialogTitle className="text-2xl mb-2">Add New Ticker Message</DialogTitle>
            <DialogDescription className="text-purple-100 text-lg">
              Create a scrolling announcement for your website's news ticker
            </DialogDescription>
          </div>
        </div>
      </div>
      
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-hidden flex flex-col min-h-0">
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <Tabs defaultValue="content" className="space-y-8">
            <TabsList className="grid w-full grid-cols-3 h-auto p-1 sticky top-0 z-10 bg-background">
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
                  <h3 className="text-xl font-semibold mb-2">Ticker Message</h3>
                  <p className="text-muted-foreground">Write a concise, informative message for your news ticker</p>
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
                      <Label htmlFor="ticker-message" className="text-base font-medium">Ticker Message *</Label>
                      <Textarea
                        id="ticker-message"
                        value={newMessageForm.message}
                        onChange={(e) => setNewMessageForm(prev => ({ ...prev, message: e.target.value }))}
                        placeholder="Enter your ticker message here... Keep it concise and informative for maximum impact."
                        rows={4}
                        maxLength={200}
                        className="resize-none text-base"
                      />
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-muted-foreground">
                          {newMessageForm.message.length}/200 characters
                        </p>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${
                            newMessageForm.message.length <= 100 ? 'bg-green-500' : 
                            newMessageForm.message.length <= 150 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}></div>
                          <p className="text-sm text-muted-foreground">
                            {newMessageForm.message.length <= 100 ? 'Excellent length' :
                             newMessageForm.message.length <= 150 ? 'Good length' : 
                             'Consider shortening for better readability'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message-link" className="text-base font-medium">Optional Link</Label>
                      <Input
                        id="message-link"
                        value={newMessageForm.link}
                        onChange={(e) => setNewMessageForm(prev => ({ ...prev, link: e.target.value }))}
                        placeholder="https://example.com/more-info"
                        className="h-11"
                      />
                      <p className="text-sm text-muted-foreground">
                        Add a clickable link for more information (must include http:// or https://)
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Info className="w-5 h-5" />
                      Writing Guidelines
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-3">Best Practices:</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>Keep messages under 150 characters for optimal readability</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>Use clear, action-oriented language</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>Include contact information for urgent matters</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>Consider timing - when will patients see this?</span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium mb-3">Examples:</h4>
                        <div className="space-y-3">
                          <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <Badge className="bg-blue-100 text-blue-800 mb-2">Normal</Badge>
                            <p className="text-sm">"New flu vaccination appointments now available. Book online or call us."</p>
                          </div>
                          <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                            <Badge className="bg-orange-100 text-orange-800 mb-2">Urgent</Badge>
                            <p className="text-sm">"Practice closing early today (3 PM) due to staff training. Emergency calls will be redirected."</p>
                          </div>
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
                  <p className="text-muted-foreground">Configure priority, activation, and expiry options</p>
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
                      <Label htmlFor="message-priority" className="text-base font-medium">Select Priority Level</Label>
                      <Select
                        value={newMessageForm.priority}
                        onValueChange={(value) => setNewMessageForm(prev => ({ ...prev, priority: value }))}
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
                        {PRIORITY_LEVELS.find(p => p.value === newMessageForm.priority)?.description}
                      </p>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {PRIORITY_LEVELS.map((level) => (
                        <div 
                          key={level.value}
                          className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                            newMessageForm.priority === level.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                          }`}
                          onClick={() => setNewMessageForm(prev => ({ ...prev, priority: level.value }))}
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
                          id="message-active"
                          checked={newMessageForm.isActive}
                          onCheckedChange={(checked) => setNewMessageForm(prev => ({ ...prev, isActive: checked }))}
                        />
                        <div>
                          <Label htmlFor="message-active" className="text-base font-medium">Activate Immediately</Label>
                          <p className="text-sm text-muted-foreground">
                            {newMessageForm.isActive 
                              ? 'Message will appear on the ticker right away' 
                              : 'Message will be created but not displayed until manually activated'}
                          </p>
                        </div>
                      </div>
                      <Badge variant={newMessageForm.isActive ? 'default' : 'secondary'}>
                        {newMessageForm.isActive ? 'Active' : 'Inactive'}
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
                          id="auto-expire"
                          checked={newMessageForm.autoExpire}
                          onCheckedChange={(checked) => setNewMessageForm(prev => ({ ...prev, autoExpire: checked }))}
                        />
                        <div>
                          <Label htmlFor="auto-expire" className="text-base font-medium">Set Expiry Date</Label>
                          <p className="text-sm text-muted-foreground">
                            Automatically remove message after a specific date
                          </p>
                        </div>
                      </div>
                      <Badge variant={newMessageForm.autoExpire ? 'default' : 'outline'}>
                        {newMessageForm.autoExpire ? 'Auto-expire' : 'Permanent'}
                      </Badge>
                    </div>
                    
                    {newMessageForm.autoExpire && (
                      <div className="space-y-2">
                        <Label htmlFor="expiry-date" className="text-base font-medium">Expiry Date</Label>
                        <Input
                          id="expiry-date"
                          type="date"
                          value={newMessageForm.expiryDate}
                          onChange={(e) => setNewMessageForm(prev => ({ ...prev, expiryDate: e.target.value }))}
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
                  <h3 className="text-xl font-semibold mb-2">Ticker Preview</h3>
                  <p className="text-muted-foreground">See how your message will appear in the news ticker</p>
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
                      ${newMessageForm.priority === 'emergency' ? 'bg-red-50 border-red-200' : ''}
                      ${newMessageForm.priority === 'urgent' ? 'bg-orange-50 border-orange-200' : ''}
                      ${newMessageForm.priority === 'normal' ? 'bg-blue-50 border-blue-200' : ''}
                    `}>
                      <div className="w-full space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Badge className={getPriorityColor(newMessageForm.priority)}>
                              {newMessageForm.priority.toUpperCase()}
                            </Badge>
                            {!newMessageForm.isActive && (
                              <Badge variant="outline" className="text-xs">
                                INACTIVE
                              </Badge>
                            )}
                          </div>
                          {newMessageForm.autoExpire && newMessageForm.expiryDate && (
                            <Badge variant="outline" className="text-xs">
                              <Calendar className="w-3 h-3 mr-1" />
                              Expires: {new Date(newMessageForm.expiryDate).toLocaleDateString()}
                            </Badge>
                          )}
                        </div>
                        
                        <div className="bg-white/50 rounded-lg p-4">
                          <p className="text-base font-medium">
                            {newMessageForm.message || 'Your ticker message will appear here... Enter some text in the Message tab to see the preview.'}
                          </p>
                          
                          {newMessageForm.link && (
                            <div className="mt-3 flex items-center gap-2 text-blue-600">
                              <Link2 className="w-4 h-4" />
                              <span className="text-sm font-medium">Clickable link available</span>
                              <span className="text-xs text-muted-foreground">({newMessageForm.link})</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Message Summary */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">Message Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Priority:</span>
                            <Badge className={getPriorityColor(newMessageForm.priority)} variant="outline">
                              {newMessageForm.priority}
                            </Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Status:</span>
                            <span className="text-sm font-medium">{newMessageForm.isActive ? 'Active' : 'Inactive'}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Length:</span>
                            <span className="text-sm font-medium">{newMessageForm.message.length}/200 chars</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Link:</span>
                            <span className="text-sm font-medium">{newMessageForm.link ? 'Yes' : 'No'}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Auto-expire:</span>
                            <span className="text-sm font-medium">{newMessageForm.autoExpire ? 'Yes' : 'No'}</span>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Priority Guide */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">Priority Guide</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                            <div>
                              <div className="text-sm font-medium">Emergency</div>
                              <div className="text-xs text-muted-foreground">Critical announcements with flashing effect</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <Clock className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                            <div>
                              <div className="text-sm font-medium">Urgent</div>
                              <div className="text-xs text-muted-foreground">Important updates requiring attention</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <MessageSquare className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <div>
                              <div className="text-sm font-medium">Normal</div>
                              <div className="text-xs text-muted-foreground">Regular announcements and information</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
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
        <Button onClick={handleAddMessage} className="bg-purple-600 hover:bg-purple-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Message
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}