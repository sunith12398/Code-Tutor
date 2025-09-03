'use server';
/**
 * @fileOverview A code execution AI agent.
 *
 * - executeCode - A function that handles the code execution process.
 * - ExecuteCodeInput - The input type for the executeCode function.
 * - ExecuteCodeOutput - The return type for the executeCode function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ExecuteCodeInputSchema = z.object({
  code: z.string().describe('The code to execute'),
  language: z.string().describe('The programming language for the code'),
});
export type ExecuteCodeInput = z.infer<typeof ExecuteCodeInputSchema>;

const ExecuteCodeOutputSchema = z.object({
  output: z.string().describe('The output of the code execution'),
});
export type ExecuteCodeOutput = z.infer<typeof ExecuteCodeOutputSchema>;

export async function executeCode(
  input: ExecuteCodeInput
): Promise<ExecuteCodeOutput> {
  return executeCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'executeCodePrompt',
  input: { schema: ExecuteCodeInputSchema },
  output: { schema: ExecuteCodeOutputSchema },
  prompt: `You are a universal code interpreter.
  Execute the following {{language}} code and return only the output.
  Do not explain the code or the output. Just return the raw output.

  Code:
  \`\`\`
  {{{code}}}
  \`\`\``,
});

const executeCodeFlow = ai.defineFlow(
  {
    name: 'executeCodeFlow',
    inputSchema: ExecuteCodeInputSchema,
    outputSchema: ExecuteCodeOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
