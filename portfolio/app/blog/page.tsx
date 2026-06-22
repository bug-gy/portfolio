import type { Metadata } from 'next';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import { PLACEHOLDER } from '@/lib/constants';
import { Badge } from '@/components/ui/Badge';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts, tutorials, and project deep-dives.',
};

export default function BlogPage() {
  const posts = PLACEHOLDER.blogPosts.filter((p) => p.published);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-accent-gold"
        >
          <FaArrowLeft className="h-3 w-3" />
          Back to Portfolio
        </Link>

        <h1 className="font-heading text-4xl font-bold text-white md:text-5xl">
          Blog
        </h1>
        <p className="mt-4 text-lg text-white/50">
          Thoughts, tutorials, and project deep-dives.
        </p>

        <div className="mt-12 space-y-8">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <article className="card-hover group">
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="h-32 w-full shrink-0 overflow-hidden rounded-xl sm:w-48">
                    <div className="h-full w-full bg-gradient-to-br from-accent-purple/10 via-accent-gold/10 to-accent-teal/5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-2 mb-2">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="purple">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <h2 className="text-xl font-semibold text-white transition-colors group-hover:text-accent-gold">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-white/50 line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
