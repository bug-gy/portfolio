import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaArrowLeft } from 'react-icons/fa';
import { PLACEHOLDER } from '@/lib/constants';
import { Badge } from '@/components/ui/Badge';

interface BlogPostPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return PLACEHOLDER.blogPosts
    .filter((p) => p.published)
    .map((post) => ({
      slug: post.slug,
    }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = PLACEHOLDER.blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      tags: [...post.tags],
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = PLACEHOLDER.blogPosts.find((p) => p.slug === params.slug);

  if (!post || !post.published) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <article className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-accent-gold"
        >
          <FaArrowLeft className="h-3 w-3" />
          Back to Blog
        </Link>

        <div className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="purple">
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="font-heading text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 text-xl text-white/50">{post.excerpt}</p>
        </div>

        <div className="prose prose-invert max-w-none">
          {(() => {
            const lines = post.content.split('\n');
            const elements: React.ReactNode[] = [];
            let skipUntil = -1;

            lines.forEach((line, i) => {
              if (i < skipUntil) return;

              if (line.startsWith('```')) {
                const lang = line.replace('```', '').trim();
                const codeLines: string[] = [];
                let j = i + 1;
                while (j < lines.length && !lines[j].startsWith('```')) {
                  codeLines.push(lines[j]);
                  j++;
                }
                skipUntil = j + 1;
                elements.push(
                  <pre key={i} className="my-4 overflow-x-auto rounded-xl bg-primary p-4 text-sm text-white/80">
                    <code>{codeLines.join('\n')}</code>
                  </pre>,
                );
                return;
              }

              if (line.startsWith('## ')) {
                elements.push(
                  <h2 key={i} className="mt-12 mb-4 font-heading text-2xl font-bold text-white">
                    {line.replace('## ', '')}
                  </h2>,
                );
                return;
              }

              if (line.startsWith('### ')) {
                elements.push(
                  <h3 key={i} className="mt-8 mb-3 font-heading text-xl font-semibold text-white">
                    {line.replace('### ', '')}
                  </h3>,
                );
                return;
              }

              if (line.startsWith('- **')) {
                const match = line.match(/- \*\*(.+?)\*\*(.*)/);
                if (match) {
                  elements.push(
                    <li key={i} className="ml-6 list-disc text-white/70">
                      <strong className="text-white">{match[1]}</strong>
                      {match[2]}
                    </li>,
                  );
                  return;
                }
              }

              if (line.startsWith('- ')) {
                elements.push(
                  <li key={i} className="ml-6 list-disc text-white/70">
                    {line.replace('- ', '')}
                  </li>,
                );
                return;
              }

              if (line.match(/^\d+\./)) {
                elements.push(
                  <li key={i} className="ml-6 list-decimal text-white/70">
                    {line.replace(/^\d+\.\s*/, '')}
                  </li>,
                );
                return;
              }

              if (line.startsWith('> ')) {
                elements.push(
                  <blockquote key={i} className="my-4 border-l-2 border-accent-gold/30 pl-4 italic text-white/60">
                    {line.replace('> ', '')}
                  </blockquote>,
                );
                return;
              }

              if (line.trim() === '') {
                elements.push(<div key={i} className="h-4" />);
                return;
              }

              elements.push(
                <p key={i} className="my-4 leading-relaxed text-white/70">
                  {line}
                </p>,
              );
            });

            return elements;
          })()}
        </div>
      </article>
    </div>
  );
}
