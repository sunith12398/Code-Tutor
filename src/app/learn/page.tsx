import { Header } from "@/components/layout/header";

export default function LearnPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Learn & Practice</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            This is where the learning and practice content will go.
          </p>
        </div>
      </main>
    </div>
  );
}
