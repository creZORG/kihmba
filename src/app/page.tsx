"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

export default function Home() {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.kanye.rest/");
      const data = await res.json();
      setQuote(data.quote);
    } catch (error) {
      console.error("Failed to fetch Kanye quote", error);
      setQuote("Couldn't fetch a quote. The API might be down.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  const siteName = "kihumba.com";
  const greenShades = [
    '#2E7D32', '#388E3C', '#43A047', '#4CAF50', '#66BB6A',
    '#81C784', '#A5D6A7', '#C8E6C9', '#DCEDC8', '#E8F5E9', '#F1F8E9'
  ];

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background p-4 sm:p-6 md:p-8">
      <div className="z-10 w-full max-w-4xl text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">
          {siteName.split('').map((char, index) => (
            <span key={index} style={{ color: greenShades[index % greenShades.length] }}>
              {char}
            </span>
          ))} is coming soon...
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          I'm a little lazy at the moment
        </p>

        <div className="mt-12 w-full max-w-xl mx-auto">
          <p className="text-sm text-muted-foreground mb-2">In the moment, see what kanye west was upto</p>
          <div className="relative rounded-lg border-2 border-dashed bg-card p-6 text-center">
            <p className="text-lg italic text-foreground">
              {loading ? "Loading..." : `“${quote}”`}
            </p>
          </div>
          <Button onClick={fetchQuote} disabled={loading} variant="outline" className="mt-4">
            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Get another quote
          </Button>
        </div>

      </div>
    </div>
  );
}