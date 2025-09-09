'use client';
import Link from 'next/link';
import { useState } from 'react';
import { LogoIcon } from './logo-icon';
import { Button } from './ui/button';
import { ContactForm } from './contact-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';

export function SiteHeader() {
  const [isContactModalOpen, setContactModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center">
          <Link href="/" className="mr-6 flex items-center space-x-3">
            <LogoIcon className="h-8" />
          </Link>
          <div className="flex flex-1 items-center justify-end space-x-1 md:space-x-2">
            <Button asChild variant="ghost">
              <a href="#sectors">Sectors</a>
            </Button>
            <Button asChild variant="ghost">
              <a href="#solutions-tool">Solutions AI</a>
            </Button>
            <Button onClick={() => setContactModalOpen(true)}>Contact Us</Button>
          </div>
        </div>
      </header>
      <Dialog open={isContactModalOpen} onOpenChange={setContactModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Contact Us</DialogTitle>
            <DialogDescription>
              Have a project in mind or want to learn more? We'd love to hear from you.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <ContactForm onSuccess={() => setContactModalOpen(false)} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
