'use client';
import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import { submitContactFormAction } from '@/app/actions';
import { useEffect, useRef } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Send } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const initialState = {
  success: false,
  error: null,
  fieldErrors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2" />
          Sending...
        </>
      ) : (
        <>
          <Send className="mr-2" />
          Send Message
        </>
      )}
    </Button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitContactFormAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Message Sent!',
        description: "Thanks for reaching out. We'll get back to you shortly.",
      });
      formRef.current?.reset();
    }
    if (state.error && !state.fieldErrors) {
      toast({
        variant: 'destructive',
        title: 'An Error Occurred',
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <Card className="bg-card/50">
      <CardContent className="p-6">
        <form ref={formRef} action={formAction} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">Name</label>
              <Input id="name" name="name" placeholder="Your Name" required />
              {state.fieldErrors?.name && <p className="text-sm text-destructive">{state.fieldErrors.name}</p>}
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Email</label>
              <Input id="email" name="email" type="email" placeholder="your.email@example.com" required />
              {state.fieldErrors?.email && <p className="text-sm text-destructive">{state.fieldErrors.email}</p>}
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="company" className="text-sm font-medium">Company (Optional)</label>
            <Input id="company" name="company" placeholder="Your Company" />
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium">Message</label>
            <Textarea id="message" name="message" placeholder="How can we help you?" required minLength={10} className="min-h-[120px]" />
            {state.fieldErrors?.message && <p className="text-sm text-destructive">{state.fieldErrors.message}</p>}
          </div>
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
