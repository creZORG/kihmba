"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import AnimatedBackground from '@/components/animated-background';
import { Home, MapPin } from 'lucide-react';

export default function NotFound() {
  const [location, setLocation] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLocation = async () => {
      setLoading(true);
      try {
        const res = await fetch('https://ip-api.com/json/?fields=status,message,country,regionName,city,county');
        const data = await res.json();
        if (data.status === 'success') {
          const locationParts = [data.city, data.county, data.regionName, data.country].filter(Boolean);
          setLocation(locationParts.join(', '));
        } else {
          setLocation("Could not determine your location.");
        }
      } catch (error) {
        console.error("Failed to fetch location", error);
        setLocation("Could not determine your location.");
      }
      setLoading(false);
    };

    fetchLocation();
  }, []);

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
        <div className="mt-12 space-y-4">
            <Button asChild>
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Take Me Back
              </Link>
            </Button>
            <div className="mt-8">
              <p className="text-muted-foreground">...or see where you're at:</p>
              <div className="mt-2 flex items-center justify-center rounded-lg border-2 border-dashed bg-card p-4">
                <MapPin className="mr-3 h-5 w-5 text-accent" />
                <p className="text-foreground">
                  {loading ? "Finding you on the map..." : location}
                </p>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}
