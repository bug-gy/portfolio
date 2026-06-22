'use client';

import { useState, useEffect } from 'react';
import { FaProjectDiagram, FaBriefcase, FaEnvelope, FaBlog, FaEye } from 'react-icons/fa';

interface Stats {
  projects: number;
  experience: number;
  messages: number;
  unreadMessages: number;
  blogPosts: number;
  publishedPosts: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((res) => res.json())
      .then((json) => {
        if (json.success) setStats(json.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    { label: 'Projects', value: stats?.projects ?? 0, icon: FaProjectDiagram, color: 'text-accent-teal' },
    { label: 'Experience', value: stats?.experience ?? 0, icon: FaBriefcase, color: 'text-accent-gold' },
    { label: 'Blog Posts', value: stats?.blogPosts ?? 0, icon: FaBlog, color: 'text-accent-purpleLight' },
    { label: 'Unread Messages', value: stats?.unreadMessages ?? 0, icon: FaEnvelope, color: 'text-red-400', highlight: true },
    { label: 'Published Posts', value: stats?.publishedPosts ?? 0, icon: FaEye, color: 'text-accent-teal' },
    { label: 'Total Messages', value: stats?.messages ?? 0, icon: FaEnvelope, color: 'text-white/60' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Dashboard</h1>
      <p className="mt-1 text-sm text-white/50">
        Welcome to your portfolio admin panel.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="card">
            <div className="flex items-center justify-between">
              <card.icon className={`h-8 w-8 ${card.color}`} />
              {loading ? (
                <div className="h-8 w-16 animate-pulse rounded bg-white/5" />
              ) : (
                <span className={`text-2xl font-bold ${card.color}`}>
                  {card.value}
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-white/50">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <a href="/admin/projects" className="card-hover flex items-center gap-4">
            <FaProjectDiagram className="h-5 w-5 text-accent-teal" />
            <span className="text-sm text-white/70">Manage Projects</span>
          </a>
          <a href="/admin/experience" className="card-hover flex items-center gap-4">
            <FaBriefcase className="h-5 w-5 text-accent-gold" />
            <span className="text-sm text-white/70">Manage Experience</span>
          </a>
          <a href="/admin/blog" className="card-hover flex items-center gap-4">
            <FaBlog className="h-5 w-5 text-accent-purpleLight" />
            <span className="text-sm text-white/70">Write Blog Post</span>
          </a>
        </div>
      </div>
    </div>
  );
}
