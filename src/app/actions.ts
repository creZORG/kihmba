
'use server';

import { generateEngagingTeaser } from '@/ai/flows/generate-engaging-teasers';

const siteDescription = `A sleek, modern, and playful personal portfolio website is on the way. It’s designed to showcase creativity, technical skill, and personality in one stylish package. Expect a bold mix of minimal design, vibrant accents, smooth animations, and interactive elements that feel alive. This portfolio won’t just display projects—it will tell a story. Visitors will step into a digital space that blends professionalism with fun, highlighting everything from serious client work to personal experiments that reflect a unique style.`;

export async function getNewTeaser(pastContent: string[]): Promise<string> {
  try {
    const result = await generateEngagingTeaser({
      siteDescription,
      pastContent,
    });
    return result.teaser;
  } catch (error) {
    console.error("Error generating teaser:", error);
    return "Something amazing is in the works. Stay tuned!";
  }
}
