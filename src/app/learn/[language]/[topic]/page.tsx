
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Code } from 'lucide-react';
import { languageData, topicsData, learningContent } from '@/lib/learning-content';

type LanguageKey = keyof typeof languageData;
type TopicKey = keyof typeof learningContent[LanguageKey];

function getTopicNeighbors(language: LanguageKey, currentTopic: TopicKey) {
  const allTopics = [
    ...topicsData.beginner,
    ...topicsData.intermediate,
    ...topicsData.advanced,
    ...topicsData.expert
  ];
  
  const currentIndex = allTopics.findIndex(t => t.slug === currentTopic);
  
  if (currentIndex === -1) {
    return { prev: null, next: null };
  }

  const prevTopic = currentIndex > 0 ? allTopics[currentIndex - 1] : null;
  const nextTopic = currentIndex < allTopics.length - 1 ? allTopics[currentIndex + 1] : null;

  return {
    prev: prevTopic ? { ...prevTopic, href: `/learn/${language}/${prevTopic.slug}` } : null,
    next: nextTopic ? { ...nextTopic, href: `/learn/${language}/${nextTopic.slug}` } : null
  };
}


export default function TopicPage({ params }: { params: { language: string, topic: string } }) {
  const { language: langSlug, topic: topicSlug } = params;

  if (!languageData[langSlug as LanguageKey] || !learningContent[langSlug as LanguageKey]?.[topicSlug as TopicKey]) {
    notFound();
  }

  const language = languageData[langSlug as LanguageKey];
  const content = learningContent[langSlug as LanguageKey][topicSlug as TopicKey];
  const { prev, next } = getTopicNeighbors(langSlug as LanguageKey, topicSlug as TopicKey);
  
  const encodedCode = encodeURIComponent(content.example);
  const tryInEditorLink = `/coding?lang=${langSlug}&code=${encodedCode}`;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <Link href={`/learn/${langSlug}`} className="text-sm text-primary hover:underline flex items-center gap-2 mb-4">
               <ArrowLeft className="w-4 h-4" />
               Back to {language.name} Topics
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              {content.title}
            </h1>
            <p className="text-muted-foreground text-lg">
              A beginner-friendly guide for {language.name}.
            </p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Explanation</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm md:prose-base dark:prose-invert max-w-none text-foreground/90">
                {content.explanation.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Example</CardTitle>
              <Link href={tryInEditorLink}>
                <Button variant="secondary">
                    <Code className="mr-2 h-4 w-4" />
                    Try in Editor
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="bg-[#1e1e1e] rounded-lg p-4 font-mono text-sm text-white overflow-x-auto">
                <pre><code>{content.example}</code></pre>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between items-center">
            {prev ? (
              <Link href={prev.href}>
                 <Button variant="outline">
                   <ArrowLeft className="mr-2 h-4 w-4" /> Previous: {prev.title}
                 </Button>
              </Link>
            ) : <div />}
            {next ? (
              <Link href={next.href}>
                 <Button variant="outline">
                   Next: {next.title} <ArrowRight className="ml-2 h-4 w-4" />
                 </Button>
              </Link>
            ) : <div />}
          </div>

        </div>
      </main>
    </div>
  );
}
