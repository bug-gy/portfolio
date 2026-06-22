'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFilter } from 'react-icons/fa';
import { PLACEHOLDER } from '@/lib/constants';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { trackEvent } from '@/lib/analytics';

interface ProjectItem {
  title: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  link?: string | null;
  github?: string;
  featured: boolean;
  category: string;
  order?: number;
  createdAt?: string;
  _id?: string;
}

interface ProjectsProps {
  projects?: ProjectItem[];
}

export function Projects({ projects: projectsProp }: ProjectsProps) {
  const projectsList = projectsProp || PLACEHOLDER.projects;
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const allCategories = ['All', ...new Set(projectsList.map((p) => p.category))];

  const filteredProjects =
    activeCategory === 'All'
      ? projectsList
      : projectsList.filter((p) => p.category === activeCategory);

  const handleProjectClick = (project: ProjectItem) => {
    trackEvent('project_click', { title: project.title, category: project.category });
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-accent-teal/5 blur-[120px]" />
      </div>

      <div className="section-container relative z-10">
        <AnimatedSection>
          <span className="badge-teal mb-4 inline-block">Projects</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Things I&apos;ve built and tinkered with.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mt-10">
          <div className="flex flex-wrap items-center gap-2">
            <FaFilter className="h-4 w-4 text-white/40" />
            {allCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-accent-teal/10 text-accent-teal border border-accent-teal/30'
                    : 'text-white/50 hover:text-white border border-transparent hover:border-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <StaggerContainer className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <StaggerItem key={project.title}>
              <motion.div
                whileHover={{ y: -4 }}
                className="card-hover group cursor-pointer"
                onClick={() => handleProjectClick(project)}
              >
                <div className="relative mb-4 overflow-hidden rounded-xl">
                  <div className="aspect-video w-full bg-gradient-to-br from-accent-teal/10 via-accent-purple/10 to-accent-gold/10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl opacity-30">
                      {project.title.charAt(0)}
                    </span>
                  </div>
                  {project.featured && (
                    <span className="absolute right-2 top-2">
                      <Badge variant="gold">Featured</Badge>
                    </span>
                  )}
                </div>

                <h3 className="mb-2 text-lg font-semibold text-white group-hover:text-accent-gold transition-colors">
                  {project.title}
                </h3>
                <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-white/50">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <Badge key={tech} variant="purple">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 4 && (
                    <Badge variant="default">+{project.technologies.length - 4}</Badge>
                  )}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject?.title}
        >
          {selectedProject && (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-white/70">
                {selectedProject.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <Badge key={tech} variant="purple">
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-white/70 transition-all hover:border-accent-gold/30 hover:text-accent-gold"
                  >
                    <FaGithub /> Source
                  </a>
                )}
                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl bg-accent-teal/10 px-4 py-2 text-sm text-accent-teal transition-all hover:bg-accent-teal/20"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
              </div>
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
}
