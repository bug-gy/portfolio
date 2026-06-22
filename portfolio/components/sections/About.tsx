'use client';

import { motion } from 'framer-motion';
import { PLACEHOLDER } from '@/lib/constants';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection';
import { FaMicrochip, FaRobot, FaCube, FaCode } from 'react-icons/fa';

const categoryIcons: Record<string, React.ReactNode> = {
  'Hardware & Embedded': <FaMicrochip className="h-5 w-5" />,
  'Robotics & Control': <FaRobot className="h-5 w-5" />,
  '3D Printing & Fabrication': <FaCube className="h-5 w-5" />,
  'Software & Web': <FaCode className="h-5 w-5" />,
};

interface AboutProps {
  about?: typeof PLACEHOLDER;
}

export function About({ about = PLACEHOLDER }: AboutProps) {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-purple/5 blur-[100px]" />
      </div>

      <div className="section-container relative z-10">
        <AnimatedSection>
          <span className="badge-purple mb-4 inline-block">About</span>
          <h2 className="section-title">More About Me</h2>
          <p className="section-subtitle">
            A peek into my background, skills, and what drives me.
          </p>
        </AnimatedSection>

        <div className="mt-16 grid gap-12 lg:grid-cols-5">
          <AnimatedSection className="lg:col-span-2" delay={0.1}>
            <div className="glass rounded-2xl p-8">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent-gold/20 to-accent-teal/20 text-2xl font-bold text-accent-gold">
                  {about.name.split(' ').map((n: string) => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{about.name}</h3>
                  <p className="text-sm text-white/50">{about.title}</p>
                  <p className="text-xs text-white/40">{about.location}</p>
                </div>
              </div>

              <div className="space-y-4 text-white/60 leading-relaxed">
                {about.bio.split('\n').map((paragraph: string, i: number) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {about.interests.map((interest: string) => (
                  <span key={interest} className="skill-tag text-xs">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div className="lg:col-span-3">
            <StaggerContainer className="grid gap-6 sm:grid-cols-2">
              {about.skills.map((skillGroup: any) => (
                <StaggerItem key={skillGroup.category}>
                  <div className="glass rounded-2xl p-6 h-full">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-teal/10 text-accent-teal">
                        {categoryIcons[skillGroup.category]}
                      </span>
                      <h3 className="font-medium text-white">{skillGroup.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill: string) => (
                        <span key={skill} className="skill-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
