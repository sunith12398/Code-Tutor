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

const languageData = {
  c: { name: 'C' },
  python: { name: 'Python' },
  cpp: { name: 'C++' },
  ruby: { name: 'Ruby' },
  rust: { name: 'Rust' },
};

const topicsData = {
  beginner: [
    {
      title: 'Hello, World!',
      description: 'The classic first program.',
      slug: 'hello-world',
    },
    {
      title: 'Variables & Data Types',
      description: 'Storing and using data.',
      slug: 'variables-data-types',
    },
    {
      title: 'Operators',
      description: 'Performing calculations.',
      slug: 'operators',
    },
    {
      title: 'Conditional Statements',
      description: 'Making decisions in code.',
      slug: 'conditional-statements',
    },
  ],
  intermediate: [
    {
      title: 'Loops',
      description: 'Repeating actions.',
      slug: 'loops',
    },
    {
      title: 'Functions',
      description: 'Organizing code into blocks.',
      slug: 'functions',
    },
    {
      title: 'Arrays & Lists',
      description: 'Working with collections.',
      slug: 'arrays-lists',
    },
    {
      title: 'Strings',
      description: 'Manipulating text.',
      slug: 'strings',
    },
  ],
  advanced: [
    {
      title: 'Pointers & Memory',
      description: 'Understanding memory.',
      slug: 'pointers-memory',
    },
    {
      title: 'Object-Oriented Programming',
      description: 'Modeling real-world objects.',
      slug: 'object-oriented-programming',
    },
    {
      title: 'File I/O',
      description: 'Reading from and writing to files.',
      slug: 'file-io',
    },
    {
      title: 'Data Structures',
      description: 'Advanced data organization.',
      slug: 'data-structures',
    },
  ],
  expert: [
    {
      title: 'Algorithms',
      description: 'Solving complex problems.',
      slug: 'algorithms',
    },
    {
      title: 'Concurrency',
      description: 'Running tasks in parallel.',
      slug: 'concurrency',
    },
    {
      title: 'Networking',
      description: 'Communicating over networks.',
      slug: 'networking',
    },
    {
      title: 'Advanced Language Features',
      description: 'Mastering the language.',
      slug: 'advanced-language-features',
    },
  ],
};

type LanguageKey = keyof typeof languageData;
type Topic = { title: string; description: string; slug: string };

export default function LanguagePage({
  params,
}: {
  params: { language: string };
}) {
  const languageSlug = params.language;

  if (!languageData[languageSlug as LanguageKey]) {
    notFound();
  }

  const lang = languageData[languageSlug as LanguageKey];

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
              Select a topic to begin your learning journey
            </p>
          </div>

          <Tabs defaultValue="beginner" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="beginner">Beginner</TabsTrigger>
              <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
              <TabsTrigger value="expert">Expert</TabsTrigger>
            </TabsList>
            <TabsContent value="beginner" className="mt-8">
              <TopicGrid
                title="Beginner Topics"
                language={languageSlug}
                topics={topicsData.beginner}
              />
            </TabsContent>
            <TabsContent value="intermediate" className="mt-8">
              <TopicGrid
                title="Intermediate Topics"
                language={languageSlug}
                topics={topicsData.intermediate}
              />
            </TabsContent>
            <TabsContent value="advanced" className="mt-8">
               <TopicGrid
                title="Advanced Topics"
                language={languageSlug}
                topics={topicsData.advanced}
              />
            </TabsContent>
            <TabsContent value="expert" className="mt-8">
               <TopicGrid
                title="Expert Topics"
                language={languageSlug}
                topics={topicsData.expert}
              />
            </TabsContent>
          </Tabs>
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
