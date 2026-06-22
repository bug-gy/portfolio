'use client';

import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaStar } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';

interface Project {
  _id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  link?: string;
  github?: string;
  featured: boolean;
  category: string;
  order: number;
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      const json = await res.json();
      if (json.success) setProjects(json.data);
    } catch (err) {
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        toast.success('Project deleted');
        fetchProjects();
      } else {
        toast.error(json.error || 'Failed to delete');
      }
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleSave = async (data: any) => {
    try {
      const url = editingProject
        ? `/api/projects/${editingProject._id}`
        : '/api/projects';
      const method = editingProject ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        toast.success(editingProject ? 'Project updated' : 'Project created');
        setIsModalOpen(false);
        setEditingProject(null);
        fetchProjects();
      } else {
        toast.error(json.error || 'Failed to save');
      }
    } catch {
      toast.error('Failed to save');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center py-20"><div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-gold border-t-transparent" /></div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Projects</h1>
          <p className="mt-1 text-sm text-white/50">Manage your portfolio projects.</p>
        </div>
        <button
          onClick={() => {
            setEditingProject(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 rounded-xl bg-accent-gold px-4 py-2 text-sm font-semibold text-primary transition-all hover:shadow-gold"
        >
          <FaPlus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="card py-12 text-center">
          <p className="text-white/50">No projects yet. Add your first project!</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project._id} hover className="group relative">
              <div className="absolute right-3 top-3 z-10 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                <button
                  onClick={() => {
                    setEditingProject(project);
                    setIsModalOpen(true);
                  }}
                  className="rounded-lg bg-white/10 p-2 text-white/70 hover:bg-accent-gold/20 hover:text-accent-gold"
                >
                  <FaEdit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(project._id)}
                  className="rounded-lg bg-white/10 p-2 text-white/70 hover:bg-red-500/20 hover:text-red-400"
                >
                  <FaTrash className="h-4 w-4" />
                </button>
              </div>

              <div className="mb-3 flex items-center justify-between">
                <Badge variant={project.featured ? 'gold' : 'default'}>
                  {project.featured && <FaStar className="mr-1 h-3 w-3" />}
                  {project.featured ? 'Featured' : project.category}
                </Badge>
              </div>

              <h3 className="mb-2 font-semibold text-white">{project.title}</h3>
              <p className="mb-3 line-clamp-2 text-sm text-white/50">{project.description}</p>

              <div className="flex flex-wrap gap-1">
                {project.technologies.slice(0, 3).map((tech) => (
                  <Badge key={tech} variant="purple">{tech}</Badge>
                ))}
                {project.technologies.length > 3 && (
                  <Badge variant="default">+{project.technologies.length - 3}</Badge>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      <ProjectFormModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingProject(null); }}
        onSave={handleSave}
        project={editingProject}
      />
    </div>
  );
}

function ProjectFormModal({
  isOpen,
  onClose,
  onSave,
  project,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  project: Project | null;
}) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '',
    category: '',
    link: '',
    github: '',
    featured: false,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title,
        description: project.description,
        technologies: project.technologies.join(', '),
        category: project.category,
        link: project.link || '',
        github: project.github || '',
        featured: project.featured,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        technologies: '',
        category: 'General',
        link: '',
        github: '',
        featured: false,
      });
    }
  }, [project]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        ...formData,
        technologies: formData.technologies.split(',').map((t: string) => t.trim()).filter(Boolean),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={project ? 'Edit Project' : 'Add Project'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          placeholder="Title"
          className="input-field"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Description"
          className="input-field min-h-[80px]"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
        <input
          placeholder="Technologies (comma separated)"
          className="input-field"
          value={formData.technologies}
          onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
        />
        <input
          placeholder="Category"
          className="input-field"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        />
        <input
          placeholder="Project URL"
          className="input-field"
          value={formData.link}
          onChange={(e) => setFormData({ ...formData, link: e.target.value })}
        />
        <input
          placeholder="GitHub URL"
          className="input-field"
          value={formData.github}
          onChange={(e) => setFormData({ ...formData, github: e.target.value })}
        />
        <label className="flex items-center gap-2 text-sm text-white/70">
          <input
            type="checkbox"
            checked={formData.featured}
            onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
            className="rounded border-white/10 bg-white/5"
          />
          Featured project
        </label>
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-white/10 px-4 py-2 text-sm text-white/70 transition-colors hover:bg-white/5"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-xl bg-accent-gold px-4 py-2 text-sm font-semibold text-primary transition-all hover:shadow-gold disabled:opacity-50"
          >
            {saving ? 'Saving...' : project ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
