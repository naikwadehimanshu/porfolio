import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Mail, Download } from 'lucide-react';
import FadeIn from './FadeIn';
import Terminal from './Terminal';

const GithubIcon = () => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20" width="20" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = () => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20" width="20" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-violet-600/20 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <FadeIn delay={0.3}>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">
                {portfolioData.name.split(' ')[0]} <br />
                <span className="gradient-text">{portfolioData.name.split(' ')[1]}.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.4}>
              <p className="text-lg md:text-xl text-slate-400 max-w-lg font-medium leading-relaxed">
                {portfolioData.title.split('|')[0]} turning complex challenges into intelligent, deployed solutions.
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={0.5} className="flex flex-wrap gap-4">
            <a 
              href="https://drive.google.com/your-resume-link" 
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-bg-primary font-bold hover:bg-blue-400 transition-all active:scale-95"
            >
              Download Resume
              <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
            </a>
            <div className="flex items-center gap-2">
              <a href="#" className="p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all active:scale-90"><GithubIcon /></a>
              <a href="#" className="p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all active:scale-90"><LinkedinIcon /></a>
              <a href="#" className="p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all active:scale-90"><Mail size={20} /></a>
            </div>
          </FadeIn>
        </div>

        <FadeIn direction="none" delay={0.6} className="relative w-full max-w-2xl mx-auto lg:mr-0 group">
          <Terminal isInline />
        </FadeIn>
      </div>
    </section>
  );
};

export default Hero;
