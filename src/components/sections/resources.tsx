
"use client";

import { useLanguage } from '@/components/language-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Download, BarChart2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const RESOURCES = [
  { icon: FileText, title: "Discussion Guides", desc: "Thought-provoking questions for every story." },
  { icon: Download, title: "Worksheets", desc: "Fun educational activities linked to cultural themes." },
  { icon: BarChart2, title: "Progress Trackers", desc: "Monitor reading habits and milestones." }
];

export function ResourcesSection() {
  const { t } = useLanguage();
  const { toast } = useToast();

  const handleDownload = (title: string) => {
    toast({
      title: "Download Started",
      description: `Preparing your ${title} PDF for download...`,
    });
    
    // Simulate a file download
    setTimeout(() => {
      const element = document.createElement('a');
      const file = new Blob(["This is a simulated PDF content for " + title], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `${title.toLowerCase().replace(/\s+/g, '-')}-resource.pdf`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1500);
  };

  return (
    <section id="resources" className="py-20 bg-muted/10">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl text-center mb-12 text-primary font-headline">Educator Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {RESOURCES.map((res, i) => (
            <Card key={i} className="rounded-2xl border-none shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-col items-center">
                <div className="p-4 rounded-2xl bg-primary/10 mb-4">
                  <res.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="font-headline">{res.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-6">{res.desc}</p>
                <Button 
                  variant="outline" 
                  className="rounded-xl w-full border-primary/30 hover:bg-primary/5"
                  onClick={() => handleDownload(res.title)}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
