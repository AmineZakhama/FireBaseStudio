import { UPCOMING_EVENTS } from '@/lib/placeholder-data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Calendar, MapPin, User, Camera, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useTranslations } from 'next-intl';

export default function EventPage({ params }: { params: { id: string } }) {
  const t = useTranslations('EventDetail');
  const tEvents = useTranslations('Events');
  const tTeam = useTranslations('Team');
  const event = UPCOMING_EVENTS.find((e) => e.id === params.id);

  if (!event) {
    notFound();
  }

  return (
    <>
      <div className="relative h-[50vh] min-h-[400px] w-full">
          <Image
          src={event.imageUrl}
          alt={tEvents(event.id)}
          fill
          className="object-cover"
          priority
          data-ai-hint={event.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/60 to-transparent" />
          <div className="container relative flex h-full items-end pb-12">
              <div className="max-w-3xl animate-fade-in-up">
                  <Badge variant="secondary" className="mb-2">{tEvents(event.category.toLowerCase().replace(' ', ''))}</Badge>
                  <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-6xl">
                      {tEvents(event.id)}
                  </h1>
              </div>
          </div>
      </div>
      <div className="container py-12">
      <div className="grid gap-16 lg:grid-cols-5">
          <div className="lg:col-span-3">
              <section id="about" className="animate-fade-in-up">
                  <h2 className="font-headline mb-4 text-3xl font-bold">{t('about.title')}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">{tEvents(`${event.id}-longDescription`)}</p>
              </section>

              {event.images && event.images.length > 0 && (
                <section id="gallery" className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                   <h2 className="font-headline mb-4 text-3xl font-bold flex items-center gap-3">
                    <Camera className="w-8 h-8 text-primary" />
                    {t('gallery.title')}
                  </h2>
                  <Carousel
                    opts={{
                      align: "start",
                      loop: true,
                    }}
                    className="w-full"
                  >
                    <CarouselContent>
                      {event.images.map((image, index) => (
                        <CarouselItem key={index} className="md:basis-1/2">
                          <div className="group relative aspect-video overflow-hidden rounded-lg">
                            <Image
                              src={image.url}
                              alt={image.alt}
                              fill
                              className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, 50vw"
                              data-ai-hint={image.hint}
                            />
                            <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden sm:flex" />
                    <CarouselNext className="hidden sm:flex" />
                  </Carousel>
                </section>
              )}

              {event.schedule.length > 0 && (
              <section id="schedule" className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                  <h2 className="font-headline mb-4 text-3xl font-bold">{t('schedule.title')}</h2>
                  <Accordion type="single" collapsible className="w-full">
                  {event.schedule.map((item, index) => (
                      <AccordionItem value={`item-${index}`} key={index}>
                      <AccordionTrigger className="text-lg hover:no-underline">
                          <div className="flex items-center gap-4 text-start">
                          <span className="text-primary font-semibold w-24 text-left">{item.time}</span>
                          <span>{t(`schedule.${event.id}-${index}-title`)}</span>
                          </div>
                      </AccordionTrigger>
                      <AccordionContent className="pl-[calc(6rem+1rem)] text-muted-foreground text-start">
                          {t(`schedule.${event.id}-${index}-description`)}
                      </AccordionContent>
                      </AccordionItem>
                  ))}
                  </Accordion>
              </section>
              )}

              {event.speakers.length > 0 && (
              <section id="speakers" className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                  <h2 className="font-headline mb-6 text-3xl font-bold">{t('speakers.title')}</h2>
                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  {event.speakers.map((speaker) => (
                      <div key={speaker.name} className="flex items-center gap-4">
                      <Avatar className="h-20 w-20">
                          <AvatarImage src={speaker.imageUrl} alt={speaker.name} data-ai-hint={speaker.imageHint} className="object-cover" />
                          <AvatarFallback><User /></AvatarFallback>
                      </Avatar>
                      <div>
                          <h3 className="text-xl font-bold">{speaker.name}</h3>
                          <p className="text-md text-primary">{tTeam(speaker.title.toLowerCase().replace(', ', '-').replace(' ', '-'))}</p>
                      </div>
                      </div>
                  ))}
                  </div>
              </section>
              )}
          </div>
          <aside className="lg:col-span-2">
              <div className="sticky top-24 rounded-xl border bg-card p-6 shadow-lg animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              <h3 className="font-headline mb-6 text-2xl font-bold">{t('details.title')}</h3>
              <div className="space-y-6">
                  <div className="flex items-start gap-4">
                  <Calendar className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                      <h4 className="text-lg font-semibold">{t('details.date')}</h4>
                      <p className="text-muted-foreground">{event.date}</p>
                  </div>
                  </div>
                   <Dialog>
                    <DialogTrigger asChild>
                      <div className="flex items-start gap-4 cursor-pointer group">
                        <MapPin className="mt-1 h-6 w-6 flex-shrink-0 text-primary transition-colors group-hover:text-primary/80" />
                        <div>
                          <h4 className="text-lg font-semibold transition-colors group-hover:text-primary/80">{t('details.location')}</h4>
                          <p className="text-muted-foreground">{event.location}</p>
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl h-[80vh]">
                      <DialogHeader>
                        <DialogTitle>{event.location}</DialogTitle>
                      </DialogHeader>
                      <div className="w-full h-full rounded-lg overflow-hidden mt-4">
                        <iframe
                          width="100%"
                          height="100%"
                          frameBorder="0"
                          scrolling="no"
                          src={`https://maps.google.com/maps?q=${encodeURIComponent(event.location)}&output=embed`}
                        ></iframe>
                      </div>
                    </DialogContent>
                  </Dialog>
              </div>
               
              </div>
          </aside>
      </div>
      </div>
    </>
  );
}
