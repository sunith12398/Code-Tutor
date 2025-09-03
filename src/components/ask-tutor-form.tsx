
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Bot, CodeXml, Loader2, Send } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface AskTutorFormProps {
  aiQuestion: string;
  setAiQuestion: (question: string) => void;
  aiResponse: string;
  isLoadingAi: boolean;
  handleAskAi: () => void;
  aiGeneratedCode: string | null;
  handleLoadCode: () => void;
}

export function AskTutorForm({
  aiQuestion,
  setAiQuestion,
  aiResponse,
  isLoadingAi,
  handleAskAi,
  aiGeneratedCode,
  handleLoadCode,
}: AskTutorFormProps) {
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleAskAi();
    }
  };

  return (
    <Card className="flex-1 flex flex-col h-full">
      <CardHeader className="flex flex-row items-center gap-2">
        <Bot className="w-6 h-6 text-primary" />
        <CardTitle>AI Tutor</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col flex-1 gap-4" style={{minHeight: 0}}>
        <div className="flex-1 flex flex-col gap-2 relative">
          <p className="text-sm text-muted-foreground">Ask the AI a question about your code or a general concept.</p>
          <Textarea
            placeholder="e.g., Explain what a pointer is in C++"
            value={aiQuestion}
            onChange={(e) => setAiQuestion(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 resize-none"
            disabled={isLoadingAi}
          />
           <Button 
            size="icon" 
            className="absolute bottom-2 right-2 h-8 w-8 bg-black text-white hover:bg-black/80" 
            onClick={handleAskAi} 
            disabled={isLoadingAi || !aiQuestion.trim()}
          >
            {isLoadingAi ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </div>
        
        <div className="flex-1 flex flex-col rounded-lg" style={{minHeight: 0}}>
          <div className="p-2 border-b flex justify-between items-center">
            <h3 className="text-sm font-semibold">Response</h3>
            {aiGeneratedCode && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="secondary" size="sm" onClick={handleLoadCode} className="h-7 px-2 bg-black text-white hover:bg-black/80">
                      <CodeXml className="mr-2 h-4 w-4"/> Load Code
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Load generated code into the editor</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
          <ScrollArea className="flex-1">
            <div className="p-4 text-sm prose prose-sm dark:prose-invert max-w-none">
              {isLoadingAi && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Thinking...</span>
                </div>
              )}
              {aiResponse ? (
                <pre className="whitespace-pre-wrap font-sans">{aiResponse}</pre>
              ) : !isLoadingAi && (
                <p className="text-muted-foreground">The AI's response will appear here.</p>
              )}
            </div>
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}
