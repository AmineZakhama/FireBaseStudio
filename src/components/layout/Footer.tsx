import { Instagram, Linkedin, Twitter, Facebook, Phone } from 'lucide-react';
import { Link } from '@/navigation';

import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <>
      {/* Desktop Footer */}
      <footer className="hidden md:block border-t bg-background">
        <div className="container py-8">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex flex-col items-center gap-4 md:items-start">
              <Link href="/" aria-label="Go to homepage">
                <Logo className="h-7 w-auto" />
              </Link>
              <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Eventide. All rights reserved.</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" asChild>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <Facebook className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                  <Twitter className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Instagram className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Footer */}
      <footer className="md:hidden fixed bottom-0 left-0 right-0 border-t bg-background/95 backdrop-blur-sm z-50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
             <Button variant="ghost" size="icon" asChild>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <Facebook className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                  <Twitter className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Instagram className="h-5 w-5" />
                </a>
              </Button>
          </div>
          <Button asChild size="sm">
            <Link href="/#contact">
              Contact Us
              <Phone className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </footer>
    </>
  );
}
