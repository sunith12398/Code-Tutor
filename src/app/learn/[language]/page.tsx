import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { generateCurriculum } from '@/ai/flows/generate-curriculum';

const languageData = {
  c: { name: 'C' },
  python: { name: 'Python' },
  cpp: { name: 'C++' },
  ruby: { name: 'Ruby' },
  rust: { name: 'Rust' },
};

type LanguageKey = keyof typeof languageData;

type Topic = {
  title: string;
  description: string;
  slug: string;
};

type CurriculumLevel = {
  level: string;
  topics: Topic[];
};

export default async function LanguagePage({
  params,
}: {
  params: { language: string };
}) {
  const languageSlug = params.language;

  if (!languageData[languageSlug as LanguageKey]) {
    notFound();
  }

  const lang = languageData[languageSlug as LanguageKey];
  let curriculumData: CurriculumLevel[] = [];

  try {
    const response = await generateCurriculum({ language: lang.name });
    curriculumData = response.curriculum;
  } catch (error) {
    console.error('Failed to generate curriculum:', error);
    // Render a fallback or error message
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-destructive mb-2">
              Failed to Load Content
            </h1>
            <p className="text-muted-foreground text-lg">
              There was an error generating the curriculum for {lang.name}.
              Please try again later.
            </p>
          </div>
        </main>
      </div>
    );
  }
  
  const levels = curriculumData.map(level => level.level);
  const defaultTab = levels.length > 0 ? levels[0].toLowerCase() : "";

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              Learn {lang.name} Programming
            </h1>
            <p className="text-muted-foreground text-lg">
              Select a topic to begin your AI-generated learning journey
            </p>
          </div>

          {curriculumData.length > 0 ? (
            <Tabs defaultValue={defaultTab} className="w-full">
              <TabsList className={`grid w-full grid-cols-${levels.length}`}>
                {levels.map((level) => (
                  <TabsTrigger key={level} value={level.toLowerCase()}>
                    {level}
                  </TabsTrigger>
                ))}
              </TabsList>
              {curriculumData.map((levelData) => (
                <TabsContent key={levelData.level} value={levelData.level.toLowerCase()} className="mt-8">
                  <TopicGrid
                    title={`${levelData.level} Topics`}
                    language={languageSlug}
                    topics={levelData.topics}
                  />
                </TabsContent>
              ))}
            </Tabs>
          ) : (
             <div className="text-center py-10">
                <p className="text-muted-foreground">No curriculum could be generated at this time.</p>
             </div>
          )}
        </div>
      </main>
    </div>
  );
}

function TopicGrid({
  title,
  language,
  topics,
}: {
  title: string;
  language: string;
  topics: Topic[];
}) {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-foreground mb-6">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {topics.map((topic) => (
          <Link
            href={`/learn/${language}/${topic.slug}`}
            key={topic.slug}
          >
            <Card className="h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer bg-card">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-card-foreground">
                  {topic.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{topic.description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
