'use server';

/**
 * @fileOverview An AI agent for summarizing stories.
 *
 * - generateStorySummary - A function that handles the generation of story summaries.
 * - GenerateStorySummaryInput - The input type for the generateStorySummary function.
 * - GenerateStorySummaryOutput - The return type for the generateStorySummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStorySummaryInputSchema = z.object({
  storyContent: z.string().describe('The full text content of the story.'),
});
export type GenerateStorySummaryInput = z.infer<typeof GenerateStorySummaryInputSchema>;

const GenerateStorySummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the story.'),
  progress: z.string().describe('Progress of the story summarization.')
});
export type GenerateStorySummaryOutput = z.infer<typeof GenerateStorySummaryOutputSchema>;

export async function generateStorySummary(input: GenerateStorySummaryInput): Promise<GenerateStorySummaryOutput> {
  return generateStorySummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStorySummaryPrompt',
  input: {schema: GenerateStorySummaryInputSchema},
  output: {schema: GenerateStorySummaryOutputSchema},
  prompt: `You are an expert in creating summaries of children's stories. Please provide a short, one-sentence summary of the following story:\n\n{{{storyContent}}}`,
});

const generateStorySummaryFlow = ai.defineFlow(
  {
    name: 'generateStorySummaryFlow',
    inputSchema: GenerateStorySummaryInputSchema,
    outputSchema: GenerateStorySummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      ...output!,
      progress: 'Generated a short, one-sentence summary of the story.',
    };
  }
);
