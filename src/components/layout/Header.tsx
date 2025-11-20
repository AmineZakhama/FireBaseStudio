'use client';

import { Menu } from 'lucide-react';
import React from 'react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from './LanguageSwitcher';
import { Link, usePathname } from '@/navigation';
import { Separator } from '../ui/separator';

export function Header() {
  const t = useTranslations('Header');

  const navLinks = React.useMemo(() => ([
    { href: '/', label: t('home') },
    { href: '/#about', label: t('about') },
    { href: '/#team', label: t('team') },
    { href: '/#events', label: t('events') },
    { href: '/#portfolio', label: t('portfolio') },
    { href: '/#contact', label: t('contact') },
  ]), [t]);

  const pathname = usePathname();
  const [activeLink, setActiveLink] = React.useState('/');
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => {
        if (!link.href.includes('#')) return null;
        return document.querySelector(link.href.substring(link.href.indexOf('#')));
      });

      const scrollPosition = window.scrollY + 100;
      setIsScrolled(window.scrollY > 10);

      if (pathname.includes('/events/')) {
        setActiveLink('');
        return;
      }

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i] as HTMLElement | null;
        if (section && section.offsetTop <= scrollPosition) {
          setActiveLink(navLinks[i]!.href);
          break;
        }
      }
    };

    if (!pathname.includes('/events/')) {
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll(); // init
      return () => window.removeEventListener('scroll', handleScroll);
    } else {
      setIsScrolled(true);
      setActiveLink('');
    }
  }, [pathname, navLinks]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname.includes('/events/')) {
      return;
    }

    if (href.startsWith('/#')) {
      e.preventDefault();
      const elementId = href.substring(href.indexOf('#'));
      const element = document.querySelector(elementId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setActiveLink(href);
      }
    }
  };

  const NavLinksComponent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <nav className={cn('flex items-center', isMobile ? 'flex-col space-y-4' : 'lg:space-x-6 space-x-4')}>
      {navLinks.map((link) => {
        const isActive = link.href === '/' ? pathname === '/' : activeLink === link.href;

        const linkElement = (
          <Link
            key={link.href}
            href={link.href as any}
            onClick={(e) => handleLinkClick(e, link.href)}
            className={cn(
              'font-medium transition-colors hover:text-primary whitespace-nowrap',
              isMobile ? 'text-lg' : 'text-sm',
              isActive ? 'text-primary' : 'text-muted-foreground',
            )}
          >
            {link.label}
          </Link>
        );

        return isMobile ? <SheetClose asChild key={link.href}>{linkElement}</SheetClose> : linkElement;
      })}
    </nav>
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        isScrolled || pathname.includes('/events/') ? 'border-b bg-background/80 backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="container flex h-20 items-center">
        <div className="flex-1 md:flex-none md:w-1/3">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="h-7 w-auto transition-colors" />
          </Link>
        </div>

        <div className="hidden flex-1 justify-center md:flex">
          <NavLinksComponent />
        </div>

        <div className="flex w-1/3 flex-1 items-center justify-end md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              </SheetHeader>
              <div className="p-4 flex flex-col h-full">
                <Link href="/" className="mb-8 flex items-center">
                  <Logo className="h-6 w-auto" />
                </Link>
                <NavLinksComponent isMobile />
                <Separator className="my-6" />
                 <div className="mt-auto flex justify-center items-center gap-4">
                  <LanguageSwitcher />
                  <ThemeToggle />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="hidden w-1/3 items-center justify-end space-x-2 md:flex">
          <LanguageSwitcher />
          <ThemeToggle />
          <Button asChild>
            <Link href="/#contact">{t('getInTouch')}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
