import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="bg-bg-primary min-h-screen selection:bg-blue-500/30 selection:text-blue-200 relative">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="py-12 border-t border-white/5 text-center">
        <div className="container mx-auto px-6">
          <p className="text-slate-500 text-sm font-medium">
            &copy; {new Date().getFullYear()} Himanshu Naikwade. Built with <span className="text-blue-500">React</span> & <span className="text-violet-500">Tailwind</span>.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
