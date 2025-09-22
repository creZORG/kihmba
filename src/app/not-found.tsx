import Link from 'next/link';
import { Button } from '@/components/ui/button';
import AnimatedBackground from '@/components/animated-background';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background p-4 text-center">
      <AnimatedBackground />
      <div className="z-10 w-full max-w-2xl">
        <h1 className="text-8xl font-bold text-primary sm:text-9xl">404</h1>
        <p className="mt-4 text-2xl font-semibold sm:text-3xl">
          Oops! Page Not Found.
        </p>
        <p className="mt-4 text-lg text-muted-foreground">
          Looks like you've stumbled upon a page that doesn't exist. Maybe it's on a vacation?
        </p>
        <div className="mt-12">
            <Button asChild>
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Go Back Home
              </Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
