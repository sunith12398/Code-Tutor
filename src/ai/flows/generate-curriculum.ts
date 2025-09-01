'use server';
/**
 * @fileOverview An AI agent that generates a curriculum for a programming language.
 *
 * - generateCurriculum - A function that handles the curriculum generation process.
 * - GenerateCurriculumInput - The input type for the generateCurriculum function.
 * - GenerateCurriculumOutput - The return type for the generateCurriculum function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TopicSchema = z.object({
  title: z.string().describe('A concise and clear title for the topic.'),
  description: z
    .string()
    .describe(
      'A brief, one-sentence explanation of what the topic covers.'
    ),
  slug: z
    .string()
    .describe(
      'A URL-friendly slug for the topic, using lowercase letters and hyphens for spaces (e.g., "hello-world").'
    ),
});

const CurriculumLevelSchema = z.object({
  level: z.string().describe('The difficulty level (e.g., "Beginner").'),
  topics: z
    .array(TopicSchema)
    .describe('A list of topics for this difficulty level.'),
});

const GenerateCurriculumInputSchema = z.object({
  language: z
    .string()
    .describe('The programming language for which to generate the curriculum.'),
});
export type GenerateCurriculumInput = z.infer<
  typeof GenerateCurriculumInputSchema
>;

const GenerateCurriculumOutputSchema = z.object({
  curriculum: z
    .array(CurriculumLevelSchema)
    .describe(
      'An array of curriculum levels, each containing a list of topics.'
    ),
});
export type GenerateCurriculumOutput = z.infer<
  typeof GenerateCurriculumOutputSchema
>;

export async function generateCurriculum(
  input: GenerateCurriculumInput
): Promise<GenerateCurriculumOutput> {
  return generateCurriculumFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCurriculumPrompt',
  input: { schema: GenerateCurriculumInputSchema },
  output: { schema: GenerateCurriculumOutputSchema },
  prompt: `You are an expert curriculum designer for programming languages. Your task is to generate a comprehensive learning path for the given language: {{language}}.

Create a curriculum with exactly four levels of difficulty: "Beginner", "Intermediate", "Advanced", and "Expert".

For each level, provide a list of 4 relevant topics. Each topic must include:
1. A clear 'title'.
2. A short 'description' (one sentence).
3. A URL-friendly 'slug'.

Structure your output precisely as requested.`,
});

const generateCurriculumFlow = ai.defineFlow(
  {
    name: 'generateCurriculumFlow',
    inputSchema: GenerateCurriculumInputSchema,
    outputSchema: GenerateCurriculumOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
