'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPaperPlane, FaCheck, FaMapMarkerAlt } from 'react-icons/fa';
import { PLACEHOLDER } from '@/lib/constants';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { trackEvent } from '@/lib/analytics';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000, 'Message is too long'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const iconMap: Record<string, React.ReactNode> = {
  FaGithub: <FaGithub className="h-5 w-5" />,
  FaLinkedin: <FaLinkedin className="h-5 w-5" />,
  FaTwitter: <FaTwitter className="h-5 w-5" />,
  FaEnvelope: <FaEnvelope className="h-5 w-5" />,
};

interface ContactProps {
  about?: typeof PLACEHOLDER;
}

export function Contact({ about = PLACEHOLDER }: ContactProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      setSubmitError('');
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || 'Failed to send message');
      }

      trackEvent('contact_submit', { status: 'success' });
      setIsSubmitted(true);
      reset();
    } catch (error: any) {
      setSubmitError(error.message || 'Something went wrong. Please try again.');
      trackEvent('contact_submit', { status: 'failed' });
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-accent-purple/5 blur-[100px]" />
        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-accent-teal/5 blur-[80px]" />
      </div>

      <div className="section-container relative z-10">
        <AnimatedSection>
          <span className="badge-teal mb-4 inline-block">Contact</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a question, project idea, or just want to say hi? I&apos;d love to hear from you.
          </p>
        </AnimatedSection>

        <div className="mt-16 grid gap-12 lg:grid-cols-5">
          <AnimatedSection delay={0.1} className="lg:col-span-2">
            <div className="glass rounded-2xl p-8 space-y-8">
              <div>
                <h3 className="mb-4 text-lg font-semibold text-white">Contact Info</h3>
                <div className="space-y-4">
                  <a
                    href={`mailto:${about.email}`}
                    className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-accent-gold"
                  >
                    <FaEnvelope className="h-4 w-4 text-accent-gold/60" />
                    {about.email}
                  </a>
                  <p className="flex items-center gap-3 text-sm text-white/60">
                    <FaMapMarkerAlt className="h-4 w-4 text-accent-teal/60" />
                    {about.location}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-lg font-semibold text-white">Social Links</h3>
                <div className="flex flex-wrap gap-3">
                  {about.socials.map((social: any) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-white/50 transition-all duration-300 hover:border-accent-gold/30 hover:bg-accent-gold/10 hover:text-accent-gold"
                      aria-label={social.platform}
                    >
                      {iconMap[social.icon]}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="lg:col-span-3">
            <div className="glass rounded-2xl p-8">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent-teal/10">
                    <FaCheck className="h-8 w-8 text-accent-teal" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Message Sent!</h3>
                  <p className="mt-2 text-white/60">
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 text-sm text-accent-gold hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Input
                      label="Name"
                      placeholder="Your name"
                      {...register('name')}
                      error={errors.name?.message}
                    />
                    <Input
                      label="Email"
                      type="email"
                      placeholder="your@email.com"
                      {...register('email')}
                      error={errors.email?.message}
                    />
                  </div>

                  <Textarea
                    label="Message"
                    placeholder="Tell me about your project, question, or just say hello..."
                    rows={5}
                    {...register('message')}
                    error={errors.message?.message}
                  />

                  {submitError && (
                    <p className="text-sm text-red-400">{submitError}</p>
                  )}

                  <Button type="submit" loading={isSubmitting} size="lg">
                    <FaPaperPlane className="h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
