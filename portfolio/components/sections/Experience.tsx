'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBuilding, FaCalendar, FaChevronDown, FaCode } from 'react-icons/fa';
import { PLACEHOLDER } from '@/lib/constants';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection';
import { Badge } from '@/components/ui/Badge';

interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  description: string[];
  technologies: string[];
}

interface ExperienceProps {
  experience?: ExperienceItem[];
}

export function Experience({ experience: experienceProp }: ExperienceProps) {
  const experiences = experienceProp || PLACEHOLDER.experience;
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-accent-gold/5 blur-[120px]" />
      </div>

      <div className="section-container relative z-10">
        <AnimatedSection>
          <span className="badge-gold mb-4 inline-block">Experience</span>
          <h2 className="section-title">Where I&apos;ve Worked</h2>
          <p className="section-subtitle">
            My professional journey so far.
          </p>
        </AnimatedSection>

        <div className="relative mt-16">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-accent-gold/30 via-accent-teal/20 to-transparent md:left-8" />

          <StaggerContainer className="space-y-8">
            {experiences.map((exp, index) => (
              <StaggerItem key={`${exp.company}-${index}`}>
                <div className="relative pl-12 md:pl-16">
                  <div className="absolute left-2 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-background md:left-5">
                    <div className="h-3 w-3 rounded-full bg-accent-gold ring-4 ring-background" />
                  </div>

                  <motion.div
                    role="button"
                    tabIndex={0}
                    className={`card cursor-pointer transition-all duration-300 ${
                      expandedIndex === index ? 'border-accent-gold/20' : ''
                    }`}
                    onClick={() =>
                      setExpandedIndex(expandedIndex === index ? null : index)
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setExpandedIndex(expandedIndex === index ? null : index);
                      }
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <FaBuilding className="h-4 w-4 text-accent-gold/60" />
                          <h3 className="text-lg font-semibold text-white">
                            {exp.company}
                          </h3>
                        </div>
                        <p className="mt-1 text-accent-teal">{exp.role}</p>
                        <div className="mt-2 flex items-center gap-2 text-sm text-white/40">
                          <FaCalendar className="h-3 w-3" />
                          <span>{exp.duration}</span>
                        </div>
                      </div>
                      <motion.div
                        animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-1 text-white/30"
                      >
                        <FaChevronDown className="h-4 w-4" />
                      </motion.div>
                    </div>

                    <AnimatePresence>
                      {expandedIndex === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 space-y-2 border-t border-white/5 pt-4">
                            {exp.description.map((item, i) => (
                              <p key={i} className="flex gap-2 text-sm text-white/60">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gold/40" />
                                {item}
                              </p>
                            ))}
                          </div>

                          <div className="mt-4 flex flex-wrap gap-2">
                            <FaCode className="mr-1 h-4 w-4 text-accent-teal/60" />
                            {exp.technologies.map((tech) => (
                              <Badge key={tech} variant="teal">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
