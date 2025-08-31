import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import fs from 'fs';
import path from 'path';

// IMPORTANT: This is a simplified execution environment.
// For a production application, you MUST use a secure, isolated sandbox
// like Docker containers to prevent security vulnerabilities.
// Running user-submitted code directly on the server is extremely dangerous.

export async function POST(request: Request) {
  try {
    const { language, code } = await request.json();

    if (!code) {
      return NextResponse.json({ error: 'No code provided.' }, { status: 400 });
    }

    const tempDir = path.join(process.cwd(), 'temp');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir);
    }

    const uniqueId = Date.now() + '-' + Math.random().toString(36).substring(2, 9);
    
    const fileExtensionMap: { [key: string]: string } = {
      cpp: 'cpp',
      c: 'c',
      python: 'py',
      ruby: 'rb',
      rust: 'rs',
    };

    const extension = fileExtensionMap[language];
    if (!extension) {
      return NextResponse.json({ error: 'Unsupported language.' }, { status: 400 });
    }

    const fileName = `${uniqueId}.${extension}`;
    const filePath = path.join(tempDir, fileName);
    const outputExe = path.join(tempDir, `${uniqueId}.out`);

    fs.writeFileSync(filePath, code);

    const getCommand = (): string => {
        switch (language) {
            case 'cpp':
                return `g++ "${filePath}" -o "${outputExe}" && "${outputExe}"`;
            case 'c':
                return `gcc "${filePath}" -o "${outputExe}" && "${outputExe}"`;
            case 'python':
                return `python3 "${filePath}"`;
            case 'ruby':
                return `ruby "${filePath}"`;
            case 'rust':
                return `rustc "${filePath}" -o "${outputExe}" && "${outputExe}"`;
            default:
                return '';
        }
    };
    
    const command = getCommand();

    if (!command) {
        return NextResponse.json({ error: `Language "${language}" is not supported.` }, { status: 400 });
    }

    return new Promise((resolve) => {
      exec(command, { timeout: 10000 }, (error, stdout, stderr) => {
        // Cleanup files
        fs.unlink(filePath, (err) => { if(err) console.error("Error deleting source file:", err)});
        if (language === 'cpp' || language === 'c' || language === 'rust') {
          fs.unlink(outputExe, (err) => { 
              // Ignore error if file doesn't exist (e.g., compilation failed)
              if (err && err.code !== 'ENOENT') {
                console.error("Error deleting executable file:", err)
              }
          });
        }

        if (error) {
          // Execution error (might include compile errors)
          resolve(NextResponse.json({ output: stderr || error.message }));
        } else if (stderr) {
          // Program ran but wrote to stderr
          resolve(NextResponse.json({ output: stderr }));
        } else {
          // Success
          resolve(NextResponse.json({ output: stdout }));
        }
      });
    });

  } catch (err: any) {
    return NextResponse.json({ error: 'An unexpected server error occurred.', details: err.message }, { status: 500 });
  }
}
