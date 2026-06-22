'use client';

import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaEye, FaEyeSlash } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  published: boolean;
  publishedAt: string | null;
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/blog');
      const json = await res.json();
      if (json.success) setPosts(json.data);
    } catch {
      toast.error('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleDelete = async (slug: string) => {
    if (!confirm('Delete this post?')) return;
    try {
      const res = await fetch(`/api/blog/${slug}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        toast.success('Post deleted');
        fetchPosts();
      } else toast.error(json.error || 'Failed to delete');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleSave = async (data: any) => {
    try {
      const url = editingPost ? `/api/blog/${editingPost.slug}` : '/api/blog';
      const method = editingPost ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        toast.success(editingPost ? 'Post updated' : 'Post created');
        setIsModalOpen(false);
        setEditingPost(null);
        fetchPosts();
      } else toast.error(json.error || 'Failed to save');
    } catch {
      toast.error('Failed to save');
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-gold border-t-transparent" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Blog</h1>
          <p className="mt-1 text-sm text-white/50">Manage your blog posts.</p>
        </div>
        <button
          onClick={() => { setEditingPost(null); setIsModalOpen(true); }}
          className="flex items-center gap-2 rounded-xl bg-accent-gold px-4 py-2 text-sm font-semibold text-primary"
        >
          <FaPlus className="h-4 w-4" /> New Post
        </button>
      </div>

      {posts.length === 0 ? (
        <div className="card py-12 text-center">
          <p className="text-white/50">No blog posts yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <Card key={post._id} className="group flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-white">{post.title}</h3>
                  {post.published ? (
                    <Badge variant="teal"><FaEye className="mr-1 h-3 w-3" />Published</Badge>
                  ) : (
                    <Badge variant="default"><FaEyeSlash className="mr-1 h-3 w-3" />Draft</Badge>
                  )}
                </div>
                <p className="text-xs text-white/40">/blog/{post.slug}</p>
              </div>
              <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                <button
                  onClick={() => { setEditingPost(post); setIsModalOpen(true); }}
                  className="rounded-lg bg-white/10 p-2 text-white/70 hover:bg-accent-gold/20 hover:text-accent-gold"
                >
                  <FaEdit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(post.slug)}
                  className="rounded-lg bg-white/10 p-2 text-white/70 hover:bg-red-500/20 hover:text-red-400"
                >
                  <FaTrash className="h-4 w-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <BlogFormModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingPost(null); }}
        onSave={handleSave}
        post={editingPost}
      />
    </div>
  );
}

function BlogFormModal({
  isOpen, onClose, onSave, post,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  post: BlogPost | null;
}) {
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    tags: '',
    published: false,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (post) {
      setFormData({
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        tags: post.tags.join(', '),
        published: post.published,
      });
    } else {
      setFormData({ title: '', slug: '', excerpt: '', content: '', tags: '', published: false });
    }
  }, [post]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        ...formData,
        tags: formData.tags.split(',').map((t: string) => t.trim()).filter(Boolean),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={post ? 'Edit Post' : 'New Post'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input placeholder="Title" className="input-field" value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
        <input placeholder="Slug" className="input-field" value={formData.slug}
          onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
          required />
        <textarea placeholder="Excerpt" className="input-field min-h-[60px]" value={formData.excerpt}
          onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })} required />
        <input placeholder="Tags (comma separated)" className="input-field" value={formData.tags}
          onChange={(e) => setFormData({ ...formData, tags: e.target.value })} />
        <textarea placeholder="Content (Markdown)" className="input-field min-h-[200px] font-mono text-sm" value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })} required />
        <label className="flex items-center gap-2 text-sm text-white/70">
          <input type="checkbox" checked={formData.published}
            onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
            className="rounded border-white/10 bg-white/5" />
          Publish immediately
        </label>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose}
            className="flex-1 rounded-xl border border-white/10 px-4 py-2 text-sm text-white/70 hover:bg-white/5">
            Cancel
          </button>
          <button type="submit" disabled={saving}
            className="flex-1 rounded-xl bg-accent-gold px-4 py-2 text-sm font-semibold text-primary disabled:opacity-50">
            {saving ? 'Saving...' : post ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
