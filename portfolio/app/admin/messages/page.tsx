'use client';

import { useState, useEffect } from 'react';
import { FaTrash, FaEnvelope, FaCheck, FaEnvelopeOpen } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui/Card';

interface Message {
  _id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  const fetchMessages = async () => {
    try {
      const res = await fetch('/api/contact');
      const json = await res.json();
      if (json.success) setMessages(json.data);
    } catch {
      toast.error('Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMessages(); }, []);

  const toggleRead = async (id: string, currentRead: boolean) => {
    try {
      const res = await fetch(`/api/contact/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read: !currentRead }),
      });
      const json = await res.json();
      if (json.success) {
        setMessages(messages.map((m) => (m._id === id ? { ...m, read: !currentRead } : m)));
        toast.success(currentRead ? 'Marked as unread' : 'Marked as read');
      }
    } catch {
      toast.error('Failed to update');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    try {
      const res = await fetch(`/api/contact/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        setMessages(messages.filter((m) => m._id !== id));
        toast.success('Message deleted');
        if (selectedMessage?._id === id) setSelectedMessage(null);
      }
    } catch {
      toast.error('Failed to delete');
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-gold border-t-transparent" /></div>;

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white">Messages</h1>
          <p className="mt-1 text-sm text-white/50">
            {messages.filter((m) => !m.read).length} unread messages
          </p>
        </div>

        {messages.length === 0 ? (
          <div className="card py-12 text-center">
            <FaEnvelope className="mx-auto mb-3 h-8 w-8 text-white/20" />
            <p className="text-white/50">No messages yet.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {messages.map((msg) => (
              <button
                key={msg._id}
                onClick={() => setSelectedMessage(msg)}
                className={`w-full text-left card transition-all ${
                  selectedMessage?._id === msg._id
                    ? 'border-accent-gold/30'
                    : ''
                } ${!msg.read ? 'border-l-accent-gold' : 'opacity-70'}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className={`truncate text-sm ${!msg.read ? 'font-semibold text-white' : 'text-white/60'}`}>
                      {msg.name}
                    </p>
                    <p className="truncate text-xs text-white/40">{msg.email}</p>
                  </div>
                  <span className="shrink-0 text-xs text-white/30">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="mt-1 truncate text-xs text-white/40">{msg.message}</p>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="lg:col-span-3">
        {selectedMessage ? (
          <div className="card">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">{selectedMessage.name}</h2>
                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="text-sm text-accent-teal hover:underline"
                >
                  {selectedMessage.email}
                </a>
                <p className="mt-1 text-xs text-white/30">
                  {new Date(selectedMessage.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleRead(selectedMessage._id, selectedMessage.read)}
                  className="rounded-lg bg-white/10 p-2 text-white/60 hover:bg-accent-teal/10 hover:text-accent-teal"
                  title={selectedMessage.read ? 'Mark as unread' : 'Mark as read'}
                >
                  {selectedMessage.read ? <FaEnvelope className="h-4 w-4" /> : <FaEnvelopeOpen className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => handleDelete(selectedMessage._id)}
                  className="rounded-lg bg-white/10 p-2 text-white/60 hover:bg-red-500/10 hover:text-red-400"
                  title="Delete"
                >
                  <FaTrash className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="whitespace-pre-wrap rounded-xl bg-white/5 p-4 text-sm leading-relaxed text-white/70">
              {selectedMessage.message}
            </div>

            <div className="mt-6">
              <a
                href={`mailto:${selectedMessage.email}?subject=Re: Portfolio Contact`}
                className="inline-flex items-center gap-2 rounded-xl bg-accent-gold px-4 py-2 text-sm font-semibold text-primary transition-all hover:shadow-gold"
              >
                <FaCheck className="h-4 w-4" />
                Reply via Email
              </a>
            </div>
          </div>
        ) : (
          <div className="card flex flex-col items-center justify-center py-20">
            <FaEnvelope className="mb-4 h-12 w-12 text-white/10" />
            <p className="text-white/40">Select a message to read</p>
          </div>
        )}
      </div>
    </div>
  );
}
