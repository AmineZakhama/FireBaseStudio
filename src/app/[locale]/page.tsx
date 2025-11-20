import Image from 'next/image';
import { ArrowRight, PartyPopper, Presentation, Lightbulb, Mail, Phone, MapPin, User, Star, Target, Milestone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UPCOMING_EVENTS, PAST_EVENTS, TEAM_MEMBERS } from '@/lib/placeholder-data';
import EventCard from '@/components/EventCard';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ContactForm } from '@/components/ContactForm';
import { ParallaxHero } from '@/components/layout/ParallaxHero';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';

export default function Home() {
  const about = useTranslations('About');
  const team = useTranslations('Team');
  const events = useTranslations('Events');
  const portfolio = useTranslations('Portfolio');
  const contact = useTranslations('Contact');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <ParallaxHero />

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 bg-background">
        <div className="container animate-fade-in-up">
          <div className="mb-16 text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">{about('title')}</h2>
            <p className="mx-auto mt-4 max-w-[700px] text-lg text-muted-foreground md:text-xl">
              {about('subtitle')}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-headline text-2xl font-bold">{about('missionTitle')}</h3>
                  <p className="text-muted-foreground mt-2 text-base leading-relaxed">
                    {about('missionText')}
                  </p>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Milestone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-headline text-2xl font-bold">{about('historyTitle')}</h3>
                  <p className="text-muted-foreground mt-2 text-base leading-relaxed">
                    {about('historyText')}
                  </p>
                </div>
            </div>
               <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Star className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-headline text-2xl font-bold">{about('commitmentTitle')}</h3>
                  <p className="text-muted-foreground mt-2 text-base leading-relaxed">
                    {about('commitmentText')}
                  </p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 md:py-32 bg-muted/30">
        <div className="container animate-fade-in-up">
            <div className="mb-16 text-center">
              <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">{team('title')}</h2>
              <p className="mx-auto mt-4 max-w-[600px] text-lg text-muted-foreground md:text-xl">
                {team('subtitle')}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {TEAM_MEMBERS.map((member) => (
                <div key={member.name} className="flex flex-col items-center text-center gap-4 animate-fade-in-up">
                    <Avatar className="h-32 w-32 border-4 border-primary/20">
                      <AvatarImage src={member.imageUrl} alt={member.name} data-ai-hint={member.imageHint} className="object-cover" />
                      <AvatarFallback><User /></AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <h4 className="text-xl font-bold font-headline">{member.name}</h4>
                      <p className="font-semibold text-primary">{team(member.role.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'))}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{team(member.bio.substring(0, 15).toLowerCase().replace(/ /g, '-'))}</p>
                </div>
              ))}
            </div>
          </div>
      </section>

      {/* Upcoming Events Section */}
      <section id="events" className="py-20 md:py-32 bg-background">
        <div className="container animate-fade-in-up">
          <div className="mb-16 text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">{events('title')}</h2>
            <p className="mx-auto mt-4 max-w-[600px] text-lg text-muted-foreground md:text-xl">
              {events('subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {UPCOMING_EVENTS.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="bg-muted/30 py-20 md:py-32">
        <div className="container animate-fade-in-up">
          <div className="mb-16 text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">{portfolio('title')}</h2>
            <p className="mx-auto mt-4 max-w-[600px] text-lg text-muted-foreground md:text-xl">
              {portfolio('subtitle')}
            </p>
          </div>
          <Tabs defaultValue={PAST_EVENTS[0].id} className="w-full">
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 h-auto">
              {PAST_EVENTS.map((event) => (
                <TabsTrigger key={event.id} value={event.id}>
                  {portfolio(event.id)}
                </TabsTrigger>
              ))}
            </TabsList>
            {PAST_EVENTS.map((event) => (
              <TabsContent key={event.id} value={event.id}>
                <div className="mt-8">
                  <p className="mb-8 text-center text-muted-foreground">{portfolio(`${event.id}-description`)}</p>
                  <Carousel
                    opts={{
                      align: "start",
                      loop: true,
                    }}
                    className="w-full"
                  >
                    <CarouselContent>
                      {event.images.map((image, index) => (
                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                          <div className="group relative aspect-video overflow-hidden rounded-lg">
                            <Image
                              src={image.url}
                              alt={image.alt}
                              fill
                              className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-background">
        <div className="container animate-fade-in-up">
          <div className="mb-16 text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">{contact('title')}</h2>
            <p className="mx-auto mt-4 max-w-[600px] text-lg text-muted-foreground md:text-xl">
              {contact('subtitle')}
            </p>
          </div>

          <div className="grid gap-16 lg:grid-cols-5">
            <div className="space-y-8 lg:col-span-2">
              <h3 className="font-headline text-2xl font-bold">{contact('infoTitle')}</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold">{contact('officeTitle')}</h4>
                    <p className="text-muted-foreground">123 Eventide Lane, Celebration City, 12345</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold">{contact('emailTitle')}</h4>
                    <a href="mailto:hello@eventide.com" className="text-muted-foreground transition-colors hover:text-primary">hello@eventide.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold">{contact('callTitle')}</h4>
                    <a href="tel:+1234567890" className="text-muted-foreground transition-colors hover:text-primary">(123) 456-7890</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="rounded-xl border bg-card p-8 shadow-lg">
                  <h3 className="mb-6 font-headline text-2xl font-bold">{contact('formTitle')}</h3>
                  <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}