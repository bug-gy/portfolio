'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

interface AboutData {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  skills: { category: string; items: string[] }[];
  interests: string[];
  socials: { platform: string; url: string; icon: string }[];
}

const emptyForm: AboutData = {
  name: '',
  title: '',
  tagline: '',
  bio: '',
  email: '',
  phone: '',
  location: '',
  skills: [],
  interests: [],
  socials: [],
};

export default function AdminAboutPage() {
  const [formData, setFormData] = useState<AboutData>(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/about')
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setFormData(json.data);
      })
      .catch(() => toast.error('Failed to load about data'))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.bio.trim()) {
      toast.error('Name and bio are required');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/about', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const json = await res.json();
      if (json.success) {
        toast.success('About section updated');
      } else {
        toast.error(json.error || 'Failed to update');
      }
    } catch {
      toast.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (loading) return <div className="flex justify-center py-20"><div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-gold border-t-transparent" /></div>;
  if (!formData) return <div className="card py-12 text-center"><p className="text-white/50">No about data found. Run the seed script.</p></div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">About Section</h1>
        <p className="mt-1 text-sm text-white/50">Update your profile, bio, skills, and social links.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8" noValidate>
        {/* Basic Info */}
        <div className="card">
          <h2 className="mb-4 text-lg font-semibold text-white">Basic Information</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-white/50">Name *</label>
              <input placeholder="Name" className="input-field" value={formData.name}
                onChange={(e) => updateField('name', e.target.value)} required />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-white/50">Title</label>
              <input placeholder="Title" className="input-field" value={formData.title}
                onChange={(e) => updateField('title', e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-white/50">Tagline</label>
              <input placeholder="Tagline" className="input-field" value={formData.tagline}
                onChange={(e) => updateField('tagline', e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-white/50">Email</label>
              <input placeholder="Email" type="email" className="input-field" value={formData.email}
                onChange={(e) => updateField('email', e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-white/50">Phone</label>
              <input placeholder="Phone" className="input-field" value={formData.phone}
                onChange={(e) => updateField('phone', e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-white/50">Location</label>
              <input placeholder="Location" className="input-field" value={formData.location}
                onChange={(e) => updateField('location', e.target.value)} />
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="card">
          <h2 className="mb-4 text-lg font-semibold text-white">Bio *</h2>
          <textarea className="input-field min-h-[120px]" value={formData.bio}
            onChange={(e) => updateField('bio', e.target.value)} required />
        </div>

        {/* Skills */}
        <div className="card">
          <h2 className="mb-4 text-lg font-semibold text-white">Skills</h2>
          {formData.skills.map((skillGroup, i) => (
            <div key={i} className="mb-4 rounded-xl bg-white/5 p-4">
              <label className="mb-1 block text-xs font-medium text-white/50">Category name</label>
              <input placeholder="Category name" className="input-field mb-2" value={skillGroup.category}
                onChange={(e) => {
                  const skills = [...formData.skills];
                  skills[i] = { ...skills[i], category: e.target.value };
                  updateField('skills', skills);
                }} />
              <label className="mb-1 block text-xs font-medium text-white/50">Skills (comma separated)</label>
              <textarea placeholder="Skills (comma separated)" className="input-field"
                value={skillGroup.items.join(', ')}
                onChange={(e) => {
                  const skills = [...formData.skills];
                  skills[i] = { ...skills[i], items: e.target.value.split(',').map((s) => s.trim()) };
                  updateField('skills', skills);
                }} />
            </div>
          ))}
        </div>

        {/* Interests */}
        <div className="card">
          <h2 className="mb-4 text-lg font-semibold text-white">Interests</h2>
          <label className="mb-1 block text-xs font-medium text-white/50">Interests (comma separated)</label>
          <textarea placeholder="Interests (comma separated)" className="input-field"
            value={formData.interests.join(', ')}
            onChange={(e) => updateField('interests', e.target.value.split(',').map((s) => s.trim()))} />
        </div>

        {/* Socials */}
        <div className="card">
          <h2 className="mb-4 text-lg font-semibold text-white">Social Links</h2>
          {formData.socials.map((social, i) => (
            <div key={i} className="mb-3 grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-white/50">Platform</label>
                <input placeholder="Platform" className="input-field" value={social.platform}
                  onChange={(e) => {
                    const socials = [...formData.socials];
                    socials[i] = { ...socials[i], platform: e.target.value };
                    updateField('socials', socials);
                  }} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-white/50">URL</label>
                <input placeholder="URL" className="input-field" value={social.url}
                  onChange={(e) => {
                    const socials = [...formData.socials];
                    socials[i] = { ...socials[i], url: e.target.value };
                    updateField('socials', socials);
                  }} />
              </div>
            </div>
          ))}
        </div>

        <button type="submit" disabled={saving}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent-gold px-6 py-3 font-semibold text-primary transition-all hover:shadow-gold disabled:opacity-50">
          {saving ? (
            <>
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Saving...
            </>
          ) : (
            'Save Changes'
          )}
        </button>
      </form>
    </div>
  );
}
