'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { BlogPreview } from '@/components/sections/BlogPreview';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/layout/Footer';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { getPortfolioData, type PortfolioData } from '@/lib/portfolio-data';
import { PLACEHOLDER } from '@/lib/constants';
import { Skeleton } from '@/components/ui/Skeleton';

function HomeSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div className="space-y-6 text-center">
          <Skeleton className="mx-auto h-6 w-32 rounded-full" />
          <Skeleton className="mx-auto h-20 w-3/4" />
          <Skeleton className="mx-auto h-8 w-1/2" />
          <Skeleton className="mx-auto h-4 w-2/3" />
          <div className="flex justify-center gap-4 pt-4">
            <Skeleton className="h-14 w-40 rounded-xl" />
            <Skeleton className="h-14 w-40 rounded-xl" />
          </div>
        </div>

        <div className="mt-32 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card space-y-4">
              <Skeleton className="h-10 w-10 rounded-xl" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
              <div className="flex flex-wrap gap-1">
                {Array.from({ length: 3 }).map((_, j) => (
                  <Skeleton key={j} className="h-5 w-16 rounded-full" />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 space-y-6">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="card flex gap-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="flex-1 space-y-3">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPortfolioData()
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <HomeSkeleton />;
  }

  const about = data?.about || PLACEHOLDER;
  const projects = data?.projects || PLACEHOLDER.projects;
  const experience = data?.experience || PLACEHOLDER.experience;
  const blogPosts = data?.blogPosts || PLACEHOLDER.blogPosts.filter((p) => p.published);

  return (
    <ErrorBoundary>
      <Header />
      <main>
        <ErrorBoundary>
          <Hero about={about} />
        </ErrorBoundary>
        <ErrorBoundary>
          <About about={about} />
        </ErrorBoundary>
        <ErrorBoundary>
          <Projects projects={projects} />
        </ErrorBoundary>
        <ErrorBoundary>
          <Experience experience={experience} />
        </ErrorBoundary>
        <ErrorBoundary>
          <BlogPreview posts={blogPosts} />
        </ErrorBoundary>
        <ErrorBoundary>
          <Contact about={about} />
        </ErrorBoundary>
      </main>
      <Footer about={about} />
    </ErrorBoundary>
  );
}
