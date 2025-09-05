
# Code Tutor: An Interactive Learning Platform

Code Tutor is a modern, AI-powered web application designed to provide an interactive learning experience for various programming languages. It features structured lessons, a hands-on coding environment with a live code execution engine, and an AI tutor to answer questions and provide explanations.

## Table of Contents

1.  [Technology Stack](#technology-stack)
2.  [Key Features](#key-features)
3.  [Project Structure](#project-structure)
4.  [Getting Started](#getting-started)
5.  [Core Components Explained](#core-components-explained)

---

## Technology Stack

This project is built with a modern, type-safe, and scalable technology stack.

*   **Framework:** [Next.js](https://nextjs.org/) (using the App Router)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) for utility-first styling.
*   **UI Components:** [ShadCN UI](https://ui.shadcn.com/) for a collection of accessible and reusable components.
*   **AI & Backend:** [Genkit](https://firebase.google.com/docs/genkit) for creating and managing AI-powered flows that connect to language models.
*   **Code Editor:** [Monaco Editor](https://microsoft.github.io/monaco-editor/) (the engine that powers VS Code) integrated via `@monaco-editor/react`.

---

## Key Features

*   **Multi-Language Learning Hub:** The `/learn` section provides structured learning paths for multiple programming languages (C, C++, Python, Java, Rust). Content is organized by difficulty (Beginner, Intermediate, etc.).
*   **Interactive Coding Environment:** The `/coding` page features a full-featured code editor where users can write, edit, and run code in any of the supported languages.
*   **AI-Powered Tutor:** Integrated directly into the coding environment is an AI Tutor. Users can ask conceptual questions or ask for help with their specific code, and the AI will provide explanations and suggestions.
*   **Dynamic Code Execution:** The application is designed to integrate with a secure code execution engine (like Judge0) to compile and run user-submitted code, providing immediate output and error feedback.
*   **Responsive Design:** The UI is fully responsive and works seamlessly on both desktop and mobile devices.

---

## Project Structure

The project follows a standard Next.js App Router structure. Here are the key directories and their purposes:

```
/
├── src/
│   ├── app/                # Main application routes
│   │   ├── coding/         # The interactive coding and AI tutor page
│   │   ├── learn/          # The main learning section with dynamic routes for languages and topics
│   │   ├── page.tsx        # The homepage of the application
│   │   └── layout.tsx      # The root layout for the entire app
│   │
│   ├── ai/                 # All AI-related code using Genkit
│   │   ├── flows/          # Contains the Genkit flows (e.g., `askTheTutor`, `executeCode`)
│   │   └── genkit.ts       # Genkit initialization and configuration
│   │
│   ├── components/         # Reusable React components
│   │   ├── ui/             # Unmodified components from the ShadCN UI library
│   │   ├── layout/         # Layout components like the Header
│   │   └── ...             # Custom components like `coding-page-content.tsx` and `ask-tutor-form.tsx`
│   │
│   ├── hooks/              # Custom React hooks (e.g., `use-toast.ts`)
│   │
│   └── lib/                # Utility functions and static data
│       ├── learning-content.ts # Contains all the educational content for the learning pages
│       └── utils.ts        # General utility functions (e.g., `cn` for class names)
│
├── public/                 # Static assets (images, fonts, etc.)
│
├── package.json            # Project dependencies and scripts
└── tailwind.config.ts      # Tailwind CSS configuration
```

---

## Getting Started

To run this project locally, you will need to have Node.js and npm installed.

**1. Install Dependencies:**
First, install the necessary npm packages.

```bash
npm install
```

**2. Set Up Environment Variables:**
The application uses Genkit, which requires an API key for the underlying generative model (e.g., Google's Gemini). Create a `.env` file in the root of the project and add your API key:

```env
GEMINI_API_KEY=your_api_key_here
```

**3. Run the Development Server:**
Start the Next.js development server.

```bash
npm run dev
```

The application will be available at `http://localhost:9002`.

---

## Core Components Explained

*   **`src/app/coding/page.tsx` & `src/components/coding-page-content.tsx`:**
    This is the heart of the interactive experience. It dynamically loads the Monaco Editor to avoid SSR issues. The `coding-page-content` component manages the state for the selected language, the code in the editor, the output, and the conversation with the AI tutor. It orchestrates calls to the backend Genkit flows.

*   **`src/components/ask-tutor-form.tsx`:**
    This component provides the chat interface for the AI Tutor. It displays the message history and handles user input, calling the `askTheTutor` flow when a user submits a question.

*   **`src/ai/flows/ask-the-tutor.ts`:**
    This is a Genkit flow that defines the AI's behavior. It takes a user's question and the current programming language, constructs a prompt for a large language model (LLM), and returns the model's formatted answer.

*   **`src/ai/flows/execute-code.ts`:**
    This flow is designed to be the entry point for code execution. It's built to be a placeholder that can be easily integrated with a secure backend like Judge0. It receives code from the frontend and is responsible for running it and returning the output.

*   **`src/lib/learning-content.ts`:**
    This file acts as a simple database for the educational content. It exports objects containing the curriculum structure and the detailed explanations and code examples for each topic, making it easy to add or edit lessons without changing the application's code.
