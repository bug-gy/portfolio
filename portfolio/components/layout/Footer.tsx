'use client';

import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaHeart } from 'react-icons/fa';
import { PLACEHOLDER } from '@/lib/constants';

const iconMap: Record<string, React.ReactNode> = {
  FaGithub: <FaGithub />,
  FaLinkedin: <FaLinkedin />,
  FaTwitter: <FaTwitter />,
  FaEnvelope: <FaEnvelope />,
};

interface FooterProps {
  about?: typeof PLACEHOLDER;
}

export function Footer({ about = PLACEHOLDER }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-primary">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <span className="font-heading text-xl font-bold tracking-wider text-white">
              <span className="text-accent-gold">{about.name.charAt(0)}</span>{about.name.split(' ')[1]?.charAt(0) || ''}
            </span>
            <p className="mt-2 text-sm text-white/40">
              {about.title}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {about.socials.map((social: any) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white/50 transition-all duration-300 hover:border-accent-gold/30 hover:bg-accent-gold/10 hover:text-accent-gold"
                aria-label={social.platform}
              >
                {iconMap[social.icon] || <FaHeart />}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-white/5 pt-8 text-center">
          <p className="flex items-center justify-center gap-1 text-sm text-white/30">
            &copy; {currentYear} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
