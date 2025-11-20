import { Link } from '@/navigation';
import Image from 'next/image';
import { Calendar, MapPin, ArrowRight, Presentation, Lightbulb, PartyPopper } from 'lucide-react';

import type { Event } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTranslations } from 'next-intl';

type EventCardProps = {
  event: Event;
};

const categoryIcons = {
  Conference: <Presentation className="h-4 w-4" />,
  Workshop: <Lightbulb className="h-4 w-4" />,
  'Social Event': <PartyPopper className="h-4 w-4" />,
  Festival: <PartyPopper className="h-4 w-4" />,
};

export default function EventCard({ event }: EventCardProps) {
  const t = useTranslations('Events');
  const shared = useTranslations('Shared');

  return (
    <Link href={`/events/${event.id}`} className="group block h-full">
      <Card className="flex h-full transform flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-border/60 bg-card">
        <CardHeader className="p-0">
          <div className="relative overflow-hidden aspect-[3/2]">
            <Image
              src={event.imageUrl}
              alt={event.title}
              fill
              className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
              data-ai-hint={event.imageHint}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <Badge variant="secondary" className="absolute right-4 top-4 flex items-center gap-2">
              {categoryIcons[event.category]}
              <span className="font-semibold">{t(event.category.toLowerCase().replace(' ', ''))}</span>
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col p-6">
          <CardTitle className="mb-2 text-xl font-bold font-headline group-hover:text-primary transition-colors">{t(event.id)}</CardTitle>
          <div className="mt-auto space-y-3 pt-4 text-sm">
            <div className="flex items-center gap-3 text-muted-foreground">
              <Calendar className="h-4 w-4 text-primary" />
              <span className="font-medium">{event.date}</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="font-medium">{event.location}</span>
            </div>
          </div>
           <div className="mt-4 flex items-center text-sm font-semibold text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {shared('viewDetails')} <ArrowRight className="ml-2 h-4 w-4" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
