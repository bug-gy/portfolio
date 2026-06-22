import { PLACEHOLDER } from './constants';

interface FetchOptions {
  cache?: RequestInit['cache'];
  revalidate?: number;
}

async function fetchApi<T>(url: string, options?: FetchOptions): Promise<T | null> {
  try {
    const res = await fetch(url, {
      cache: options?.cache || 'no-store',
      next: options?.revalidate ? { revalidate: options.revalidate } : undefined,
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.success ? json.data : null;
  } catch {
    return null;
  }
}

export interface PortfolioData {
  about: typeof PLACEHOLDER;
  projects: typeof PLACEHOLDER.projects;
  experience: typeof PLACEHOLDER.experience;
  blogPosts: typeof PLACEHOLDER.blogPosts;
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const [about, projects, experience, blogPosts] = await Promise.all([
    fetchApi<typeof PLACEHOLDER>('/api/about'),
    fetchApi<typeof PLACEHOLDER.projects>('/api/projects'),
    fetchApi<typeof PLACEHOLDER.experience>('/api/experience'),
    fetchApi<{ data: typeof PLACEHOLDER.blogPosts }>('/api/blog?published=true'),
  ]);

  return {
    about: about || PLACEHOLDER,
    projects: projects || PLACEHOLDER.projects,
    experience: experience || PLACEHOLDER.experience,
    blogPosts: (blogPosts as any)?.data || PLACEHOLDER.blogPosts.filter((p) => p.published),
  };
}

export function getProfileImage(initials: string): string {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=D4AF37&color=0A0E27&size=200&bold=true`;
}
