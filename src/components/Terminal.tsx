import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, Command } from 'lucide-react';

interface TerminalLine {
  type: 'input' | 'output' | 'error' | 'success';
  content: string;
}

interface TerminalProps {
  isInline?: boolean;
  onClose?: () => void;
}

const Terminal: React.FC<TerminalProps> = ({ isInline = false, onClose }) => {
  const [isOpen, setIsOpen] = useState(!isInline);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    { type: 'success', content: '➜ System initialized: HN-OS v1.0.0' },
    { type: 'output', content: 'Hello! I\'m Himanshu, an AI & ML Developer.' },
    { type: 'output', content: 'Type "help" to see what I can do.' },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    if ((isOpen || isInline) && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, isInline]);

  const commands: Record<string, () => void> = {
    help: () => {
      setHistory(prev => [...prev, { type: 'output', content: 'Available commands: about, projects, contact, clear, help' }]);
    },
    about: () => {
      setHistory(prev => [...prev, { type: 'output', content: 'Navigating to About section...' }]);
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    },
    projects: () => {
      setHistory(prev => [...prev, { type: 'output', content: 'Navigating to Projects section...' }]);
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    },
    contact: () => {
      setHistory(prev => [...prev, { type: 'output', content: 'Navigating to Contact section...' }]);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    },
    clear: () => {
      setHistory([]);
    },
  };

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.toLowerCase().trim();
    if (!cmd) return;

    setHistory(prev => [...prev, { type: 'input', content: cmd }]);
    setInput('');

    if (cmd === 'clear') {
      commands.clear();
      return;
    }

    if (commands[cmd] || cmd === 'help') {
      setHistory(prev => [...prev, { type: 'output', content: 'Processing...' }]);
      
      // 2 second delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Remove "Processing..." and execute
      setHistory(prev => prev.filter(line => line.content !== 'Processing...'));
      
      if (commands[cmd]) {
        commands[cmd]();
      } else if (cmd === 'help') {
        commands.help();
      }
    } else {
      setHistory(prev => [...prev, { type: 'error', content: `Command not found: ${cmd}. Type "help" for assistance.` }]);
    }
  };

  const terminalContent = (
    <motion.div
      initial={isInline ? { opacity: 0, y: 20 } : { opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className={`w-full ${isInline ? 'h-[350px]' : 'max-w-2xl h-[400px]'} bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col`}
    >
      {/* Terminal Header */}
      <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/50" />
          </div>
          <div className="flex items-center gap-2 ml-4 text-slate-400">
            <Command size={14} />
            <span className="text-xs font-mono font-medium">terminal — hn-os</span>
          </div>
        </div>
        {!isInline && (
          <button 
            onClick={() => { setIsOpen(false); onClose?.(); }}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Terminal Body */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 font-mono text-sm space-y-2 selection:bg-blue-500/30"
      >
        {history.map((line, i) => (
          <div key={i} className="flex gap-2">
            {line.type === 'input' && <span className="text-blue-400">➜</span>}
            <span className={
              line.type === 'error' ? 'text-red-400' : 
              line.type === 'success' ? 'text-green-400' : 
              line.type === 'input' ? 'text-white' : 'text-slate-400'
            }>
              {line.content}
            </span>
          </div>
        ))}
        
        <form onSubmit={handleCommand} className="flex gap-2">
          <span className="text-blue-400">➜</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-white p-0"
            autoFocus
          />
        </form>
      </div>
    </motion.div>
  );

  if (isInline) return terminalContent;

  return (
    <>
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/20 flex items-center justify-center hover:bg-blue-500 transition-colors"
      >
        <TerminalIcon size={24} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-bg-primary/40 backdrop-blur-sm">
            {terminalContent}
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Terminal;
