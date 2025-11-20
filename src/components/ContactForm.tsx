'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useEffect } from 'react';

import { submitContactForm, type ContactFormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

function SubmitButton() {
  const { pending } = useFormStatus();
  const t = useTranslations('Contact');

  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          {t('sending')}
        </>
      ) : (
        <>
          {t('sendMessage')} <ArrowRight className="ml-2 h-5 w-5" />
        </>
      )}
    </Button>
  );
}

export function ContactForm() {
  const t = useTranslations('Contact');
  const initialState: ContactFormState = null;
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.status === 'success') {
      toast({
        title: t('toastSuccessTitle'),
        description: state.message,
      });
      // Consider resetting the form here
    } else if (state?.status === 'error') {
      toast({
        title: t('toastErrorTitle'),
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast, t]);

  return (
    <form action={formAction} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">{t('name')}</Label>
          <Input id="name" name="name" placeholder={t('namePlaceholder')} required />
          {state?.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">{t('email')}</Label>
          <Input id="email" name="email" type="email" placeholder={t('emailPlaceholder')} required />
          {state?.errors?.email && <p className="text-sm text-destructive">{state.errors.email[0]}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="subject">{t('subject')}</Label>
        <Input id="subject" name="subject" placeholder={t('subjectPlaceholder')} required />
        {state?.errors?.subject && <p className="text-sm text-destructive">{state.errors.subject[0]}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">{t('message')}</Label>
        <Textarea id="message" name="message" placeholder={t('messagePlaceholder')} rows={6} required />
        {state?.errors?.message && <p className="text-sm text-destructive">{state.errors.message[0]}</p>}
      </div>
      <div>
        <SubmitButton />
      </div>
    </form>
  );
}
