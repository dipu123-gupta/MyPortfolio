import React, { useState, useRef, useEffect } from 'react';
import { FiTerminal, FiPlay, FiTrash2, FiHelpCircle } from 'react-icons/fi';

interface HistoryItem {
  command: string;
  output: string[];
}

export const QATerminal: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: 'welcome',
      output: [
        'Dipu Kumar QA Testing Console [Version 1.0.0]',
        '(c) 2026 Dipu Kumar. All rights reserved.',
        'Type "help" to view list of available diagnostics commands.',
        ''
      ]
    }
  ]);
  const [input, setInput] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const commands: Record<string, string[]> = {
    help: [
      'Available commands:',
      '  about       - Get overview of Dipu\'s profile & skills',
      '  projects    - List academic MERN projects',
      '  run-test    - Simulate automated QA testing suites on MERN',
      '  clear       - Clear the terminal history',
      '  exit        - Reset the terminal'
    ],
    about: [
      'Name: Dipu Kumar',
      'Degree: B.Tech CSE, 2022-2026',
      'Role: Full Stack Web Developer & QA Engineer',
      'Core Stacks: MongoDB, Express, React, Node.js',
      'Testing Stacks: Manual, Smoke, API Testing, Regression Testing, SDLC/STLC processes'
    ],
    projects: [
      '1. LMS - Learning Management System',
      '   Tech Stack: React, Node, Express, MongoDB, JWT, Razorpay',
      '2. LocalServiceHub - Service Booking Platform',
      '   Tech Stack: React, Redux, Node, Express, MongoDB, Cloudinary',
      '3. GeoTrack Pro - Geolocation Tracker',
      '   Tech Stack: React, Leaflet Maps, Express, REST APIs',
      '4. E-commerce API - Backend REST engine',
      '   Tech Stack: Node.js, Express, MongoDB, JWT, Postman'
    ],
    'run-test': [
      '🚀 Launching Automated Diagnostic Suite...',
      '🔍 Checking Database Connection [MongoDB] ... CONNECTED (45ms)',
      '🔑 Running Authentication & JWT Tokens Test ... PASSED',
      '📦 Validating LMS Course Creation API Endpoints ... PASSED',
      '🛒 Testing E-commerce API Cart Logic (Postman Specs) ... PASSED',
      '📍 Running Geolocation marker validation [GeoTrack] ... PASSED',
      '💼 Evaluating User Booking slots on LocalServiceHub ... PASSED',
      '-------------------------------------------------------',
      '✅ Diagnostics Status: ALL TEST SUITES PASSED [6/6]',
      'Testing coverage: 100% | Average response time: 24ms'
    ]
  };

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    if (trimmed === 'exit') {
      setHistory([
        {
          command: 'welcome',
          output: ['Terminal reset. Type "help" to start again.']
        }
      ]);
      setInput('');
      return;
    }

    const output = commands[trimmed] || [
      `Command not recognized: "${trimmed}".`,
      'Type "help" for a list of valid commands.'
    ];

    setHistory((prev) => [...prev, { command: cmd, output }]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(input);
  };

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  return (
    <div className="w-full max-w-3xl mx-auto rounded-xl border border-white/10 overflow-hidden shadow-2xl bg-black/90 font-mono text-xs sm:text-sm text-green-400">
      
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-900 border-b border-white/5 select-none">
        <div className="flex items-center gap-2">
          <FiTerminal className="text-accent animate-pulse" />
          <span className="text-slate-400 font-sans font-semibold">QA Diagnostic Console</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/60" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <div className="w-3 h-3 rounded-full bg-green-500/60" />
        </div>
      </div>

      {/* Output Console area */}
      <div className="p-5 h-[320px] overflow-y-auto flex flex-col gap-3 scrollbar-thin text-left">
        {history.map((item, idx) => (
          <div key={idx} className="flex flex-col gap-1.5">
            {item.command !== 'welcome' && (
              <div className="flex items-center gap-1 text-slate-300">
                <span>$</span>
                <span className="text-white font-bold">{item.command}</span>
              </div>
            )}
            <div className="flex flex-col gap-0.5">
              {item.output.map((line, lIdx) => (
                <div 
                  key={lIdx} 
                  className={
                    line.includes('PASSED') || line.includes('PASSED') 
                      ? 'text-green-500 font-semibold' 
                      : line.includes('🚀') || line.includes('Diagnostics Status:') 
                      ? 'text-accent font-bold' 
                      : line.includes('Command not recognized:') 
                      ? 'text-red-400' 
                      : 'text-green-400/90'
                  }
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Input controls form */}
      <form onSubmit={handleSubmit} className="flex items-center border-t border-white/5 bg-zinc-950 p-3 gap-2">
        <span className="text-slate-500 select-none">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Type a command... (try "run-test")'
          className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-white font-mono placeholder-slate-600"
        />
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => handleCommand('run-test')}
            title="Run Diagnostics test"
            className="p-1.5 bg-accent/10 border border-accent/20 rounded text-accent hover:bg-accent hover:text-black transition-colors"
          >
            <FiPlay size={14} />
          </button>
          <button
            type="button"
            onClick={() => handleCommand('help')}
            title="Show commands help"
            className="p-1.5 bg-white/5 border border-white/5 rounded text-slate-400 hover:text-white transition-colors"
          >
            <FiHelpCircle size={14} />
          </button>
          <button
            type="button"
            onClick={() => handleCommand('clear')}
            title="Clear history"
            className="p-1.5 bg-white/5 border border-white/5 rounded text-slate-400 hover:text-red-400 transition-colors"
          >
            <FiTrash2 size={14} />
          </button>
        </div>
      </form>
    </div>
  );
};
