
'use server';

/**
 * @fileOverview An AI agent that executes code and returns the output.
 *
 * - executeCode - A function that handles the code execution process.
 * - ExecuteCodeInput - The input type for the executeCode function.
 * - ExecuteCodeOutput - The return type for the executeCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExecuteCodeInputSchema = z.object({
  code: z.string().describe('The code to execute.'),
  language: z.string().describe('The programming language of the code.'),
});
export type ExecuteCodeInput = z.infer<typeof ExecuteCodeInputSchema>;

const ExecuteCodeOutputSchema = z.object({
  output: z.string().describe('The output of the executed code. If there are errors, this should contain the error messages.'),
});
export type ExecuteCodeOutput = z.infer<typeof ExecuteCodeOutputSchema>;

export async function executeCode(input: ExecuteCodeInput): Promise<ExecuteCodeOutput> {
  return executeCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'executeCodePrompt',
  input: {schema: ExecuteCodeInputSchema},
  output: {schema: ExecuteCodeOutputSchema},
  prompt: `You are a universal code interpreter. Your task is to analyze the provided code snippet in the specified language and return its exact standard output.

**Instructions:**
1.  **Analyze the Code:** Carefully examine the code logic.
2.  **Simulate Execution:** Determine what the code would print to the standard output.
3.  **Return ONLY the Output:** Your response must contain *only* the raw output. Do not include any explanations, comments, or markdown formatting like backticks.
4.  **Handle Errors:** If the code contains a syntax error or would result in a runtime error, return the standard error message that the language's compiler or interpreter would produce.

**Example 1: Successful Execution**
*   **Language:** Python
*   **Code:** \`print("Hello, World!")\`
*   **Your Expected Output:** \`Hello, World!\`

**Example 2: Error Handling**
*   **Language:** C++
*   **Code:** \`#include <iostream> int main() { std::cout << "Hello" << std::endl; }\`
*   **Your Expected Output:** \`error: expected ';' after expression\`

**Current Task:**
*   **Language:** {{language}}
*   **Code:**
\`\`\`{{language}}
{{{code}}}
\`\`\`
`,
});

const executeCodeFlow = ai.defineFlow(
  {
    name: 'executeCodeFlow',
    inputSchema: ExecuteCodeInputSchema,
    outputSchema: ExecuteCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
