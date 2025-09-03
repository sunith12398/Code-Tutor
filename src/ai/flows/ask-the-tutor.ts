'use server';
/**
 * @fileOverview A code tutor AI agent.
 *
 * - askTheTutor - A function that handles the code tutoring process.
 * - AskTheTutorInput - The input type for the askTheTutor function.
 * - AskTheTutorOutput - The return type for the askTheTutor function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const AskTheTutorInputSchema = z.object({
  question: z.string().describe('The user question about coding.'),
  language: z.string().describe('The programming language for the question'),
});
export type AskTheTutorInput = z.infer<typeof AskTheTutorInputSchema>;

const AskTheTutorOutputSchema = z.object({
  answer: z
    .string()
    .describe(
      'The answer to the user question formatted as a markdown string.'
    ),
});
export type AskTheTutorOutput = z.infer<typeof AskTheTutorOutputSchema>;

export async function askTheTutor(
  input: AskTheTutorInput
): Promise<AskTheTutorOutput> {
  return askTheTutorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askTheTutorPrompt',
  input: { schema: AskTheTutorInputSchema },
  output: { schema: AskTheTutorOutputSchema },
  prompt: `You are a helpful coding tutor. Please answer the following question about {{language}}.
  Format the answer as a markdown string.

  Question:
  {{{question}}}`,
});

const askTheTutorFlow = ai.defineFlow(
  {
    name: 'askTheTutorFlow',
    inputSchema: AskTheTutorInputSchema,
    outputSchema: AskTheTutorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
