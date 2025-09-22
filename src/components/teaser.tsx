"use client";

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { getNewTeaser } from '@/app/actions';
import { Sparkles } from 'lucide-react';

const initialTeaser = "A portfolio that’s as stylish as it is fun — launching soon.";

export default function Teaser() {
  const [isPending, startTransition] = useTransition();
  const [pastTeasers, setPastTeasers] = useState<string[]>([initialTeaser]);
  const [currentTeaser, setCurrentTeaser] = useState<string>(initialTeaser);

  const handleGenerate = () => {
    startTransition(async () => {
      const newTeaser = await getNewTeaser(pastTeasers);
      setCurrentTeaser(newTeaser);
      setPastTeasers(prev => [...prev, newTeaser]);
    });
  };

  return (
    <div className="flex w-full max-w-lg flex-col items-center space-y-4">
      <div className="relative w-full rounded-lg border-2 border-dashed bg-card p-6 text-center">
        <p className="text-lg italic text-foreground">
          “{currentTeaser}”
        </p>
      </div>
      <Button onClick={handleGenerate} disabled={isPending} variant="outline">
        <Sparkles className={`mr-2 h-4 w-4 ${isPending ? 'animate-spin' : ''}`} />
        {isPending ? 'Generating...' : 'Get another teaser'}
      </Button>
    </div>
  );
}
