'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCalendar } from 'react-icons/fa';
import { PLACEHOLDER } from '@/lib/constants';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection';
import { Badge } from '@/components/ui/Badge';

interface BlogPostItem {
  title: string;
  slug: string;
  excerpt: string;
  tags: string[];
  published: boolean;
  content?: string;
  coverImage?: string;
}

interface BlogPreviewProps {
  posts?: BlogPostItem[];
}

export function BlogPreview({ posts: postsProp }: BlogPreviewProps) {
  const allPosts = postsProp || PLACEHOLDER.blogPosts;
  const posts = allPosts.filter((p) => p.published);

  if (posts.length === 0) return null;

  return (
    <section id="blog" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-accent-gold/5 blur-[100px]" />
      </div>

      <div className="section-container relative z-10">
        <AnimatedSection>
          <span className="badge-purple mb-4 inline-block">Blog</span>
          <h2 className="section-title">Latest Posts</h2>
          <p className="section-subtitle">
            Thoughts, tutorials, and project deep-dives.
          </p>
        </AnimatedSection>

        <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <StaggerItem key={post.slug}>
              <Link href={`/blog/${post.slug}`}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="card-hover group"
                >
                  <div className="relative mb-4 overflow-hidden rounded-xl">
                    <div className="aspect-[2/1] w-full bg-gradient-to-br from-accent-purple/10 via-accent-gold/10 to-accent-teal/5" />
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="purple">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <h3 className="mb-2 text-lg font-semibold text-white transition-colors group-hover:text-accent-gold">
                    {post.title}
                  </h3>

                  <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-white/50">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-xs text-white/30">
                      <FaCalendar className="h-3 w-3" />
                    </span>
                    <span className="flex items-center gap-1 text-sm font-medium text-accent-gold opacity-0 transition-opacity group-hover:opacity-100">
                      Read More <FaArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </motion.div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimatedSection delay={0.3} className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3 text-sm font-medium text-white/70 transition-all duration-300 hover:border-accent-purple/30 hover:text-accent-purpleLight"
          >
            View All Posts <FaArrowRight className="h-3 w-3" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
