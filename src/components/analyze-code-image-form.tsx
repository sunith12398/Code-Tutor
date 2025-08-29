"use client";

import { useState, useRef } from "react";
import { analyzeCodeImage } from "@/ai/flows/analyze-code-image";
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
import { Loader2, Sparkles, Upload } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

const languages = [
  "C",
  "C++",
  "Python",
  "Ruby",
  "Rust",
  "JavaScript",
  "TypeScript",
  "Java",
  "Go",
  "HTML",
  "CSS",
  "Other"
];

export function AnalyzeCodeImageForm() {
  const [question, setQuestion] = useState("");
  const [language, setLanguage] = useState("C");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!question.trim() || !imageFile) return;

    setIsLoading(true);
    setAnalysis("");

    try {
      const reader = new FileReader();
      reader.readAsDataURL(imageFile);
      reader.onload = async () => {
        const imageDataUri = reader.result as string;
        try {
          const result = await analyzeCodeImage({ question, language, imageDataUri });
          setAnalysis(result.analysis);
        } catch (error) {
          console.error("Error analyzing code image:", error);
          toast({
            variant: "destructive",
            title: "Oh no! Something went wrong.",
            description: "There was a problem with your request. Please try again.",
          });
        } finally {
          setIsLoading(false);
        }
      };
      reader.onerror = (error) => {
        console.error("Error reading file:", error);
        toast({
          variant: "destructive",
          title: "File Read Error",
          description: "Could not read the selected image file.",
        });
        setIsLoading(false);
      };
    } catch (error) {
      console.error("Error setting up file reader:", error);
      setIsLoading(false);
    }
  };
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setQuestion("");
      setLanguage("C");
      setImageFile(null);
      setImagePreview(null);
      setAnalysis("");
      setIsLoading(false);
      if(fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
    setIsOpen(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="w-full">
          Analyze Code Image
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Analyze Code from Image
          </DialogTitle>
          <DialogDescription>
            Upload an image of code, select the language, and ask a question.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid w-full gap-2">
            {!imagePreview && (
              <div className="flex items-center justify-center w-full">
                <Label
                  htmlFor="picture"
                  className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80"
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                    <p className="mb-2 text-sm text-muted-foreground">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">PNG, JPG, or GIF (MAX. 800x400px)</p>
                  </div>
                  <Input
                    id="picture"
                    type="file"
                    className="hidden"
                    onChange={handleImageChange}
                    accept="image/png, image/jpeg, image/gif"
                    ref={fileInputRef}
                  />
                </Label>
              </div>
            )}
            {imagePreview && (
              <div className="relative w-full h-48">
                <Image src={imagePreview} alt="Code preview" layout="fill" objectFit="contain" className="rounded-md" />
                 <Button variant="destructive" size="sm" className="absolute top-2 right-2" onClick={() => { setImageFile(null); setImagePreview(null); if(fileInputRef.current) { fileInputRef.current.value = ""; } }}>
                  Remove
                </Button>
              </div>
            )}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isLoading}
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
            <Textarea
              placeholder="e.g., Explain what this code does."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows={3}
              disabled={isLoading}
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isLoading || !question.trim() || !imageFile}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Get Analysis"
              )}
            </Button>
          </DialogFooter>
        </form>
        { (isLoading || analysis) && (
            <div className="mt-4 pt-4 border-t">
                 <h3 className="font-semibold mb-2">Tutor's Response:</h3>
                 {isLoading && !analysis && (
                    <div className="space-y-2">
                        <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
                        <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                        <div className="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
                    </div>
                 )}
                {analysis && (
                    <ScrollArea className="h-48">
                        <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap p-1">
                            {analysis}
                        </div>
                    </ScrollArea>
                )}
            </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
