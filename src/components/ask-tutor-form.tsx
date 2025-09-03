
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
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
            <Bot className="w-6 h-6 text-primary" />
            <CardTitle>AI Tutor</CardTitle>
        </div>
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
      </CardHeader>
      <CardContent className="flex flex-col flex-1 gap-4" style={{minHeight: 0}}>
        <div className="flex-1 flex flex-col rounded-lg border" style={{minHeight: 0}}>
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
                <p className="text-muted-foreground">Ask the AI a question about your code or a general concept. The response will appear here.</p>
              )}
            </div>
          </ScrollArea>
           <div className="flex-shrink-0 p-2 border-t relative">
              <Textarea
                placeholder="e.g., Explain what a pointer is in C++"
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                onKeyDown={handleKeyDown}
                className="pr-12 resize-none"
                disabled={isLoadingAi}
              />
              <Button 
                size="icon" 
                className="absolute bottom-4 right-4 h-8 w-8 bg-black text-white hover:bg-black/80" 
                onClick={handleAskAi} 
                disabled={isLoadingAi || !aiQuestion.trim()}
              >
                {isLoadingAi ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
           </div>
        </div>
      </CardContent>
    </Card>
  );
}
