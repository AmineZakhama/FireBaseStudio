'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { Link } from '@/navigation';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScroll, useTransform, motion } from 'framer-motion';
import imageData from '@/lib/placeholder-images.json';
import { useTranslations } from 'next-intl';

const heroImage = imageData.placeholderImages.find(img => img.id === 'hero-1');

export function ParallaxHero() {
  const t = useTranslations('Hero');
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '200%']);

  return (
    <section
      id="home"
      ref={ref}
      className="relative h-screen w-full overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          y: backgroundY,
        }}
      >
        <Image
          src={heroImage?.imageUrl || "https://picsum.photos/seed/hero1/1920/1280"}
          alt={heroImage?.description || "Vibrant event with a large crowd"}
          fill
          className="object-cover"
          priority
          sizes="100vw"
          data-ai-hint={heroImage?.imageHint}
        />
        <div className="absolute inset-0 bg-black/60" />
      </motion.div>
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-background/60 to-transparent" />

      <motion.div
        className="relative z-20 flex h-full flex-col items-center justify-center text-center"
        style={{
          y: textY,
        }}
      >
        <div className="container animate-fade-in-up px-4">
          <h1 className="font-headline text-5xl font-bold tracking-tighter text-white sm:text-6xl md:text-7xl lg:text-8xl">
            {t('title')}
          </h1>
          <p className="mx-auto mt-6 max-w-[700px] text-lg text-slate-100 md:text-xl">
            {t('subtitle')}
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/#events">
                {t('exploreEvents')} <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-primary" asChild>
              <Link href="/#contact">{t('getInTouch')}</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
