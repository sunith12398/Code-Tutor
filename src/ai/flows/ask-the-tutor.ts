'use server';

/**
 * @fileOverview An AI agent that helps users with coding questions.
 *
 * - askTheTutor - A function that handles the question answering process.
 * - AskTheTutorInput - The input type for the askTheTutor function.
 * - AskTheTutorOutput - The return type for the askTheTutor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskTheTutorInputSchema = z.object({
  question: z.string().describe('The coding question to ask the tutor.'),
  language: z.string().describe('The programming language for the question.'),
});
export type AskTheTutorInput = z.infer<typeof AskTheTutorInputSchema>;

const AskTheTutorOutputSchema = z.object({
  answer: z.string().describe('The answer to the coding question, including a code snippet if applicable.'),
});
export type AskTheTutorOutput = z.infer<typeof AskTheTutorOutputSchema>;

export async function askTheTutor(input: AskTheTutorInput): Promise<AskTheTutorOutput> {
  return askTheTutorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askTheTutorPrompt',
  input: {schema: AskTheTutorInputSchema},
  output: {schema: AskTheTutorOutputSchema},
  prompt: `You are a helpful coding tutor. Please answer the following question about {{language}} clearly and concisely.

If the question asks for code, provide a code snippet in a markdown block.

Question: {{{question}}}`,
});

const askTheTutorFlow = ai.defineFlow(
  {
    name: 'askTheTutorFlow',
    inputSchema: AskTheTutorInputSchema,
    outputSchema: AskTheTutorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

    