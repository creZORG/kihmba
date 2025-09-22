// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview Generates engaging teaser content (taglines, project snippets) for the "Coming Soon" landing page.
 *
 * - generateEngagingTeaser - A function that generates teaser content.
 * - GenerateEngagingTeaserInput - The input type for the generateEngagingTeaser function.
 * - GenerateEngagingTeaserOutput - The return type for the generateEngagingTeaser function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEngagingTeaserInputSchema = z.object({
  siteDescription: z
    .string()
    .describe('A description of the portfolio website and its purpose.'),
  pastContent: z.array(z.string()).optional().describe('Previously generated content to avoid duplication.'),
});
export type GenerateEngagingTeaserInput = z.infer<typeof GenerateEngagingTeaserInputSchema>;

const GenerateEngagingTeaserOutputSchema = z.object({
  teaser: z.string().describe('The generated teaser content.'),
});
export type GenerateEngagingTeaserOutput = z.infer<typeof GenerateEngagingTeaserOutputSchema>;

export async function generateEngagingTeaser(
  input: GenerateEngagingTeaserInput
): Promise<GenerateEngagingTeaserOutput> {
  return generateEngagingTeaserFlow(input);
}

const generateEngagingTeaserPrompt = ai.definePrompt({
  name: 'generateEngagingTeaserPrompt',
  input: {schema: GenerateEngagingTeaserInputSchema},
  output: {schema: GenerateEngagingTeaserOutputSchema},
  prompt: `You are a marketing expert tasked with generating engaging teaser content for a personal portfolio website that is launching soon.

  The website is described as follows: {{{siteDescription}}}

  Generate a short, creative, and engaging teaser (tagline or project snippet) to capture visitor interest and encourage them to subscribe for updates. The teaser should be no more than 2 sentences.

  Make sure it sounds friendly and modern without being too informal.

  Avoid repeating previously generated content, if any is available. Previously generated content: {{#each pastContent}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Only return the teaser itself without any extra text or explanation. Do not include quotation marks unless the website is actually quoting something.
  `,
});

const generateEngagingTeaserFlow = ai.defineFlow(
  {
    name: 'generateEngagingTeaserFlow',
    inputSchema: GenerateEngagingTeaserInputSchema,
    outputSchema: GenerateEngagingTeaserOutputSchema,
  },
  async input => {
    const {output} = await generateEngagingTeaserPrompt(input);
    return output!;
  }
);
