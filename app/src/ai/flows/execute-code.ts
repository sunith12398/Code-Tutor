
'use server';
/**
 * @fileOverview A code execution AI agent.
 *
 * - executeCode - A function that handles the code execution process.
 * - ExecuteCodeInput - The input type for the executeCode function.
 * - ExecuteCodeOutput - The return type for the executeCode function.
 */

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

// Map our languages to the identifiers used by the new code-runner engine
const LANGUAGE_MAP: Record<string, string> = {
  cpp: 'cpp',
  c: 'c',
  python: 'python',
  java: 'java',
  rust: 'rust',
};

export async function executeCode(
  input: ExecuteCodeInput
): Promise<ExecuteCodeOutput> {
  const runnerLanguage = LANGUAGE_MAP[input.language];
  if (!runnerLanguage) {
    return {
      output: `Error: Language "${input.language}" is not supported.`,
    };
  }
  
  const codeRunnerEndpoint = 'http://localhost:8080/execute';

  try {
    const response = await fetch(codeRunnerEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        language: runnerLanguage,
        code: input.code,
      }),
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error('Code Runner API Error:', response.status, errorText);
        return {
          output: `Error from execution engine: ${response.statusText}`,
        };
    }

    const result = await response.json();
    
    // The new engine provides a clean 'output' field with stdout and stderr combined.
    return { output: result.output || "No output produced." };

  } catch (error) {
    console.error('Failed to connect to local code-runner service:', error);
    return {
      output: 'Error: Could not connect to the local code execution service. Is Docker running?',
    };
  }
}
