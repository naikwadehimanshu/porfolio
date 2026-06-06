import React from 'react';
import { portfolioData } from '../data/portfolioData';
import FadeIn from './FadeIn';
import { Brain, Code2, Globe, Laptop, Sparkles, Terminal } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">About <span className="gradient-text">Me.</span></h2>
            <div className="h-1.5 w-12 bg-blue-500 rounded-full" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[200px]">
          {/* Main Bio Card */}
          <FadeIn className="md:col-span-2 md:row-span-2 glass-card p-8 flex flex-col justify-between group hover:border-blue-500/50 transition-colors">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                <Brain size={24} />
              </div>
              <p className="text-xl md:text-2xl font-semibold leading-relaxed">
                {portfolioData.bio}
              </p>
            </div>
            <p className="text-slate-400">
              I am currently a second-year engineering student exploring the boundaries of AI, ML, and community leadership.
            </p>
          </FadeIn>

          {/* Education / Ambassador Card */}
          <FadeIn delay={0.1} className="glass-card p-6 flex flex-col justify-between group hover:border-violet-500/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400 group-hover:rotate-12 transition-transform">
              <Globe size={20} />
            </div>
            <div>
              <h3 className="font-bold text-lg">Google Ambassador</h3>
              <p className="text-sm text-slate-400">Leading tech communities at GDG.</p>
            </div>
          </FadeIn>

          {/* Location Card */}
          <FadeIn delay={0.2} className="glass-card p-6 flex flex-col justify-between group hover:border-blue-500/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Sparkles size={20} className="animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Based in India</h3>
              <p className="text-sm text-slate-400">Engineering student & developer.</p>
            </div>
          </FadeIn>

          {/* Skills Highlights */}
          <FadeIn delay={0.3} className="md:col-span-3 glass-card p-8 group transition-colors">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
                <Terminal size={20} />
              </div>
              <h3 className="text-2xl font-bold">Technical <span className="text-blue-400">Stack.</span></h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'AI / ML', items: portfolioData.skills.aiMl.slice(0, 4), icon: <Brain size={16} /> },
                { label: 'Languages', items: portfolioData.skills.languages, icon: <Code2 size={16} /> },
                { label: 'Tools', items: portfolioData.skills.tools.slice(0, 4), icon: <Laptop size={16} /> },
                { label: 'Soft Skills', items: portfolioData.skills.softSkills.slice(0, 4), icon: <Sparkles size={16} /> },
              ].map((skillCat, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500">
                    {skillCat.icon}
                    {skillCat.label}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillCat.items.map((item, j) => (
                      <span key={j} className="text-sm font-medium text-slate-300 px-2 py-1 rounded bg-white/5 border border-white/5">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default About;
