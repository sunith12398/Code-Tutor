"use client";

import { useState } from "react";
import { askTheTutor } from "@/ai/flows/ask-the-tutor";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";

export function AskTutorForm() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    setAnswer("");

    try {
      const result = await askTheTutor({ question });
      setAnswer(result.answer);
    } catch (error) {
      console.error("Error asking the tutor:", error);
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "There was a problem with your request. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setQuestion("");
      setAnswer("");
      setIsLoading(false);
    }
    setIsOpen(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="w-full">
          Ask the Tutor
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Ask the AI Tutor
          </DialogTitle>
          <DialogDescription>
            Have a question about C programming? Ask away! Our AI tutor will provide a detailed explanation.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid w-full gap-2">
            <Textarea
              placeholder="e.g., What is the difference between `malloc` and `calloc`?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows={4}
              disabled={isLoading}
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isLoading || !question.trim()}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Thinking...
                </>
              ) : (
                "Get Answer"
              )}
            </Button>
          </DialogFooter>
        </form>
        { (isLoading || answer) && (
            <div className="mt-4 pt-4 border-t">
                 <h3 className="font-semibold mb-2">Tutor's Response:</h3>
                 {isLoading && !answer && (
                    <div className="space-y-2">
                        <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
                        <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                        <div className="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
                    </div>
                 )}
                {answer && (
                    <ScrollArea className="h-48">
                        <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap p-1">
                            {answer}
                        </div>
                    </ScrollArea>
                )}
            </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
