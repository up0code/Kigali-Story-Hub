
"use client";

import { useLanguage } from '@/components/language-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Drama, Paintbrush, BookOpen, Brain, Trophy, Calendar, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const ACTIVITIES = [
  {
    icon: Drama,
    title: "Cultural Events",
    desc: "Traditional celebrations and cultural exhibitions that bring families together to celebrate heritage.",
    color: "text-orange-500",
    bg: "bg-orange-50"
  },
  {
    icon: Paintbrush,
    title: "Artistic Workshops",
    desc: "Drawing, painting, and creative arts for children to express their imaginations visually.",
    color: "text-pink-500",
    bg: "bg-pink-50"
  },
  {
    icon: BookOpen,
    title: "Literary Circles",
    desc: "Book discussions and creative writing sessions guided by experienced storytellers.",
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    icon: Brain,
    title: "Intellectual Games",
    desc: "Puzzles, quizzes, and educational games designed to challenge young minds.",
    color: "text-purple-500",
    bg: "bg-purple-50"
  },
  {
    icon: Trophy,
    title: "Sports & Play",
    desc: "Fun physical activities and traditional games to encourage active lifestyles.",
    color: "text-green-500",
    bg: "bg-green-50"
  }
];

const SCHEDULE = [
  { id: 1, title: "Kigali Kids Run", category: "Sports", date: "Saturday, June 15, 2024", time: "08:00 AM", status: "Active" },
  { id: 2, title: "Cultural Dance Workshop", category: "Cultural", date: "Sunday, June 16, 2024", time: "02:00 PM", status: "Active" },
  { id: 3, title: "Community Story Picnic", category: "Social", date: "Wednesday, June 19, 2024", time: "11:00 AM", status: "Postponed" },
  { id: 4, title: "Traditional Weaving", category: "Cultural", date: "Friday, June 21, 2024", time: "10:30 AM", status: "Active" },
];

export function ActivitiesSection() {
  const { t } = useLanguage();

  return (
    <section id="activities" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl text-center mb-12 text-primary font-headline">Interactive Cultural Activities</h2>
        
        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-20">
          {ACTIVITIES.map((act, i) => (
            <Card key={i} className="border-none shadow-md hover:shadow-xl transition-all rounded-2xl text-center flex flex-col items-center p-6 group">
              <div className={`p-4 rounded-full mb-4 ${act.bg} group-hover:scale-110 transition-transform`}>
                <act.icon className={`w-8 h-8 ${act.color}`} />
              </div>
              <CardTitle className="text-lg mb-2 font-headline">{act.title}</CardTitle>
              <p className="text-sm text-muted-foreground">{act.desc}</p>
            </Card>
          ))}
        </div>

        {/* Schedule Table */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Calendar className="w-8 h-8 text-secondary" />
            <h3 className="text-2xl font-headline text-primary">{t('upcoming_schedule')}</h3>
          </div>
          
          <Card className="rounded-[2rem] overflow-hidden border-none shadow-xl">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow>
                    <TableHead className="font-bold">{t('event_date')}</TableHead>
                    <TableHead className="font-bold">{t('event_time')}</TableHead>
                    <TableHead className="font-bold">Activity</TableHead>
                    <TableHead className="font-bold">{t('event_category')}</TableHead>
                    <TableHead className="text-right font-bold">{t('event_status')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {SCHEDULE.map((item) => (
                    <TableRow key={item.id} className="hover:bg-muted/10 transition-colors">
                      <TableCell className="font-medium whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          {item.date}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          {item.time}
                        </div>
                      </TableCell>
                      <TableCell className="font-bold text-primary">{item.title}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="rounded-full">{item.category}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge className={
                          item.status === 'Active' ? 'bg-green-100 text-green-700' :
                          item.status === 'Postponed' ? 'bg-orange-100 text-orange-700' :
                          'bg-red-100 text-red-700'
                        }>
                          {item.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
