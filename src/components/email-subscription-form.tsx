"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Rocket, CheckCircle } from 'lucide-react';

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
});

export default function EmailSubscriptionForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(values);
    setIsSubmitting(false);
    setIsSubmitted(true);
  }

  if (isSubmitted) {
    return (
      <div className="mt-4 flex flex-col items-center text-center p-4 border-2 border-dashed rounded-lg bg-card">
        <CheckCircle className="h-12 w-12 text-green-500 mb-2" />
        <h3 className="font-headline text-xl font-semibold">You're on the list!</h3>
        <p className="text-muted-foreground">We'll let you know when we launch.</p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="mt-4 space-y-4">
        <div className="flex w-full flex-col items-center gap-2 sm:flex-row sm:items-start">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="w-full flex-grow">
                <FormControl>
                  <Input placeholder="your.email@example.com" {...field} className="text-center sm:text-left" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button 
            type="submit" 
            className="w-full sm:w-auto flex-shrink-0 bg-accent text-accent-foreground hover:bg-accent/90 focus-visible:ring-accent"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              'Subscribing...'
            ) : (
              <>
                <span>Notify Me</span>
                <Rocket className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
