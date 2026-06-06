import React from 'react';
import { portfolioData } from '../data/portfolioData';
import FadeIn from './FadeIn';
import { ArrowUpRight, FolderCode } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-bg-secondary/30">
      <div className="container mx-auto px-6">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">Featured <span className="gradient-text">Projects.</span></h2>
            <p className="text-slate-400 max-w-lg">A selection of my recent works in AI, ML, and Software Development.</p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioData.projects.map((project, idx) => (
            <FadeIn key={idx} delay={idx * 0.1} className="group relative glass-card p-0 h-[450px] overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-primary/50 to-bg-primary group-hover:via-bg-primary/20 transition-all duration-500 z-10" />
              
              {/* Abstract Visual Placeholder */}
              <div className="absolute top-0 left-0 w-full h-1/2 bg-slate-800/50 flex items-center justify-center -z-0">
                <FolderCode size={120} className="text-slate-700/50 group-hover:scale-110 transition-transform duration-500" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-8 z-20 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">{project.period}</span>
                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight mt-1">{project.title}</h3>
                  </div>
                  <a 
                    href="#" 
                    className="p-3 rounded-full bg-white/10 border border-white/10 text-white hover:bg-white hover:text-bg-primary transition-all group-hover:rotate-45"
                  >
                    <ArrowUpRight size={24} />
                  </a>
                </div>
                
                <p className="text-slate-400 line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.technologies.map((tech, tIdx) => (
                    <span key={tIdx} className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-400">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
