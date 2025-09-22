import AnimatedBackground from '@/components/animated-background';
import CountdownTimer from '@/components/countdown-timer';
import EmailSubscriptionForm from '@/components/email-subscription-form';
import SocialLinks from '@/components/social-links';
import Teaser from '@/components/teaser';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const launchDate = new Date();
  launchDate.setDate(launchDate.getDate() + 30); // 30 days from now

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background p-4 sm:p-6 md:p-8">
      <AnimatedBackground />
      <div className="z-10 w-full max-w-4xl">
        <header className="mb-8 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary sm:text-5xl">
            Styleload
          </h1>
        </header>

        <main className="flex flex-col items-center justify-center space-y-8 rounded-lg border bg-card/50 p-6 shadow-sm backdrop-blur-sm sm:p-8 md:p-12">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-extrabold tracking-tighter text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
              Something Stylish is Loading…
            </h2>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              Your personal portfolio is almost here.
            </p>
          </div>

          <div className="w-full max-w-lg">
            <CountdownTimer launchDate={launchDate} />
          </div>

          <Separator className="my-8" />
          
          <div className="w-full max-w-md text-center">
            <h3 className="font-headline text-xl font-semibold text-foreground">
              Be the first to know
            </h3>
            <p className="mt-1 text-muted-foreground">Get an email when we go live. No spam, we promise.</p>
            <EmailSubscriptionForm />
          </div>

          <Separator className="my-8" />

          <Teaser />

          <footer className="mt-8">
            <SocialLinks />
          </footer>
        </main>
      </div>
    </div>
  );
}
