'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaHome, FaProjectDiagram, FaBriefcase, FaUser, FaBlog, FaEnvelope, FaSignOutAlt } from 'react-icons/fa';
import { signOut } from 'next-auth/react';
import { Toaster } from 'react-hot-toast';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

const adminNavItems = [
  { label: 'Dashboard', href: '/admin', icon: FaHome },
  { label: 'Projects', href: '/admin/projects', icon: FaProjectDiagram },
  { label: 'Experience', href: '/admin/experience', icon: FaBriefcase },
  { label: 'About', href: '/admin/about', icon: FaUser },
  { label: 'Blog', href: '/admin/blog', icon: FaBlog },
  { label: 'Messages', href: '/admin/messages', icon: FaEnvelope },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Login page has its own layout
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-primary">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-30 flex h-full w-64 flex-col border-r border-white/5 bg-background">
        <div className="flex h-16 items-center gap-3 border-b border-white/5 px-6">
          <Link href="/admin" className="font-heading text-xl font-bold tracking-wider text-white">
            <span className="text-accent-gold">A</span>C
          </Link>
          <span className="rounded bg-accent-gold/10 px-2 py-0.5 text-xs text-accent-gold">
            Admin
          </span>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {adminNavItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all ${
                  isActive
                    ? 'bg-accent-gold/10 text-accent-gold'
                    : 'text-white/50 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/5 p-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="text-xs text-white/30 transition-colors hover:text-accent-teal"
              target="_blank"
            >
              View Site
            </Link>
            <button
              onClick={() => signOut({ callbackUrl: '/admin/login' })}
              className="flex items-center gap-2 text-sm text-white/40 transition-colors hover:text-red-400"
            >
              <FaSignOutAlt className="h-3 w-3" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-64 flex-1">
        <div className="mx-auto max-w-6xl px-8 py-8">
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#1a1f3a',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.05)',
              },
            }}
          />
          <ErrorBoundary>
            {children}
          </ErrorBoundary>
        </div>
      </main>
    </div>
  );
}
