
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Book, 
  LayoutDashboard, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut, 
  Plus, 
  RefreshCcw, 
  Save, 
  Search,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  Image as ImageIcon,
  Upload,
  UserPlus,
  ShoppingBag,
  Menu,
  X,
  Key,
  Smartphone,
  History,
  XCircle,
  CalendarDays,
  Eye,
  Download,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig 
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

// Mock Data
const INITIAL_STORIES = [
  { id: 1, title: "The Magical Forest", lang: "EN", age: "3-5", views: 1240, status: "Published" },
  { id: 2, title: "حكايات الغابة", lang: "AR", age: "6-8", views: 890, status: "Published" },
  { id: 3, title: "Imigani ya Cyamunara", lang: "RW", age: "9-12", views: 2100, status: "Published" },
];

const INITIAL_BOOKS = [
  { id: 1, title: "Tales of the Sun", price: "RWF 5,000", stock: 45, status: "In Stock" },
  { id: 2, title: "The Desert Fox", price: "RWF 7,500", stock: 12, status: "Low Stock" },
  { id: 3, title: "Le Petit Prince", price: "RWF 12,000", stock: 0, status: "Out of Stock" },
];

const INITIAL_ACTIVITIES = [
  { id: 1, title: "Kigali Kids Run", category: "Sports", date: "2024-06-15", time: "08:00", status: "Active" },
  { id: 2, title: "Cultural Dance Workshop", category: "Cultural", date: "2024-06-16", time: "14:00", status: "Active" },
  { id: 3, title: "Community Story Picnic", category: "Social", date: "2024-06-19", time: "11:00", status: "Active" },
];

const INITIAL_SUBMISSIONS = [
  { id: 1, name: "Keza Alice", age: 10, title: "The Brave Lion", date: "2024-03-20", status: "Pending" },
  { id: 2, name: "Omar Hassan", age: 8, title: "My Garden", date: "2024-03-18", status: "Approved" },
];

const ANALYTICS_DATA = [
  { day: "Mon", reads: 400 },
  { day: "Tue", reads: 300 },
  { day: "Wed", reads: 500 },
  { day: "Thu", reads: 280 },
  { day: "Fri", reads: 590 },
  { day: "Sat", reads: 850 },
  { day: "Sun", reads: 920 },
];

const chartConfig = {
  reads: {
    label: "Story Reads",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [stories, setStories] = useState(INITIAL_STORIES);
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [submissions, setSubmissions] = useState(INITIAL_SUBMISSIONS);
  const [media, setMedia] = useState(PlaceHolderImages);
  const { toast } = useToast();

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Overview' },
    { id: 'stories', icon: Book, label: 'Stories' },
    { id: 'books', icon: ShoppingBag, label: 'Book Store' },
    { id: 'activities', icon: CalendarDays, label: 'Hub Schedule' },
    { id: 'media', icon: ImageIcon, label: 'Media Library' },
    { id: 'submissions', icon: Users, label: 'Kids Corner' },
    { id: 'users', icon: Users, label: 'Users' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  const handleAction = (title: string, desc: string) => {
    toast({ title, description: desc });
  };

  const handleDelete = (type: string, id: number) => {
    if (confirm(`Are you sure you want to delete this ${type}?`)) {
      if (type === 'story') setStories(stories.filter(s => s.id !== id));
      if (type === 'book') setBooks(books.filter(b => b.id !== id));
      if (type === 'activity') setActivities(activities.filter(a => a.id !== id));
      if (type === 'submission') setSubmissions(submissions.filter(s => s.id !== id));
      if (type === 'media') setMedia(media.filter((_, i) => i !== id));
      
      toast({
        title: "Deleted",
        description: `The ${type} has been removed.`,
      });
    }
  };

  const handleStatusChange = (id: number, newStatus: string) => {
    setActivities(activities.map(a => a.id === id ? { ...a, status: newStatus } : a));
    toast({
      title: "Status Updated",
      description: `Activity status changed to ${newStatus}.`,
    });
  };

  return (
    <div className="flex flex-col md:flex-row h-full bg-white text-zinc-900 overflow-hidden relative">
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[60] md:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "absolute inset-y-0 left-0 z-[70] w-64 bg-zinc-900 text-white p-6 flex flex-col transition-transform duration-300 transform md:relative md:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-headline text-primary">Kigali Admin</h2>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-zinc-400 p-1">
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                activeTab === item.id ? 'bg-primary text-white shadow-lg' : 'hover:bg-white/10 text-zinc-400'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        <Button variant="ghost" onClick={onLogout} className="mt-8 text-white hover:bg-destructive/20 hover:text-destructive">
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-zinc-50 overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-white border-b sticky top-0 z-30">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-zinc-600 hover:bg-zinc-100 rounded-lg">
            <Menu className="w-6 h-6" />
          </button>
          <h3 className="font-headline text-primary capitalize">{activeTab.replace('-', ' ')}</h3>
          <div className="w-10" />
        </header>

        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
          {/* Desktop Header */}
          <header className="hidden md:flex justify-between items-center mb-8">
            <div>
              <h3 className="text-2xl font-headline text-zinc-900 capitalize">{activeTab.replace('-', ' ')}</h3>
              <p className="text-sm text-muted-foreground">Manage your hub resources and community.</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="rounded-xl bg-white" onClick={() => handleAction("Refreshing", "Fetching latest data from server...")}>
                <RefreshCcw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button size="sm" className="bg-primary hover:bg-primary/90 rounded-xl" onClick={() => handleAction("Add New Item", "Opening creation wizard...")}>
                <Plus className="w-4 h-4 mr-2" />
                Add New
              </Button>
            </div>
          </header>

          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Stories', value: stories.length, color: 'text-blue-600' },
                  { label: 'Books in Shop', value: books.length, color: 'text-green-600' },
                  { label: 'Upcoming Events', value: activities.filter(a => a.status === 'Active').length, color: 'text-orange-600' },
                  { label: 'Active Users', value: '1,240', color: 'text-purple-600' },
                ].map((stat, i) => (
                  <Card key={i} className="rounded-2xl border-none shadow-sm">
                    <CardHeader className="pb-2">
                      <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">{stat.label}</p>
                    </CardHeader>
                    <CardContent>
                      <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="rounded-2xl border-none shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">Engagement Analytics</CardTitle>
                    <CardDescription>Story reading trends this week.</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[250px] w-full">
                    <ChartContainer config={chartConfig}>
                      <BarChart data={ANALYTICS_DATA}>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="reads" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ChartContainer>
                  </CardContent>
                </Card>

                <Card className="rounded-2xl border-none shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">System Health</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { label: 'AI Generation Engine', status: 'Optimal', icon: CheckCircle2, color: 'text-green-500' },
                      { label: 'Cloud Media Storage', status: '82% Used', icon: Clock, color: 'text-orange-500' },
                      { label: 'Database Backup', status: 'Syncing', icon: RefreshCcw, color: 'text-blue-500' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-zinc-100 rounded-2xl">
                        <div className="flex items-center gap-3">
                          <item.icon className={`w-5 h-5 ${item.color}`} />
                          <span className="text-sm font-medium">{item.label}</span>
                        </div>
                        <Badge variant="outline" className="bg-white border-none shadow-sm font-bold text-zinc-600">
                          {item.status}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'activities' && (
            <div className="space-y-4 animate-in fade-in duration-500">
              <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Activity</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {activities.map((act) => (
                        <TableRow key={act.id}>
                          <TableCell className="font-bold">{act.title}</TableCell>
                          <TableCell><Badge variant="outline">{act.category}</Badge></TableCell>
                          <TableCell>{act.date}</TableCell>
                          <TableCell>{act.time}</TableCell>
                          <TableCell>
                            <Badge className={
                              act.status === 'Active' ? 'bg-green-100 text-green-700' :
                              act.status === 'Postponed' ? 'bg-orange-100 text-orange-700' :
                              'bg-red-100 text-red-700'
                            }>
                              {act.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              {act.status === 'Active' && (
                                <>
                                  <Button size="icon" variant="ghost" className="h-8 w-8 text-orange-500" title="Postpone" onClick={() => handleStatusChange(act.id, 'Postponed')}>
                                    <Clock className="w-4 h-4" />
                                  </Button>
                                  <Button size="icon" variant="ghost" className="h-8 w-8 text-red-500" title="Cancel" onClick={() => handleStatusChange(act.id, 'Cancelled')}>
                                    <XCircle className="w-4 h-4" />
                                  </Button>
                                </>
                              )}
                              {act.status !== 'Active' && (
                                <Button size="icon" variant="ghost" className="h-8 w-8 text-green-500" title="Reactivate" onClick={() => handleStatusChange(act.id, 'Active')}>
                                  <RefreshCcw className="w-4 h-4" />
                                </Button>
                              )}
                              <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => handleDelete('activity', act.id)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'stories' && (
            <div className="space-y-4 animate-in fade-in duration-500">
              <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Language</TableHead>
                        <TableHead className="hidden sm:table-cell">Age Group</TableHead>
                        <TableHead className="hidden md:table-cell">Views</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {stories.map((story) => (
                        <TableRow key={story.id}>
                          <TableCell className="font-medium">{story.title}</TableCell>
                          <TableCell><Badge variant="outline">{story.lang}</Badge></TableCell>
                          <TableCell className="hidden sm:table-cell">{story.age}</TableCell>
                          <TableCell className="hidden md:table-cell">{story.views.toLocaleString()}</TableCell>
                          <TableCell><Badge className="bg-green-100 text-green-700">{story.status}</Badge></TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleAction("Edit Story", `Opening editor for "${story.title}"`)}>
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => handleDelete('story', story.id)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'books' && (
            <div className="space-y-4 animate-in fade-in duration-500">
              <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Book Title</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead className="hidden sm:table-cell">Stock Level</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {books.map((book) => (
                        <TableRow key={book.id}>
                          <TableCell className="font-medium">{book.title}</TableCell>
                          <TableCell>{book.price}</TableCell>
                          <TableCell className="hidden sm:table-cell">{book.stock} units</TableCell>
                          <TableCell>
                            <Badge className={
                              book.status === 'In Stock' ? 'bg-green-100 text-green-700' : 
                              book.status === 'Low Stock' ? 'bg-orange-100 text-orange-700' : 
                              'bg-red-100 text-red-700'
                            }>
                              {book.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleAction("Edit Book", `Opening inventory editor for "${book.title}"`)}>
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => handleDelete('book', book.id)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'media' && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <div 
                  className="border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-6 text-muted-foreground hover:border-primary hover:text-primary transition-all cursor-pointer bg-white"
                  onClick={() => handleAction("Media Upload", "Opening file picker...")}
                >
                  <Upload className="w-8 h-8 mb-2" />
                  <span className="text-xs font-bold">Upload Image</span>
                </div>
                {media.map((img, i) => (
                  <div key={i} className="group relative aspect-square rounded-2xl overflow-hidden shadow-sm bg-white">
                    <img src={img.imageUrl} alt={img.description} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-4 text-center">
                      <p className="text-[10px] text-white font-bold uppercase">{img.id}</p>
                      <div className="flex gap-2">
                        <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full" onClick={() => handleAction("Edit Media", `Editing properties for ${img.id}`)}>
                          <Edit2 className="w-3 h-3" />
                        </Button>
                        <Button size="icon" variant="destructive" className="h-8 w-8 rounded-full" onClick={() => handleDelete('media', i)}>
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'submissions' && (
            <div className="space-y-4 animate-in fade-in duration-500">
              <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Child Name</TableHead>
                        <TableHead className="hidden sm:table-cell">Age</TableHead>
                        <TableHead>Submission Title</TableHead>
                        <TableHead className="hidden md:table-cell">Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {submissions.map((sub) => (
                        <TableRow key={sub.id}>
                          <TableCell className="font-medium">{sub.name}</TableCell>
                          <TableCell className="hidden sm:table-cell">{sub.age} yrs</TableCell>
                          <TableCell>{sub.title}</TableCell>
                          <TableCell className="hidden md:table-cell">{sub.date}</TableCell>
                          <TableCell>
                            <Badge variant={sub.status === 'Approved' ? 'default' : 'outline'} className={sub.status === 'Approved' ? 'bg-green-100 text-green-700' : ''}>
                              {sub.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button size="sm" variant="outline" className="rounded-xl h-8" onClick={() => handleAction("Review Submission", `Opening review panel for "${sub.title}" by ${sub.name}`)}>
                                Review
                              </Button>
                              <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => handleDelete('submission', sub.id)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-4 animate-in fade-in duration-500">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search users..." className="pl-10 rounded-xl" />
                </div>
                <Button variant="outline" className="rounded-xl w-full sm:w-auto" onClick={() => handleAction("Invite Admin", "Opening invitation portal...")}>
                  <UserPlus className="w-4 h-4 mr-2" /> Invite Admin
                </Button>
              </div>
              <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead className="hidden sm:table-cell">Last Active</TableHead>
                        <TableHead className="hidden md:table-cell">Stories Read</TableHead>
                        <TableHead className="text-right">Manage</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { name: 'John Mutara', role: 'Admin', active: 'Now', reads: 12 },
                        { name: 'Sarah Uwera', role: 'Parent', active: '2h ago', reads: 45 },
                        { name: 'Paul Kagame', role: 'Educator', active: 'Yesterday', reads: 128 },
                      ].map((user, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell><Badge variant="outline">{user.role}</Badge></TableCell>
                          <TableCell className="hidden sm:table-cell">{user.active}</TableCell>
                          <TableCell className="hidden md:table-cell">{user.reads}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm" onClick={() => handleAction("Reset User", `Password reset link sent to ${user.name}`)}>
                              Reset
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <Tabs defaultValue="sections" className="w-full">
                <div className="overflow-x-auto mb-6">
                  <TabsList className="flex w-full min-w-max rounded-xl">
                    <TabsTrigger value="sections" className="flex-1 rounded-lg">Visibility</TabsTrigger>
                    <TabsTrigger value="appearance" className="flex-1 rounded-lg">Branding</TabsTrigger>
                    <TabsTrigger value="system" className="flex-1 rounded-lg">System</TabsTrigger>
                    <TabsTrigger value="security" className="flex-1 rounded-lg">Security</TabsTrigger>
                  </TabsList>
                </div>
                
                <TabsContent value="sections">
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardHeader>
                      <CardTitle>Page Management</CardTitle>
                      <CardDescription>Enable or disable specific landing page sections.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        { id: 'stories', label: 'Featured Stories Section', icon: Eye },
                        { id: 'activities', label: 'Interactive Activities', icon: Eye },
                        { id: 'books', label: 'Multilingual Bookshelf', icon: Eye },
                        { id: 'gallery', label: 'Event Gallery', icon: Eye },
                        { id: 'community', label: 'Community Forum Links', icon: Eye },
                      ].map((section) => (
                        <div key={section.id} className="flex items-center justify-between p-4 border rounded-2xl hover:bg-zinc-50 transition-colors">
                          <div className="flex items-center gap-3">
                            <section.icon className="w-5 h-5 text-zinc-400" />
                            <Label className="text-base font-medium">{section.label}</Label>
                          </div>
                          <Switch defaultChecked onCheckedChange={(checked) => handleAction("Section Visibility", `${section.label} is now ${checked ? 'enabled' : 'disabled'}`)} />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="appearance">
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardHeader>
                      <CardTitle>Branding & Colors</CardTitle>
                      <CardDescription>Customize the visual identity of your Story Hub.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-3">
                          <Label>Primary Brand Color</Label>
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-primary border" />
                            <Input defaultValue="#5CBA31" className="font-mono rounded-xl" />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <Label>Secondary Accent Color</Label>
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-secondary border" />
                            <Input defaultValue="#22C55E" className="font-mono rounded-xl" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <Label>Preset Themes</Label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {[
                            { name: 'Kigali Fresh', p: 'bg-[#5CBA31]', s: 'bg-[#22C55E]' },
                            { name: 'Royal Rwanda', p: 'bg-[#1E3A8A]', s: 'bg-[#FBBF24]' },
                            { name: 'Savanna Gold', p: 'bg-[#D97706]', s: 'bg-[#78350F]' },
                          ].map((theme) => (
                            <button 
                              key={theme.name} 
                              className="p-3 rounded-2xl border-2 hover:border-primary transition-all text-left"
                              onClick={() => handleAction("Theme Selected", `Applied ${theme.name} palette.`)}
                            >
                              <div className="flex gap-1 mb-2">
                                <div className={`w-4 h-4 rounded-full ${theme.p}`} />
                                <div className={`w-4 h-4 rounded-full ${theme.s}`} />
                              </div>
                              <span className="text-xs font-bold">{theme.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-end pt-4">
                        <Button onClick={() => handleAction("Settings Saved", "Branding preferences updated successfully.")} className="rounded-xl bg-primary w-full sm:w-auto">
                          <Save className="w-4 h-4 mr-2" /> Save Theme
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="system">
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardHeader>
                      <CardTitle>System Update & Maintenance</CardTitle>
                      <CardDescription>Manage software updates and system-wide configurations.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="space-y-1 text-center sm:text-left">
                          <h4 className="font-bold text-blue-900">New Version Available (v2.4.0)</h4>
                          <p className="text-sm text-blue-700">Includes new AI voice models and improved caching.</p>
                        </div>
                        <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl w-full sm:w-auto" onClick={() => handleAction("System Upgrade", "Initializing version 2.4.0 update sequence...")}>
                          Upgrade Now
                        </Button>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">Maintenance Tools</h4>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <Button variant="outline" className="justify-start h-14 rounded-2xl text-left" onClick={() => handleAction("Cache Cleared", "System temporary storage has been flushed.")}>
                            <RefreshCcw className="w-4 h-4 mr-2 shrink-0" /> Flush Cache Storage
                          </Button>
                          <Button variant="outline" className="justify-start h-14 rounded-2xl text-left" onClick={() => handleAction("Export Started", "Generating database snapshot in JSON format...")}>
                            <Download className="w-4 h-4 mr-2 shrink-0" /> Export Database JSON
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="security">
                  <div className="grid gap-6 md:grid-cols-2">
                    <Card className="border-none shadow-sm rounded-2xl">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Key className="w-5 h-5 text-primary" />
                          Authentication
                        </CardTitle>
                        <CardDescription>Manage your administrative login credentials.</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label>Current Password</Label>
                          <Input type="password" placeholder="••••••••" className="rounded-xl" />
                        </div>
                        <div className="space-y-2">
                          <Label>New Password</Label>
                          <Input type="password" placeholder="••••••••" className="rounded-xl" />
                        </div>
                        <div className="space-y-2">
                          <Label>Confirm New Password</Label>
                          <Input type="password" placeholder="••••••••" className="rounded-xl" />
                        </div>
                        <Button className="w-full rounded-xl bg-primary" onClick={() => handleAction("Security Update", "Administrator credentials updated.")}>
                          Update Password
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm rounded-2xl">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Smartphone className="w-5 h-5 text-primary" />
                          Two-Factor Auth
                        </CardTitle>
                        <CardDescription>Add an extra layer of security to your account.</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border">
                          <div className="space-y-0.5">
                            <Label className="text-base">Authenticator App</Label>
                            <p className="text-xs text-muted-foreground">Use Google Authenticator or Authy</p>
                          </div>
                          <Switch onCheckedChange={(checked) => handleAction("2FA Status", `Authenticator app ${checked ? 'enabled' : 'disabled'}`)} />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border">
                          <div className="space-y-0.5">
                            <Label className="text-base">SMS Recovery</Label>
                            <p className="text-xs text-muted-foreground">Receive codes via text message</p>
                          </div>
                          <Switch defaultChecked onCheckedChange={(checked) => handleAction("2FA Status", `SMS recovery ${checked ? 'enabled' : 'disabled'}`)} />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm rounded-2xl md:col-span-2">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <History className="w-5 h-5 text-primary" />
                          Access Logs
                        </CardTitle>
                        <CardDescription>Recent login activity and security events.</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Event</TableHead>
                              <TableHead>Location</TableHead>
                              <TableHead>IP Address</TableHead>
                              <TableHead>Date & Time</TableHead>
                              <TableHead>Status</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {[
                              { event: 'Admin Login', loc: 'Kigali, RW', ip: '197.243.22.11', time: '2024-03-21 14:22', status: 'Success' },
                              { event: 'Password Change', loc: 'Kigali, RW', ip: '197.243.22.11', time: '2024-03-20 09:15', status: 'Success' },
                              { event: 'Failed Attempt', loc: 'London, UK', ip: '82.145.2.98', time: '2024-03-19 23:45', status: 'Failed' },
                            ].map((log, i) => (
                              <TableRow key={i}>
                                <TableCell className="font-medium">{log.event}</TableCell>
                                <TableCell>{log.loc}</TableCell>
                                <TableCell className="font-mono text-xs">{log.ip}</TableCell>
                                <TableCell className="text-xs">{log.time}</TableCell>
                                <TableCell>
                                  <Badge variant={log.status === 'Success' ? 'default' : 'destructive'} className="text-[10px]">
                                    {log.status}
                                  </Badge>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
