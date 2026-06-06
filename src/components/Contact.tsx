import React from 'react';
import FadeIn from './FadeIn';
import { Mail, Send } from 'lucide-react';

const GithubIcon = () => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="32" width="32" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = () => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="32" width="32" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6 max-w-4xl">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">Get In <span className="gradient-text">Touch.</span></h2>
            <p className="text-slate-400">Let's collaborate on something amazing.</p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { 
              name: 'Email', 
              icon: <Mail size={32} />, 
              value: 'naikwadehimanshu007@gmail.com', 
              href: 'mailto:naikwadehimanshu007@gmail.com',
              color: 'hover:border-blue-500/50'
            },
            { 
              name: 'GitHub', 
              icon: <GithubIcon />, 
              value: '@naikwadehimanshu', 
              href: 'https://github.com/naikwadehimanshu',
              color: 'hover:border-slate-400'
            },
            { 
              name: 'LinkedIn', 
              icon: <LinkedinIcon />, 
              value: 'Himanshu Naikwade', 
              href: 'https://www.linkedin.com/in/himanshu-naikwade-3285b633b/',
              color: 'hover:border-blue-600/50'
            },
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1} className={`glass-card p-8 flex flex-col items-center text-center group transition-all duration-300 ${item.color}`}>
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:scale-110 transition-all mb-6">
                {item.icon}
              </div>
              <h3 className="font-bold text-lg mb-1">{item.name}</h3>
              <p className="text-sm text-slate-500 mb-6">{item.value}</p>
              <a 
                href={item.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-auto flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 group-hover:text-blue-300 transition-colors"
              >
                Connect <Send size={14} />
              </a>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4} className="mt-16 glass-card p-12 text-center">
          <h3 className="text-2xl font-bold mb-4">Want to start a project?</h3>
          <p className="text-slate-400 mb-8 max-w-md mx-auto">I'm currently available for freelance work and internship opportunities in AI & ML development.</p>
          <a 
            href="mailto:your-email@example.com"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-blue-500 text-white font-bold hover:bg-blue-400 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
          >
            Send an Email
            <Send size={20} />
          </a>
        </FadeIn>
      </div>
    </section>
  );
};

export default Contact;
