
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

// Judge0 Language IDs: https://judge0.com/
const LANGUAGE_IDS: Record<string, number> = {
  cpp: 54, // GCC 9.2.0
  c: 50, // GCC 9.2.0
  python: 71, // Python 3.8.1
  java: 62, // OpenJDK 13.0.1
  rust: 73, // Rust 1.40.0
};

export async function executeCode(
  input: ExecuteCodeInput
): Promise<ExecuteCodeOutput> {
  const languageId = LANGUAGE_IDS[input.language];
  if (!languageId) {
    return {
      output: `Error: Language "${input.language}" is not supported.`,
    };
  }

  // NOTE: This assumes Judge0 is running on the same machine (localhost).
  // For a production deployment, you would change "localhost" to the
  // internal network address of your Judge0 service.
  const judge0Endpoint = 'http://localhost:2358/submissions?base64_encoded=false&wait=true';

  try {
    const response = await fetch(judge0Endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        source_code: input.code,
        language_id: languageId,
      }),
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error('Judge0 API Error:', response.status, errorText);
        return {
          output: `Error from execution engine: ${response.statusText}`,
        };
    }

    const result = await response.json();
    let output = '';

    if (result.stdout) {
      output += result.stdout;
    }
    if (result.stderr) {
      output += `\n[Error]\n${result.stderr}`;
    }
    if (result.compile_output) {
      output += `\n[Compile Error]\n${result.compile_output}`;
    }
     if (result.message) {
      output += `\n[Message]\n${result.message}`;
    }
    if (result.status && result.status.description) {
        output += `\n[Status: ${result.status.description}]`;
    }

    return { output: output.trim() };

  } catch (error) {
    console.error('Failed to connect to Judge0 service:', error);
    return {
      output: 'Error: Could not connect to the code execution service. Is it running?',
    };
  }
}
