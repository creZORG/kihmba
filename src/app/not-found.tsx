import Link from 'next/link';
import { Button } from '@/components/ui/button';
import AnimatedBackground from '@/components/animated-background';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background p-4 text-center">
      <AnimatedBackground />
      <div className="z-10 w-full max-w-2xl">
        <h1 className="text-6xl font-bold text-primary sm:text-7xl">Whoa There!</h1>
        <p className="mt-4 text-2xl font-semibold sm:text-3xl">
          This page doesn't exist... yet.
        </p>
        <p className="mt-4 text-lg text-muted-foreground">
          I'm still building things out since the site is coming soon. Patience, young grasshopper!
        </p>
        <div className="mt-12">
            <Button asChild>
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Take Me Back
              </Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
