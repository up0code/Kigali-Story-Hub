
"use client";

import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/components/language-context';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Play, BookOpen, Volume2, VolumeX, Pause } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { generateStorySummary } from '@/ai/flows/generate-story-summary';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Story {
  id: number;
  title: string;
  language: string;
  ageGroup: string;
  category: string;
  content: string;
  imgId: string;
  theme: 'cultural' | 'stem' | 'modern';
}

const STORIES: Story[] = [
  {
    id: 1,
    title: "The Magical Forest",
    language: "English",
    ageGroup: "3-5",
    category: "Adventure",
    theme: 'modern',
    content: "Once upon a time in a magical forest where the trees whispered secrets and the flowers sang lullabies to the wandering creatures. Little Timmy found a golden key under an ancient oak tree that promised to unlock the mystery of the hidden spring. He walked past the sparkling river where the fish jumped in joy, and eventually found a door hidden inside a hollow trunk. With a click, the door opened, revealing a room full of books that told the history of the world.",
    imgId: "story-1"
  },
  {
    id: 2,
    title: "حكايات الغابة",
    language: "Arabic",
    ageGroup: "6-8",
    category: "Folklore",
    theme: 'cultural',
    content: "في قديم الزمان، كانت هناك غابة سحرية حيث تتحدث الأشجار وتغني الزهور. اكتشف الصغير أحمد مفتاحاً ذهبياً تحت شجرة بلوط قديمة كان يعد بكشف سر النبع الخفي الذي يروي ظمأ الجميع بالحكمة. مشى أحمد بين الأشجار العالية حتى وصل إلى الكهف المفقود، وهناك وجد كنزاً ليس من الذهب، بل من القصص القديمة التي تحكي عن شجاعة أجداده وكيف بنوا مدينتهم بالحب والتعاون.",
    imgId: "story-2"
  },
  {
    id: 3,
    title: "Imigani ya Cyamunara",
    language: "Kinyarwanda",
    ageGroup: "9-12",
    category: "Cultural",
    theme: 'cultural',
    content: "Kera habayeho umusaza witwaga Munyaneza wakundaga kuvuga inkuru z'umuco wacu. Umunsi umwe yicaye munsi y'igiti cy'umuvumu maze abwira abana inkuru y'intwari zahinduye amateka y'igihugu cyacu. Yababwiye uko bahize inyamaswa z’inkazi bakoresheje ubwenge, n’uko bashoboye kubaka igihugu cyuje amahoro. Abana bose bamuteze amatwi bari bishimye, bamenya ko umurage wabo ari wo butunzi bukomeye bafite.",
    imgId: "story-3"
  }
];

export function StoriesSection() {
  const { t, searchQuery } = useLanguage();
  const [activeAge, setActiveAge] = useState('all');
  const [activeTheme, setActiveTheme] = useState('all');
  const [summary, setSummary] = useState<{title: string, text: string} | null>(null);
  const [readingStory, setReadingStory] = useState<Story | null>(null);
  const [loadingId, setLoadingId] = useState<number | null>(null);
  const [audioLoading, setAudioLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const filteredStories = STORIES.filter(story => {
    const matchesAge = activeAge === 'all' || story.ageGroup === activeAge;
    const matchesTheme = activeTheme === 'all' || story.theme === activeTheme;
    const matchesSearch = story.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          story.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesAge && matchesTheme && matchesSearch;
  });

  const handleGenerateSummary = async (story: Story) => {
    setLoadingId(story.id);
    try {
      const result = await generateStorySummary({ storyContent: story.content });
      setSummary({ title: story.title, text: result.summary });
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingId(null);
    }
  };

  const handlePlayAudio = async (story: Story) => {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    setAudioLoading(true);
    try {
      const langMap: Record<string, 'en' | 'ar' | 'fr' | 'rw'> = {
        'English': 'en',
        'Arabic': 'ar',
        'French': 'fr',
        'Kinyarwanda': 'rw'
      };
      
      const result = await textToSpeech({ 
        text: story.content, 
        language: langMap[story.language] || 'en' 
      });

      if (audioRef.current) {
        audioRef.current.src = result.audioUri;
        audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setAudioLoading(false);
    }
  };

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;
    audio.onended = () => setIsPlaying(false);
    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  return (
    <section id="stories" className="py-20 bg-background/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl text-center mb-4 text-primary font-headline">{t('featured_stories')}</h2>
        
        {/* Filters */}
        <div className="flex flex-col gap-6 mb-12">
          <div className="flex flex-wrap justify-center gap-2">
            {['all', '3-5', '6-8', '9-12'].map((age) => (
              <Button
                key={age}
                variant={activeAge === age ? 'default' : 'outline'}
                size="sm"
                className="rounded-full"
                onClick={() => setActiveAge(age)}
              >
                {age === 'all' ? t('all_ages') : `${age} yrs`}
              </Button>
            ))}
          </div>
          
          <div className="flex flex-wrap justify-center gap-2">
            <span className="w-full text-center text-xs uppercase tracking-widest text-muted-foreground mb-1">{t('themed_collections')}</span>
            {[
              { id: 'all', label: 'All Themes' },
              { id: 'cultural', label: t('cultural_tales') },
              { id: 'stem', label: t('stem_learning') },
              { id: 'modern', label: t('modern_adventures') },
            ].map((theme) => (
              <Button
                key={theme.id}
                variant={activeTheme === theme.id ? 'secondary' : 'ghost'}
                size="sm"
                className="rounded-full px-4"
                onClick={() => setActiveTheme(theme.id)}
              >
                {theme.label}
              </Button>
            ))}
          </div>
        </div>

        {filteredStories.length === 0 ? (
          <div className="text-center py-20 italic text-muted-foreground">
            No stories found matching your filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStories.map((story) => {
              const img = PlaceHolderImages.find(i => i.id === story.imgId);
              return (
                <Card key={story.id} className="overflow-hidden hover:shadow-2xl transition-all group rounded-3xl border-none bg-white">
                  <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => setReadingStory(story)}>
                    <Image
                      src={img?.imageUrl || ''}
                      alt={story.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      data-ai-hint={img?.imageHint}
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <BookOpen className="text-white w-10 h-10" />
                    </div>
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-primary text-white border-none">{story.language}</Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start mb-1">
                      <CardTitle className="text-xl text-primary font-headline">{story.title}</CardTitle>
                    </div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{story.category} • Age {story.ageGroup}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm line-clamp-2 text-muted-foreground italic">
                      {story.content}
                    </p>
                  </CardContent>
                  <CardFooter className="flex flex-col gap-2">
                    <div className="flex w-full gap-2">
                      <Button 
                        onClick={() => setReadingStory(story)}
                        className="flex-1 bg-secondary hover:bg-secondary/90 text-white rounded-xl"
                      >
                        <BookOpen className="w-4 h-4 mr-2" />
                        {t('read_more')}
                      </Button>
                      <Button 
                        variant="outline" 
                        className="flex-1 border-primary/20 hover:bg-primary/10 rounded-xl"
                        onClick={() => handleGenerateSummary(story)}
                        disabled={loadingId === story.id}
                      >
                        <Sparkles className={`w-4 h-4 mr-2 text-primary ${loadingId === story.id ? 'animate-spin' : ''}`} />
                        {loadingId === story.id ? t('loading_summary') : t('generate_summary')}
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Summary Dialog */}
      <Dialog open={!!summary} onOpenChange={(open) => !open && setSummary(null)}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-primary font-headline">
              <Sparkles className="w-5 h-5" />
              AI Summary: {summary?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="p-4 bg-muted/30 rounded-xl italic text-lg leading-relaxed font-body border border-primary/10">
            "{summary?.text}"
          </div>
        </DialogContent>
      </Dialog>

      {/* Story Reader Dialog */}
      <Dialog open={!!readingStory} onOpenChange={(open) => {
        if (!open) {
          setReadingStory(null);
          if (audioRef.current) audioRef.current.pause();
          setIsPlaying(false);
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] rounded-[2rem] p-0 overflow-hidden border-none shadow-2xl">
          {readingStory && (
            <div className="flex flex-col h-full bg-background">
              <div className="relative h-64 w-full">
                <Image 
                  src={PlaceHolderImages.find(i => i.id === readingStory.imgId)?.imageUrl || ''}
                  alt={readingStory.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-3xl font-headline text-primary mb-1">{readingStory.title}</h3>
                  <div className="flex gap-2">
                    <Badge variant="secondary">{readingStory.language}</Badge>
                    <Badge variant="secondary">Age {readingStory.ageGroup}</Badge>
                  </div>
                </div>
              </div>

              <div className="p-8 flex-1 overflow-hidden flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <Button 
                    onClick={() => handlePlayAudio(readingStory)}
                    disabled={audioLoading}
                    className={`${isPlaying ? 'bg-destructive' : 'bg-secondary'} hover:scale-105 transition-transform text-white rounded-full px-6 py-6`}
                  >
                    {audioLoading ? (
                      <span className="flex items-center gap-2">
                        <Volume2 className="animate-pulse" />
                        {t('loading_audio')}
                      </span>
                    ) : isPlaying ? (
                      <span className="flex items-center gap-2">
                        <Pause />
                        {t('stop_audio')}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Play />
                        {t('listen_now')}
                      </span>
                    )}
                  </Button>
                </div>

                <ScrollArea className="flex-1 pr-4">
                  <p className="text-xl leading-relaxed font-body text-foreground/90 whitespace-pre-wrap">
                    {readingStory.content}
                  </p>
                </ScrollArea>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
