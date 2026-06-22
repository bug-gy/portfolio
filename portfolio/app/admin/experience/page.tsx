'use client';

import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaChevronDown } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';

interface ExperienceItem {
  _id: string;
  company: string;
  role: string;
  duration: string;
  description: string[];
  technologies: string[];
  order: number;
}

export default function AdminExperiencePage() {
  const [experiences, setExperiences] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<ExperienceItem | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const fetchExperiences = async () => {
    try {
      const res = await fetch('/api/experience');
      const json = await res.json();
      if (json.success) setExperiences(json.data);
    } catch {
      toast.error('Failed to load experiences');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchExperiences(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this experience?')) return;
    try {
      const res = await fetch(`/api/experience/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        toast.success('Deleted');
        fetchExperiences();
      } else toast.error(json.error || 'Failed to delete');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleSave = async (data: any) => {
    try {
      const url = editingExp ? `/api/experience/${editingExp._id}` : '/api/experience';
      const method = editingExp ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        toast.success(editingExp ? 'Updated' : 'Created');
        setIsModalOpen(false);
        setEditingExp(null);
        fetchExperiences();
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
          <h1 className="text-2xl font-bold text-white">Experience</h1>
          <p className="mt-1 text-sm text-white/50">Manage your work experience.</p>
        </div>
        <button
          onClick={() => { setEditingExp(null); setIsModalOpen(true); }}
          className="flex items-center gap-2 rounded-xl bg-accent-gold px-4 py-2 text-sm font-semibold text-primary"
        >
          <FaPlus className="h-4 w-4" /> Add Experience
        </button>
      </div>

      {experiences.length === 0 ? (
        <div className="card py-12 text-center">
          <p className="text-white/50">No experience entries yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {experiences.map((exp) => (
            <Card key={exp._id} className="group">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-white">{exp.company}</h3>
                    <span className="rounded bg-accent-teal/10 px-2 py-0.5 text-xs text-accent-teal">{exp.role}</span>
                  </div>
                  <p className="text-sm text-white/50">{exp.duration}</p>
                </div>
                <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <button onClick={() => { setEditingExp(exp); setIsModalOpen(true); }}
                    className="rounded-lg bg-white/10 p-2 text-white/70 hover:bg-accent-gold/20 hover:text-accent-gold">
                    <FaEdit className="h-4 w-4" />
                  </button>
                  <button onClick={() => handleDelete(exp._id)}
                    className="rounded-lg bg-white/10 p-2 text-white/70 hover:bg-red-500/20 hover:text-red-400">
                    <FaTrash className="h-4 w-4" />
                  </button>
                  <button onClick={() => setExpandedId(expandedId === exp._id ? null : exp._id)}
                    className="rounded-lg bg-white/10 p-2 text-white/70">
                    <FaChevronDown className={`h-4 w-4 transition-transform ${expandedId === exp._id ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>
              {expandedId === exp._id && (
                <div className="mt-4 border-t border-white/5 pt-4 space-y-3">
                  <div>
                    <p className="mb-2 text-xs font-medium text-white/40 uppercase tracking-wider">Description</p>
                    <ul className="space-y-1">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex gap-2 text-sm text-white/60">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gold/40" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-medium text-white/40 uppercase tracking-wider">Technologies</p>
                    <div className="flex flex-wrap gap-1">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech} variant="teal">{tech}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      <ExperienceFormModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingExp(null); }}
        onSave={handleSave}
        experience={editingExp}
      />
    </div>
  );
}

function ExperienceFormModal({
  isOpen, onClose, onSave, experience,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  experience: ExperienceItem | null;
}) {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    duration: '',
    description: '',
    technologies: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (experience) {
      setFormData({
        company: experience.company,
        role: experience.role,
        duration: experience.duration,
        description: experience.description.join('\n'),
        technologies: experience.technologies.join(', '),
      });
    } else {
      setFormData({ company: '', role: '', duration: '', description: '', technologies: '' });
    }
  }, [experience]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        ...formData,
        description: formData.description.split('\n').filter(Boolean),
        technologies: formData.technologies.split(',').map((t) => t.trim()).filter(Boolean),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={experience ? 'Edit Experience' : 'Add Experience'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input placeholder="Company" className="input-field" value={formData.company}
          onChange={(e) => setFormData({ ...formData, company: e.target.value })} required />
        <input placeholder="Role" className="input-field" value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })} required />
        <input placeholder="Duration (e.g. Jun 2025 - Present)" className="input-field" value={formData.duration}
          onChange={(e) => setFormData({ ...formData, duration: e.target.value })} required />
        <textarea placeholder="Description (one per line)" className="input-field min-h-[100px]" value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
        <input placeholder="Technologies (comma separated)" className="input-field" value={formData.technologies}
          onChange={(e) => setFormData({ ...formData, technologies: e.target.value })} />
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose}
            className="flex-1 rounded-xl border border-white/10 px-4 py-2 text-sm text-white/70 hover:bg-white/5">
            Cancel
          </button>
          <button type="submit" disabled={saving}
            className="flex-1 rounded-xl bg-accent-gold px-4 py-2 text-sm font-semibold text-primary disabled:opacity-50">
            {saving ? 'Saving...' : experience ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
