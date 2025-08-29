'use server';

/**
 * @fileOverview An AI agent that analyzes code from an image.
 *
 * - analyzeCodeImage - A function that handles the code analysis process.
 * - AnalyzeCodeImageInput - The input type for the analyzeCodeImage function.
 * - AnalyzeCodeImageOutput - The return type for the analyzeCodeImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCodeImageInputSchema = z.object({
  question: z.string().describe('The question about the code in the image.'),
  language: z.string().describe('The programming language of the code in the image.'),
  imageDataUri: z
    .string()
    .describe(
      "A photo of code, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeCodeImageInput = z.infer<typeof AnalyzeCodeImageInputSchema>;

const AnalyzeCodeImageOutputSchema = z.object({
  analysis: z.string().describe('The analysis and explanation of the code in the image.'),
});
export type AnalyzeCodeImageOutput = z.infer<typeof AnalyzeCodeImageOutputSchema>;

export async function analyzeCodeImage(input: AnalyzeCodeImageInput): Promise<AnalyzeCodeImageOutput> {
  return analyzeCodeImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCodeImagePrompt',
  input: {schema: AnalyzeCodeImageInputSchema},
  output: {schema: AnalyzeCodeImageOutputSchema},
  prompt: `You are a helpful coding tutor. A user has provided an image of code and a question.
The programming language is {{language}}.
Please analyze the code in the image and answer the user's question.

Question: {{{question}}}
Image with code: {{media url=imageDataUri}}`,
});

const analyzeCodeImageFlow = ai.defineFlow(
  {
    name: 'analyzeCodeImageFlow',
    inputSchema: AnalyzeCodeImageInputSchema,
    outputSchema: AnalyzeCodeImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
