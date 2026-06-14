import { useState, useEffect } from 'react';
import { playSound } from '../utils/audio';
import { Shield, Volume2, VolumeX, Terminal, Calendar } from 'lucide-react';
import profileAvatar from '../assets/images/profile_avatar_clean_1781460670337.jpg';

interface NavbarProps {
  onTerminalToggle: () => void;
  isTerminalOpen: boolean;
  onFocusSection: (id: string) => void;
  currentTheme: 'neon' | 'matrix' | 'amber' | 'crimson' | 'light';
  onThemeChange: (theme: 'neon' | 'matrix' | 'amber' | 'crimson' | 'light') => void;
}

export default function Navbar({ 
  onTerminalToggle, 
  isTerminalOpen, 
  onFocusSection,
  currentTheme,
  onThemeChange
}: NavbarProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState('');

  // Available themes metadata
  const cyberThemes = [
    { id: 'neon' as const, name: 'Neon Cyber', color: 'bg-cyan-400 border-cyan-300' },
    { id: 'matrix' as const, name: 'Matrix Rain', color: 'bg-green-500 border-green-400' },
    { id: 'amber' as const, name: 'Amrid Core', color: 'bg-amber-500 border-amber-400' },
    { id: 'crimson' as const, name: 'Overlord Red', color: 'bg-rose-500 border-rose-400' },
    { id: 'light' as const, name: 'Light Dossier', color: 'bg-slate-300 border-slate-400' }
  ];

  // Clock ticks
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toTimeString().split(' ')[0] + ' UTC' + (now.getTimezoneOffset() < 0 ? '+' : '-') + Math.abs(now.getTimezoneOffset()/60));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleMuteToggle = () => {
    const nextMute = playSound.toggleMute();
    setIsMuted(nextMute);
    if (!nextMute) {
      playSound.accessGranted();
    }
  };

  const handleNavClick = (id: string) => {
    playSound.click();
    onFocusSection(id);
  };

  return (
    <nav className="fixed top-0 inset-x-0 bg-slate-950/70 backdrop-blur-md border-b border-slate-900 z-30 font-mono text-[11px] h-14 pointer-events-auto flex items-center justify-between px-6 select-none">
      
      {/* Brand logo */}
      <div 
        onClick={() => handleNavClick('hero')}
        onMouseEnter={() => playSound.hover()}
        className="flex items-center gap-2.5 group cursor-pointer"
        id="navbar-brand"
      >
        <div className="relative flex items-center justify-center w-8 h-8 rounded-full border border-cyan-500/30 bg-cyan-950/20 shadow-[0_0_12px_rgba(6,182,212,0.15)] group-hover:border-cyan-400 group-hover:shadow-[0_0_16px_rgba(6,182,212,0.35)] overflow-hidden transition-all">
          <img 
            src={profileAvatar} 
            alt="A. Najeeb Avatar" 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-350"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-slate-100 font-bold tracking-widest text-[12px] group-hover:text-cyan-400 transition-colors uppercase">
            A.Najeeb
          </span>
          <span className="text-cyan-400 font-medium text-[8px] uppercase tracking-wider">
            Sec_Ops Admin
          </span>
        </div>
      </div>

      {/* Nav Actions */}
      <div className="hidden md:flex items-center gap-5 text-slate-400">
        <button 
          onClick={() => handleNavClick('about')}
          onMouseEnter={() => playSound.hover()}
          className="hover:text-cyan-400 font-medium transition-colors cursor-pointer"
        >
          _01_ABOUT
        </button>
        <button 
          onClick={() => handleNavClick('cyber-dragon')}
          onMouseEnter={() => playSound.hover()}
          className="hover:text-cyan-400 font-medium transition-colors cursor-pointer"
        >
          _02_DRAGON
        </button>
        <button 
          onClick={() => handleNavClick('skills')}
          onMouseEnter={() => playSound.hover()}
          className="hover:text-cyan-400 font-medium transition-colors cursor-pointer"
        >
          _03_TECH_STACK
        </button>
        <button 
          onClick={() => handleNavClick('projects')}
          onMouseEnter={() => playSound.hover()}
          className="hover:text-cyan-400 font-medium transition-colors cursor-pointer"
        >
          _04_REPOS
        </button>
        <button 
          onClick={() => handleNavClick('certifications')}
          onMouseEnter={() => playSound.hover()}
          className="hover:text-cyan-400 font-medium transition-colors cursor-pointer"
        >
          _05_CERTS
        </button>
        <button 
          onClick={() => handleNavClick('timeline')}
          onMouseEnter={() => playSound.hover()}
          className="hover:text-cyan-400 font-medium transition-colors cursor-pointer"
        >
          _06_DOSSIER
        </button>
        <button 
          onClick={() => handleNavClick('contact')}
          onMouseEnter={() => playSound.hover()}
          className="hover:text-cyan-400 font-medium transition-colors cursor-pointer"
        >
          _07_HANDSHAKE
        </button>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-4">
        {/* Sync clock ticker */}
        <div className="hidden lg:flex items-center gap-2 text-slate-500 border-l border-slate-900 pl-4 h-5">
          <Calendar className="w-3.5 h-3.5 text-slate-600 animate-pulse" />
          <span className="text-[10px] tracking-wide mt-[1px]">{currentTime}</span>
        </div>

        {/* Dynamic theme switching control pellets */}
        <div className="flex items-center gap-1.5 border-l border-slate-900 pl-4 h-5">
          <span className="hidden sm:inline text-[8.5px] text-slate-500 font-bold tracking-widest mr-0.5">_THEME:</span>
          <div className="flex items-center gap-1.5">
            {cyberThemes.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  playSound.click();
                  onThemeChange(t.id);
                }}
                onMouseEnter={() => playSound.hover()}
                className={`w-3 h-3 rounded-full border transition-all cursor-pointer ${t.color} ${
                  currentTheme === t.id
                    ? 'scale-110 ring-1 ring-white/60 border-white shadow-[0_0_8px_currentColor]'
                    : 'opacity-45 hover:opacity-100 border-transparent'
                }`}
                title={`Switch layout context to ${t.name}`}
              />
            ))}
          </div>
        </div>

        {/* Audio Speaker Synth Toggle */}
        <button 
          onClick={handleMuteToggle}
          onMouseEnter={() => playSound.hover()}
          className={`p-2 rounded border border-slate-800 transition-all cursor-pointer flex items-center justify-center ${
            isMuted 
              ? 'text-slate-500 hover:text-slate-200 hover:bg-slate-900 bg-transparent' 
              : 'text-cyan-400 border-cyan-500/30 bg-cyan-950/20 shadow-[0_0_10px_rgba(6,182,212,0.1)]'
          }`}
          title={isMuted ? 'Activate cyber audio synth feedback' : 'Mute UI system'}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>

        {/* Floating Console console open shortcut */}
        <button 
          onClick={() => { playSound.click(); onTerminalToggle(); }}
          onMouseEnter={() => playSound.hover()}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded border border-cyan-500/30 text-cyan-400 font-bold transition-all cursor-pointer bg-cyan-950/20 hover:bg-cyan-900/30 hover:border-cyan-400 ${
            isTerminalOpen ? 'ring-1 ring-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.25)]' : ''
          }`}
          title="Secure interactive hacker console"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">CONSOLE</span>
        </button>
      </div>
    </nav>
  );
}
