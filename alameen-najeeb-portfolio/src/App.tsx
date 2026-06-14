import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { playSound } from './utils/audio';
import { PROJECTS_DATA, TIMELINE_DATA, CERTIFICATIONS_DATA, DETAILED_SKILLS } from './data';
import { Project, SkillCategory, Certification, TimelineEvent } from './types';

// Importing Custom Advanced Interactive Components
import Navbar from './components/Navbar';
import HologramCanvas from './components/HologramCanvas';
import SkillsUniverse from './components/SkillsUniverse';
import ProjectCard from './components/ProjectCard';
import ContactForm from './components/ContactForm';
import HackerTerminal from './components/HackerTerminal';
import MatrixRain from './components/MatrixRain';
import HackerDashboard from './components/HackerDashboard';
import CyberSynthController from './components/CyberSynthController';
import ResumeDossier from './components/ResumeDossier';
import KaliDragon from './components/KaliDragon';

// Compiled relative profile picture asset for production compatibility
import profileAvatar from './assets/images/profile_avatar_clean_1781460670337.jpg';
import profileSketch from './assets/images/profile_avatar_sketch_1781460059050.jpg';

// Lucide Icons
import {
  Shield, Cpu, Code, Database, Server, Award, GraduationCap,
  Sparkles, Terminal as TerminalIcon, CheckCircle2, ChevronRight,
  ExternalLink, ArrowUpRight, HelpCircle, AlertTriangle, Monitor,
  KeyRound, ShieldCheck, Linkedin, X
} from 'lucide-react';

export default function App() {
  // Theme Switching state & Sync with document node
  const [theme, setTheme] = useState<'neon' | 'matrix' | 'amber' | 'crimson' | 'light'>(() => {
    try {
      const stored = localStorage.getItem('user-cyber-theme');
      if (stored === 'neon' || stored === 'matrix' || stored === 'amber' || stored === 'crimson' || stored === 'light') {
        return stored;
      }
    } catch (e) {}
    return 'neon';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-neon', 'theme-matrix', 'theme-amber', 'theme-crimson', 'theme-light');
    root.classList.add(`theme-${theme}`);
    try {
      localStorage.setItem('user-cyber-theme', theme);
    } catch (e) {}
  }, [theme]);

  // Navigation & View Toggles
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'dashboard'>('profile');

  // Welcome Boot Gate & Wave / Thunder States
  const [isInitialized, setIsInitialized] = useState(() => {
    try {
      const stored = sessionStorage.getItem('user-cyber-booted');
      return stored === 'true';
    } catch (e) {}
    return false;
  });
  const [lightningFlash, setLightningFlash] = useState(false);
  const [triggerWave, setTriggerWave] = useState(false);
  const [waveCoords, setWaveCoords] = useState({ x: 0, y: 0 });

  const handleInitBoot = (clientX: number, clientY: number, enableSound: boolean) => {
    setWaveCoords({ x: clientX, y: clientY });
    
    if (enableSound) {
      if (playSound.getMuteState()) {
        playSound.toggleMute();
      }
      // Trigger the awesome synthesized thunder & shockwave
      playSound.thunderAndShockwave();
    }
    
    // Trigger visual lightning & shockwave ripple
    setLightningFlash(true);
    setTriggerWave(true);
    
    // Transition to main site
    setTimeout(() => {
      setIsInitialized(true);
      try {
        sessionStorage.setItem('user-cyber-booted', 'true');
      } catch (e) {}
    }, 950);
  };

  const retriggerThunder = (e: React.MouseEvent) => {
    setWaveCoords({ x: e.clientX, y: e.clientY });
    if (playSound.getMuteState()) {
      playSound.toggleMute();
    }
    playSound.thunderAndShockwave();
    setLightningFlash(true);
    setTriggerWave(true);
  };
  
  // Custom states for interactive elements
  const [heroIndex, setHeroIndex] = useState(0);
  const [typewriterText, setTypewriterText] = useState('');
  const [counters, setCounters] = useState({ algorithms: 0, ports: 0, secureScore: 0 });
  const [konamiProgress, setKonamiProgress] = useState<string[]>([]);
  const [konamiActivated, setKonamiActivated] = useState(false);

  // Resume Download Simulation State
  const [isDownloading, setIsDownloading] = useState(false);

  // Project Filtering Search Query State
  const [projectSearchQuery, setProjectSearchQuery] = useState('');

  // Selected certification for holographic detailed pop-up viewer modal
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [modalTab, setModalTab] = useState<'details' | 'render'>('render');

  // Typing animation phrases
  const heroPhrases = [
    'Full Stack AI & Cybersecurity Engineer',
    'Aspiring Ethical Hacker',
    'AI Developer & Secure Architect',
    'Penetration Tester & Python Coder'
  ];

  // Konami Keys code sequence matching: Up, Up, Down, Down, Left, Right, Left, Right, b, a
  const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];

  // 1. Typing animation loop effect
  useEffect(() => {
    let textIdx = 0;
    let phraseIdx = 0;
    let isDeleting = false;
    let typingSpeed = 70;

    const tick = () => {
      const currentPhrase = heroPhrases[phraseIdx];

      if (isDeleting) {
        setTypewriterText(currentPhrase.substring(0, textIdx - 1));
        textIdx--;
        typingSpeed = 30; // speed up deleting
      } else {
        setTypewriterText(currentPhrase.substring(0, textIdx + 1));
        textIdx++;
        typingSpeed = 70; // slow down typing
      }

      // Check endpoints
      if (!isDeleting && textIdx === currentPhrase.length) {
        isDeleting = true;
        typingSpeed = 2200; // hold typewriter text at peak
      } else if (isDeleting && textIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % heroPhrases.length;
        typingSpeed = 500;
      }

      setTimeout(tick, typingSpeed);
    };

    const typeTimer = setTimeout(tick, 500);
    return () => clearTimeout(typeTimer);
  }, []);

  // 2. Animated statistics counter loops
  useEffect(() => {
    // Increment numbers on initial page load
    const interval = setInterval(() => {
      setCounters((prev) => {
        const algLimit = 120;
        const portLimit = 65535;
        const scoreLimit = 100;

        return {
          algorithms: prev.algorithms < algLimit ? prev.algorithms + 3 : algLimit,
          ports: prev.ports < portLimit ? Math.min(prev.ports + 1850, portLimit) : portLimit,
          secureScore: prev.secureScore < scoreLimit ? prev.secureScore + 2 : scoreLimit,
        };
      });
    }, 35);

    return () => clearInterval(interval);
  }, []);

  // 3. Konami Code input listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const currentKey = e.key;
      if (!currentKey) return;
      
      const nextProgress = [...konamiProgress, currentKey].slice(-10);
      setKonamiProgress(nextProgress);

      // Check if matches Konami code (must be exactly 10 keys long and match each stroke)
      const isMatch = nextProgress.length === konamiSequence.length && 
        nextProgress.every((key, idx) => {
          const seqKey = konamiSequence[idx];
          return key && seqKey && key.toLowerCase() === seqKey.toLowerCase();
        });
      
      if (isMatch) {
        setKonamiActivated(true);
        setIsMatrixActive(true);
        playSound.cyberScan();
        playSound.accessGranted();
        setTimeout(() => {
          setKonamiActivated(false);
        }, 6000);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiProgress]);

  // Section smooth travel focus handling
  const handleFocusSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Trigger subtle bio feedback ping
      playSound.click();
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const simulateResumeDownload = () => {
    if (isDownloading) return;
    setIsDownloading(true);
    playSound.cyberScan();

    setTimeout(() => {
      setIsDownloading(false);
      playSound.accessGranted();
      
      // Open direct simulation or trigger mock file buffer print out
      const pdfData = `DOSSIER DETAIL: ALAMEEN NAJEEB\n\nFull Stack AI & Cybersecurity Engineer\n\nExperience Profile:\n* MCA Post Grad - Amrita Vishwa Vidyapeetham\n* Automated Red Team Scanners Developer\n* Django, ASP.NET, PHP & SQL Security Specialist\n\nCertifications Checklist:\n- EC-Council Ethical Hacking Essential (EHE)\n- SQLi Prevention Specialist (SBT-Certified)\n- Dark Web Forensic & Cryptocurrencies Trace\n\nContact: alameennajeeb8@gmail.com\nGithub: github.com/Allu555`;
      
      const blob = new Blob([pdfData], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Alameen_Najeeb_CyberOps_CV.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1500);
  };

  return (
    <div className={`bg-slate-950 text-slate-100 min-h-screen relative overflow-x-hidden font-sans antialiased selection:bg-cyan-500/30 selection:text-white ${!isInitialized ? 'max-h-screen overflow-hidden' : ''}`} id="main-root-container">
      
      {/* Immersive High-Tech Welcome Bootloader Gate */}
      {!isInitialized && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9990] bg-slate-950 flex flex-col items-center justify-center p-6 select-none select-text overflow-hidden"
          id="welcome-gate-overlay"
        >
          {/* Subtle scanline and grid overlays */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.06)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none opacity-45"></div>
          
          {/* Glowing pulse ambient orb background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-cyan-500/[0.025] filter blur-3xl pointer-events-none" />

          {/* Core Bootloader Container */}
          <div className="w-full max-w-lg bg-[#070b13]/90 border border-cyan-500/15 p-6 sm:p-8 rounded-2xl shadow-[0_0_50px_rgba(6,182,212,0.08)] text-center relative overflow-hidden backdrop-blur-md animate-fade-in">
            
            {/* Hologram aesthetic corner ticks */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-cyan-500/40 pointer-events-none" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-cyan-500/40 pointer-events-none" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-cyan-500/40 pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-cyan-500/40 pointer-events-none" />

            {/* Sonar / Radar / Sonic wave visual animation */}
            <div className="relative w-32 h-32 mx-auto mb-6 flex items-center justify-center">
              {/* Spinning circular scanner grids */}
              <div className="absolute inset-0 rounded-full border border-cyan-500/10 animate-spin" style={{ animationDuration: '6s' }}></div>
              <div className="absolute inset-2 rounded-full border border-cyan-500/20 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}></div>
              
              {/* Acoustic Sonic / Thunder Shockwaves expanding rings */}
              <div className="absolute inset-0 rounded-full border-2 border-cyan-500/30 animate-ping" style={{ animationDuration: '2.5s' }}></div>
              <div className="absolute inset-4 rounded-full border border-cyan-500/20 animate-ping" style={{ animationDuration: '2.5s', animationDelay: '0.8s' }}></div>
              
              {/* Central secure crest */}
              <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                <Shield className="w-7 h-7 text-cyan-400 animate-pulse" />
              </div>
            </div>

            {/* Greeting System labels */}
            <div className="space-y-1.5 mb-6">
              <div className="inline-flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                <span>SYSTEM BOOTSECTOR: DECRYPT RECON</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tight text-white uppercase">
                ALAMEEN NAJEEB // RECON
              </h2>
              <p className="font-mono text-[9px] text-slate-500 uppercase tracking-widest max-w-sm mx-auto">
                SECURE MAINNET CHANNEL DECK KEYBOARD INTERACTIVE
              </p>
            </div>

            {/* Console metadata readout log */}
            <div className="p-3 bg-black/80 border border-slate-900 rounded-lg text-left font-mono text-[9px] text-slate-400 space-y-1 mb-6">
              <div className="text-cyan-400">{`> SECURE FRAMEWORK SYSTEM STATUS: STANDBY`}</div>
              <div>{`> SHOCKWAVE ACOUSTIC COGNITIVE GENERATOR: ACTIVE`}</div>
              <div className="text-emerald-400">{`> CYBER THUNDER / LIGHTNING CRACKLE: UNMUTED`}</div>
            </div>

            {/* Audio choice confirmation tag */}
            <div className="flex items-center justify-center gap-6 mb-6 text-xs text-slate-400 font-mono border-t border-b border-slate-900/60 py-3">
              <span>SOUND_SYSTEM:</span>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  defaultChecked={true} 
                  id="enable-cyber-sound-effects"
                  className="rounded bg-black border-slate-850 text-cyan-500 focus:ring-0 w-3.5 h-3.5 cursor-pointer" 
                />
                <span className="group-hover:text-cyan-400 transition-colors uppercase cursor-pointer">Unmute sound [On]</span>
              </label>
            </div>

            {/* Grand activation button */}
            <button
              onClick={(e) => {
                const enableSound = (document.getElementById('enable-cyber-sound-effects') as HTMLInputElement)?.checked ?? true;
                handleInitBoot(e.clientX, e.clientY, enableSound);
              }}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-600 to-cyan-800 hover:from-cyan-500 hover:to-cyan-700 text-white font-sans font-black text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:shadow-[0_0_35px_rgba(6,182,212,0.4)] transition-all cursor-pointer border border-cyan-400/20 flex items-center justify-center gap-2"
            >
              ⚡ ENERGIZE SYSTEM GRID
            </button>
            
          </div>
        </motion.div>
      )}

      {/* Visual high-frequency retro Cyber lightning bolt flash */}
      {lightningFlash && (
        <motion.div 
          initial={{ opacity: 0.95 }}
          animate={{ opacity: [0.95, 0.1, 0.9, 0] }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="fixed inset-0 bg-white dark:bg-cyan-200 z-[9999] pointer-events-none"
        />
      )}

      {/* Acoustic wave shockwave expanding radar ring ripple */}
      {triggerWave && (
        <motion.div
          initial={{ scale: 0.04, opacity: 0.9 }}
          animate={{ scale: 4.8, opacity: 0 }}
          transition={{ duration: 1.3, ease: "easeOut" }}
          className="fixed pointer-events-none rounded-full border-[10px] sm:border-[20px] border-cyan-500/85 shadow-[0_0_50px_rgba(6,182,212,0.6)] z-[9998]"
          style={{
            top: `${waveCoords.y - 250}px`,
            left: `${waveCoords.x - 250}px`,
            width: '500px',
            height: '500px',
            transformOrigin: 'center'
          }}
        />
      )}
      
      {/* Background Matrix digital rain Layer (Toggleable / Konami code) */}
      {isMatrixActive && (
        <MatrixRain 
          color={
            konamiActivated 
              ? '#fda4af' 
              : theme === 'neon' 
              ? '#00f0ff' 
              : theme === 'matrix' 
              ? '#22c55e' 
              : theme === 'amber' 
              ? '#f59e0b' 
              : '#f43f5e'
          } 
          speed={1.2} 
        />
      )}

      {/* Embedded High-tech Top Navbar header */}
      <Navbar 
        onTerminalToggle={() => setIsTerminalOpen(!isTerminalOpen)}
        isTerminalOpen={isTerminalOpen}
        onFocusSection={handleFocusSection}
        currentTheme={theme}
        onThemeChange={setTheme}
      />

      {/* Sound active floating indicator for Konami code verification */}
      {konamiActivated && (
        <div className="fixed top-20 right-6 z-50 px-5 py-3 border border-pink-500 bg-pink-950/80 backdrop-blur-md rounded-xl text-xs font-mono text-pink-400 flex items-center gap-2 shadow-[0_0_20px_rgba(236,72,153,0.4)] animate-bounce select-none">
          <Sparkles className="w-4 h-4 animate-spin text-pink-400" />
          <span>RECON MATRIX MODE ACTIVATION: COMPLETE</span>
        </div>
      )}

      {/* Main Core Layout */}
      <main className="pt-14 pb-20 pointer-events-auto">
        
        {/* ================= HERO DIVISION (WebGL) ================= */}
        <section 
          id="hero" 
          className="relative min-h-[92vh] flex items-center justify-center overflow-hidden border-b border-slate-900 px-6 select-none"
        >
          {/* WebGL interactive hologram background */}
          <HologramCanvas intensity={0.95} theme={theme} />

          {/* Glowing linear bottom blur mask */}
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none z-10" />

          {/* Grid line backdrop overlays */}
          <div className="absolute inset-x-0 top-0 h-full bg-slate-950/40 z-0 pointer-events-none" />

          <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 select-text">
            
            {/* Left Column: Core Credentials & Call Out Controls */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
              
              {/* Decoy Cybersecurity scanner tag */}
              <div className="mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-950/20 font-mono text-[10px] text-cyan-400 uppercase tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                <Shield className="w-3.5 h-3.5 animate-pulse" />
                <span>Zero-Trust Encrypted Workspace</span>
              </div>

              {/* Display title with embedded inline name-side profile orb */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 mb-4 select-none">
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-sans font-black tracking-tighter text-slate-100 uppercase leading-none">
                  ALAMEEN NAJEEB
                </h1>
                
                {/* Glowing high-tech name-side circular avatar orb with interactive scanner line */}
                <div className="relative shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-full border border-cyan-500/30 bg-cyan-950/30 p-0.5 overflow-hidden shadow-[0_0_15px_rgba(6,182,212,0.25)] hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.45)] transition-all duration-300 pointer-events-none">
                  <img 
                    src={profileAvatar} 
                    alt="Alameen Najeeb Name-Side Avatar" 
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating active laser line overlay */}
                  <div className="absolute inset-x-0 h-[1.5px] bg-cyan-400 shadow-[0_0_8px_#06b6d4] animate-scanner pointer-events-none"></div>
                </div>
              </div>

              {/* Simulated Typewriting Subtitle */}
              <div className="font-mono text-cyan-300 font-bold text-sm sm:text-lg tracking-wider mb-8 h-8 flex items-center justify-center lg:justify-start">
                <span>{typewriterText}</span>
                <span className="w-2.5 h-4 bg-cyan-300 ml-1.5 animate-pulse">_</span>
              </div>

              {/* High-end micro stats metrics counters */}
              <div className="grid grid-cols-3 gap-4 sm:gap-10 w-full max-w-xl mb-10 border-y border-slate-900 py-6 font-mono select-none lg:mx-0">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">
                    SECURE_METRIC:
                  </span>
                  <span className="text-lg sm:text-2xl font-black text-slate-300">
                    {counters.secureScore}%
                  </span>
                  <span className="text-[9px] text-green-400 block mt-1 font-bold uppercase">STABLE</span>
                </div>
                <div className="border-x border-slate-900/80 px-2 sm:px-6">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">
                    SCAN_CHANNELS:
                  </span>
                  <span className="text-lg sm:text-2xl font-black text-slate-300">
                    {counters.ports}
                  </span>
                  <span className="text-[9px] text-green-400 block mt-1 font-bold uppercase">ACTIVE</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">
                    ALG_MODELS:
                  </span>
                  <span className="text-lg sm:text-2xl font-black text-slate-300">
                    {counters.algorithms}+
                  </span>
                  <span className="text-[9px] text-cyan-400 block mt-1 font-bold uppercase">TRAINED</span>
                </div>
              </div>

              {/* Actions triggers */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 w-full max-w-xl select-none lg:mx-0">
                <motion.button
                  onClick={() => handleFocusSection('projects')}
                  onMouseEnter={() => playSound.hover()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-5 py-3 bg-gradient-to-r from-cyan-600 to-cyan-800 hover:from-cyan-500 hover:to-cyan-700 border border-cyan-400/20 rounded-xl text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all cursor-pointer"
                >
                  <Code className="w-4 h-4" /> _VIEW_REPOS
                </motion.button>

                <motion.a
                  href="https://www.linkedin.com/in/alameen-najeeb/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => playSound.hover()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-5 py-3 bg-blue-950/40 hover:bg-blue-900/60 border border-blue-500/35 hover:border-cyan-400 rounded-xl text-blue-400 hover:text-white font-mono text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(59,130,246,0.15)] transition-all cursor-pointer"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" /> _LINKEDIN_PROFILE
                </motion.a>
                
                <motion.button
                  onClick={simulateResumeDownload}
                  onMouseEnter={() => playSound.hover()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={isDownloading}
                  className="w-full sm:w-auto px-5 py-3 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-xl text-slate-300 font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Award className={`w-4 h-4 ${isDownloading ? 'animate-spin text-cyan-400' : ''}`} /> 
                  {isDownloading ? 'PULLING DATA...' : '_DOWNLOAD_DOSSIER'}
                </motion.button>

                <motion.button
                  onClick={() => handleFocusSection('contact')}
                  onMouseEnter={() => playSound.hover()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-5 py-3 bg-cyan-950/20 hover:bg-cyan-900/30 border border-cyan-500/20 hover:border-cyan-400 rounded-xl text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <TerminalIcon className="w-4 h-4" /> _CONTACT_ME
                </motion.button>

                {/* Spectacular Synth Shockwave & Lightning storm trigger */}
                <motion.button
                  onClick={retriggerThunder}
                  onMouseEnter={() => playSound.hover()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-5 py-3 bg-rose-950/20 hover:bg-rose-900/30 border border-rose-500/20 hover:border-rose-400 rounded-xl text-rose-400 font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  title="Trigger interactive real-time sound of high-voltage lightning electric wave and sub rumble"
                >
                  ⚡ _THUNDER_WAVE
                </motion.button>
              </div>

            </div>

            {/* Right Column: Holographic Cybernetic Profile Picture HUD Ring with scanning telemetry */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative select-none mt-10 lg:mt-0">
              <motion.div 
                animate={{ y: [0, -10, 0], rotate: [0, 1.5, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 flex items-center justify-center group cursor-pointer"
                id="hero-avatar-viewport"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Rotating Tech HUD Ring 1 - Dashed */}
                <div className="absolute inset-0 rounded-full border border-dashed border-cyan-500/20 group-hover:border-cyan-400/40 animate-spin" style={{ animationDuration: '40s' }} />
                
                {/* Rotating Tech HUD Ring 2 - Solid segments */}
                <div className="absolute inset-4 rounded-full border border-double border-cyan-500/10 border-t-cyan-500/30 border-b-cyan-500/30 animate-spin" style={{ animationDuration: '24s', animationDirection: 'reverse' }} />
                
                {/* Glowing Outer halo pulsing on hover */}
                <div className="absolute -inset-2 rounded-full bg-cyan-500/[0.02] group-hover:bg-cyan-500/[0.04] filter blur-xl transition-all duration-700 pointer-events-none" />
                <div className="absolute inset-8 rounded-full border border-slate-900 group-hover:border-cyan-500/10 transition-colors pointer-events-none" />

                {/* Primary Mask Frame containing actual high-res profile photo */}
                <div className="absolute inset-6 rounded-full overflow-hidden border-2 border-cyan-500/20 group-hover:border-cyan-400/80 shadow-[0_0_30px_rgba(6,182,212,0.1)] group-hover:shadow-[0_0_40px_rgba(6,182,212,0.25)] bg-slate-950 transition-all duration-500 flex items-center justify-center">
                  <img 
                    src={profileAvatar} 
                    alt="Alameen Najeeb Professional Cyber Avatar" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Neon active horizontal scanning sweep line overlay */}
                  <div className="absolute inset-x-0 h-1 bg-cyan-400/85 shadow-[0_0_12px_#06b6d4] animate-scanner pointer-events-none"></div>
                  
                  {/* Grid overlay for digital camera hologram vibe */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.1)_50%,rgba(0,0,0,0.2)_50%)] bg-[length:100%_4px] pointer-events-none opacity-40"></div>
                </div>

                {/* Satellite Orbiting Mini-node (active heartbeat indicator beacon) */}
                <div className="absolute top-12 right-12 w-5 h-5 rounded-full bg-slate-950 border border-green-400/80 flex items-center justify-center shadow-[0_0_10px_#22c55e] animate-pulse">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                </div>
              </motion.div>

              {/* Holographic Diagnostic Data readouts bottom labels */}
              <div className="mt-6 flex flex-col items-center">
                <div className="font-mono text-[9px] text-slate-500 tracking-widest uppercase mb-1.5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                  <span>BIOMETRIC_MATRIX_VERIFIED: LOCKED_ON</span>
                </div>
                <div className="py-1.5 px-3.5 border border-slate-900 bg-slate-950/70 rounded-lg font-mono text-[9.5px] text-green-400 flex items-center gap-2 shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
                  <span>MCA_SEC_ROOT_SYS: COMM_CHNL_APPROVED</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ================= TAB CONTROLS (Bio vs System Dashboard) ================= */}
        <section className="w-full max-w-7xl mx-auto px-6 mt-14" id="view-mode-section">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-10 select-none font-mono">
            <div>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-0.5">CHOOSE PROFILE PREVIEW MODE:</span>
              <span className="text-xs text-slate-200 uppercase font-bold tracking-wider">ENGINEER SPECIFICATION MATRIX</span>
            </div>
            
            <div className="flex items-center gap-2 self-end">
              <button
                onClick={() => { playSound.click(); setActiveTab('profile'); }}
                className={`px-4 py-2 font-mono text-[10px] font-bold tracking-wider rounded-lg border uppercase transition-all cursor-pointer ${
                  activeTab === 'profile' 
                    ? 'border-cyan-500/30 bg-cyan-950/20 text-cyan-400' 
                    : 'border-slate-900 text-slate-500 hover:text-slate-300 hover:bg-slate-950'
                }`}
              >
                _SPECIFICATION
              </button>

              <button
                onClick={() => { playSound.click(); setActiveTab('dashboard'); }}
                className={`px-4 py-2 font-mono text-[10px] font-bold tracking-wider rounded-lg border uppercase transition-all cursor-pointer ${
                  activeTab === 'dashboard'
                    ? 'border-green-500/30 bg-green-950/10 text-green-400'
                    : 'border-slate-900 text-slate-500 hover:text-slate-300 hover:bg-slate-950'
                }`}
              >
                _SYS_DASHBOARD
              </button>
            </div>
          </div>

          {activeTab === 'dashboard' ? (
            <div className="animate-fade-in">
              {/* Mounted direct system dashboard widgets */}
              <HackerDashboard />
            </div>
          ) : (
            <>
              {/* ================= DETAILED SPEECH DOSSIER CORE CARD ================= */}
              <ResumeDossier />

              {/* ================= ABOUT GRID (3D glassmorphic card) ================= */}
              <motion.section 
                id="about" 
                className="mb-24 scroll-mt-20"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch uppercase">
                  
                  {/* Biography credentials dossier card */}
                  <div className="lg:col-span-7 rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 md:p-8 flex flex-col justify-between select-none relative overflow-hidden">
                    
                    {/* Retro coordinate labels */}
                    <div className="absolute top-4 right-4 text-[9px] text-slate-600 font-mono tracking-widest">
                      REF_ID: // ALAMEEN_NAJEEB
                    </div>

                    <div>
                      <div className="mb-3 inline-flex items-center gap-1.5 text-cyan-400 pl-1">
                        <TerminalIcon className="w-4 h-4 text-cyan-400 animate-pulse" />
                        <span className="font-mono text-sm font-bold tracking-widest">DOSSIER // INTRODUCTION</span>
                      </div>
                      
                      <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tight text-slate-100 normal-case mb-4">
                        Aspiring Full Stack AI &amp; Cybersecurity Engineer
                      </h2>
                      
                      <p className="text-[12.5px] sm:text-sm text-slate-300 leading-relaxed font-sans normal-case mb-6">
                        Passionate about secure web development pipelines, computer vision research, structural AI integrations, and zero-trust deployments. Specializes in building systems with high architectural elegance and impenetrable cybersecurity filters to keep user-data safely localized.
                      </p>
                    </div>

                    {/* Integrated horizontal telemetry bar charts showing skill distribution */}
                    <div>
                      <span className="font-mono text-[9.5px] text-slate-500 tracking-wider block mb-3 pl-1">
                        _SYSTEMS_CORE_BALANCE:
                      </span>
                      
                      <div className="flex flex-col gap-3">
                        <div>
                          <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 mb-1">
                            <span>DEVELOPMENT_FLUIDITY (FULL-STACK)</span>
                            <span className="text-cyan-400">92%</span>
                          </div>
                          <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                            <div className="h-full bg-cyan-400" style={{ width: '92%' }}></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 mb-1">
                            <span>CYBER_VULNERABILITY_DEFENSIVE (PEN-TESTS)</span>
                            <span className="text-green-400">90%</span>
                          </div>
                          <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                            <div className="h-full bg-green-500" style={{ width: '90%' }}></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 mb-1">
                            <span>INTELLIGENT_LOGIC_MODELS (AI/VISION)</span>
                            <span className="text-purple-400">85%</span>
                          </div>
                          <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                            <div className="h-full bg-purple-500" style={{ width: '85%' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Profile hologram portrait decoy mock card with status metrics */}
                  <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-950 p-6 flex flex-col justify-between relative overflow-hidden select-none">
                    
                    {/* Glowing status lamp */}
                    <div className="absolute top-4 right-4 flex items-center gap-1.5 font-mono text-[8.5px] text-green-400 border border-green-500/30 bg-green-950/15 py-1 px-2 rounded-full font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping"></span>
                      SEC_STATUS: OK_STANDBY
                    </div>

                    <div className="border-b border-slate-900 pb-3 mb-5">
                      <h3 className="font-mono text-xs font-bold text-slate-300 uppercase tracking-widest pl-1 mb-0.5">
                        CORE_SPECS.LOG
                      </h3>
                      <p className="text-[9px] font-mono text-cyan-400/80 uppercase pl-1 tracking-widest">
                        System engineering identifiers &amp; biometrics
                      </p>
                    </div>

                    {/* Laser scanning avatar portrait showcase block */}
                    <div className="flex flex-col sm:flex-row items-center gap-5 mb-5 border-b border-slate-900 pb-5">
                      <div className="relative w-24 h-24 rounded-xl border-2 border-cyan-500/40 p-1 bg-cyan-950/10 shadow-[0_0_15px_rgba(6,182,212,0.2)] group overflow-hidden shrink-0">
                        <img 
                          src={profileAvatar} 
                          alt="Alameen Najeeb Cyber Avatar" 
                          className="w-full h-full object-cover rounded-lg border border-cyan-500/20 group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        {/* Glowing laser sweep layer */}
                        <div className="absolute inset-x-0 h-[3px] bg-cyan-400/80 shadow-[0_0_8px_#06b6d4] animate-scanner pointer-events-none"></div>
                        {/* Online heartbeat beacon */}
                        <div className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-slate-950 shadow-[0_0_6px_#10b981]"></div>
                      </div>
                      
                      <div className="text-center sm:text-left">
                        <span className="font-mono text-[8px] text-slate-500 uppercase tracking-widest block mb-1">
                          _USER_PROFILE_METRIC:
                        </span>
                        <h4 className="text-base font-sans font-black tracking-tight text-white uppercase mb-0.5">
                          Alameen Najeeb
                        </h4>
                        <p className="font-mono text-[9px] text-cyan-400 uppercase tracking-wider mb-2">
                          SYS_OPS / FULL STACK MCA
                        </p>
                        <div className="inline-flex items-center gap-1 px-2 py-0.5 border border-cyan-500/20 bg-cyan-950/20 rounded font-mono text-[8px] text-cyan-400">
                          <CheckCircle2 className="w-2.5 h-2.5" /> SECURE_SHA_PASSED
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center gap-3.5 font-mono text-xs text-slate-400 mb-4">
                      <div className="flex justify-between border-b border-slate-900 pb-2">
                        <span className="text-slate-500">_IDENTITY_HANDLE:</span>
                        <span className="text-slate-200 text-right">Alameen Najeeb</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-2">
                        <span className="text-slate-500">_TRAINED_DISCIPLINE:</span>
                        <span className="text-slate-200 text-right">Full Stack &amp; Sec Ops</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-2">
                        <span className="text-slate-500">_EDUC_LATITUDE:</span>
                        <span className="text-slate-200 text-right">Amrita University</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-2">
                        <span className="text-slate-500">_PRIMARY_API_KIND:</span>
                        <span className="text-slate-200 text-right">Python, PHP, Bash, SQL</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">_LOCALIZATION:</span>
                        <span className="text-cyan-400 text-right font-medium">Kerala, India</span>
                      </div>
                    </div>
  
                    {/* Integrated mini terminal feedback line */}
                    <div className="p-3 bg-[#030712] border border-slate-900 rounded font-mono text-[9px] text-[#0f0] mt-auto">
                      <span>SECURE INTEGRITY VERIFIED // SSL ROOT APPROVED</span>
                    </div>
  
                  </div>
  
                </div>

                {/* ================= VISUAL SIGNATURE ARTWORK SHOWCASE ================= */}
                <div className="mt-8 rounded-2xl border border-cyan-500/10 bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-950 p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 select-none relative overflow-hidden">
                  {/* Glowing background effects */}
                  <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-cyan-500/[0.03] filter blur-3xl pointer-events-none" />
                  <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-slate-500/[0.02] filter blur-3xl pointer-events-none" />

                  {/* Frame container for official avatar */}
                  <div className="relative shrink-0 w-full max-w-[280px] sm:max-w-[300px] aspect-[3/4] rounded-xl border border-cyan-500/15 p-1.5 bg-[#121218] shadow-[0_0_30px_rgba(6,182,212,0.06)] overflow-hidden group">
                    <img 
                      src={profileAvatar} 
                      alt="Alameen Najeeb Clean Official Photo" 
                      className="w-full h-full object-cover rounded-lg group-hover:scale-[1.03] transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Frame aesthetic corners (Outside the image frame border) */}
                    <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-cyan-400/30 pointer-events-none"></div>
                    <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-cyan-400/30 pointer-events-none"></div>
                    <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-cyan-400/30 pointer-events-none"></div>
                    <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-cyan-400/30 pointer-events-none"></div>
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <div className="mb-3 inline-flex items-center gap-1.5 text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span className="font-mono text-[9px] font-bold tracking-widest uppercase">Verified Identity</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-sans font-black tracking-tight text-slate-100 uppercase mb-3 leading-none">
                      ALAMEEN NAJEEB // PRINCIPAL_ID
                    </h3>

                    <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed font-sans normal-case mb-4 max-w-xl">
                      The official primary profile photograph of Alameen Najeeb. This verified headshot serves as his principal cryptographic credential and digital identity mark across all defensive architectures, secure terminal channels, and professional mainnets. Kept in pristine high-fidelity and standard natural lighting with no synthetic overlays or digital face modifications.
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 font-mono text-[10px] text-slate-400 mt-4">
                      <div className="p-2 sm:p-3 bg-[#020617] border border-slate-900 rounded flex flex-col justify-between">
                        <span className="text-slate-500 block mb-1">_PORTRAIT_STYLE:</span>
                        <span className="text-cyan-400 font-bold">Official Profile</span>
                      </div>
                      <div className="p-2 sm:p-3 bg-[#020617] border border-slate-900 rounded flex flex-col justify-between">
                        <span className="text-slate-500 block mb-1">_VERIFICATION:</span>
                        <span className="text-emerald-400 font-bold">Authentic Portrait</span>
                      </div>
                      <div className="col-span-2 sm:col-span-1 p-2 sm:p-3 bg-[#020617] border border-slate-900 rounded flex flex-col justify-between">
                        <span className="text-slate-500 block mb-1">_SECURITY_STATUS:</span>
                        <span className="text-cyan-400 font-bold">Active Principal</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* ================= CYBERNETIC KALI DRAGON SECURE MODULE ================= */}
              <motion.section 
                id="cyber-dragon" 
                className="mb-24 scroll-mt-20"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <div className="border-b border-slate-900 pb-3 mb-10 flex flex-col sm:flex-row sm:items-baseline justify-between select-none">
                  <div>
                    <span className="font-mono text-[9px] text-cyan-400/80 uppercase tracking-widest block mb-0.5">_OFFENSIVE_SYSTEMS_OVERVIEW</span>
                    <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-100 tracking-tight uppercase">
                      KALI CYBER DRAGON CORE
                    </h2>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-1 sm:mt-0">
                    INTERACTIVE SOUND &amp; TACTICAL LIGHTNING TELEMETRY
                  </span>
                </div>

                <KaliDragon theme={theme} retriggerThunder={retriggerThunder} />
              </motion.section>

              {/* ================= TECH STACK SECTION (3D universe tag cloud) ================= */}
              <motion.section 
                id="skills" 
                className="mb-24 scroll-mt-20"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <div className="border-b border-slate-900 pb-3 mb-10 flex flex-col sm:flex-row sm:items-baseline justify-between select-none">
                  <div>
                    <span className="font-mono text-[9px] text-cyan-400/80 uppercase tracking-widest block mb-0.5">_ORBITING WORLD DATABASE</span>
                    <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-100 tracking-tight uppercase">
                      3D TECH STACK UNIVERSE
                    </h2>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-1 sm:mt-0">
                    DRAG THE SPHERE / CLICK TAGS FOR EXPLOSIONS
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Column Description */}
                  <div className="lg:col-span-5 flex flex-col justify-center select-none">
                    <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest block mb-1">
                      SKILLS_ORBITAL_TELEMETRY:
                    </span>
                    <p className="text-[13px] text-slate-300 leading-relaxed font-sans normal-case mb-6">
                      Alameen operates across a robust, multi-layered set of development stacks and cybersecurity utilities. Hovering dynamically over tags highlight their primary sector and category mappings: Linux scripts, database security layers, and web controllers.
                    </p>

                    <div className="flex flex-col gap-4">
                      {DETAILED_SKILLS.map((set, idx) => (
                        <div key={idx} className="p-4 bg-slate-950 border border-slate-900 rounded-xl">
                          <span className="font-mono text-[10px] font-bold text-slate-300 tracking-widest block mb-2 uppercase">
                            _0{idx + 1}_{set.title}:
                          </span>
                          
                          <div className="flex flex-wrap gap-1.5">
                            {set.skills.map((s, sIdx) => (
                              <span 
                                key={sIdx} 
                                className="font-mono text-[9px] text-slate-400 px-2.5 py-1 rounded bg-slate-900 border border-slate-800"
                              >
                                {s.name} ({s.level}%)
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Custom 3D sphere Canvas tag cloud */}
                  <div className="lg:col-span-7 flex items-center justify-center relative">
                    {/* Glowing particle container blur behind */}
                    <div className="absolute inset-0 w-80 h-80 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none self-center justify-self-center"></div>
                    <SkillsUniverse />
                  </div>

                </div>
              </motion.section>

              {/* ================= PROJECTS SECTION (3D tilt cards) ================= */}
              <motion.section 
                id="projects" 
                className="mb-24 scroll-mt-20"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <div className="border-b border-slate-900 pb-4 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 select-none">
                  <div>
                    <span className="font-mono text-[9px] text-cyan-400/80 uppercase tracking-widest block mb-0.5">_RECON_REPOSITORIES_INTEGRATED</span>
                    <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-100 tracking-tight uppercase">
                      FEATURED REPOS &amp; PROJECTS
                    </h2>
                  </div>
                  
                  {/* Real-time search controller */}
                  <div className="relative w-full md:w-80 font-mono">
                    <input 
                      type="text"
                      value={projectSearchQuery}
                      onChange={(e) => {
                        setProjectSearchQuery(e.target.value);
                        playSound.hover();
                      }}
                      className="w-full bg-[#020617] border border-slate-850 rounded-lg py-2.5 pl-3.5 pr-16 text-xs text-slate-200 placeholder:text-slate-600 focus:border-cyan-500/75 focus:outline-none focus:ring-1 focus:ring-cyan-500/10 transition-all placeholder:uppercase"
                      placeholder="_QUERY_RECON_REPOS..."
                    />
                    {projectSearchQuery ? (
                      <button 
                        onClick={() => { setProjectSearchQuery(''); playSound.click(); }}
                        className="absolute right-3.5 top-2.5 text-[9px] text-rose-500 hover:text-rose-400 cursor-pointer font-bold uppercase border-none bg-transparent"
                      >
                        [RESET]
                      </button>
                    ) : (
                      <span className="absolute right-3.5 top-2.5 text-[9px] text-slate-600 font-bold tracking-widest uppercase">
                        _FLT
                      </span>
                    )}
                  </div>
                </div>

                {PROJECTS_DATA.filter((proj) => {
                  const query = (projectSearchQuery || '').toLowerCase().trim();
                  if (!query) return true;
                  return (
                    (proj.title && proj.title.toLowerCase().includes(query)) ||
                    (proj.tech && proj.tech.some(t => t && t.toLowerCase().includes(query))) ||
                    (proj.subtitle && proj.subtitle.toLowerCase().includes(query)) ||
                    (proj.description && proj.description.toLowerCase().includes(query))
                  );
                }).length === 0 ? (
                  <div className="p-10 border border-dashed border-slate-900 bg-slate-950/20 rounded-2xl flex flex-col items-center justify-center text-center font-mono py-14">
                    <span className="text-amber-500 text-sm mb-2 font-bold uppercase tracking-widest">⚠ WARNING: RECON INDEX EMPTIED</span>
                    <p className="text-slate-500 text-[11px] max-w-md uppercase">No repositories or micro-systems matched your terminal search query '{projectSearchQuery}'. Try broadening your parameters.</p>
                    <button 
                      onClick={() => { setProjectSearchQuery(''); playSound.click(); }}
                      className="mt-5 px-4 py-2 border border-slate-800 bg-slate-950 hover:bg-slate-900 rounded text-cyan-400 text-[10px] font-bold uppercase transition-all cursor-pointer"
                    >
                      _RESET_RECON_INDEX
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch object-contain">
                    {PROJECTS_DATA.filter((proj) => {
                      const query = (projectSearchQuery || '').toLowerCase().trim();
                      if (!query) return true;
                      return (
                        (proj.title && proj.title.toLowerCase().includes(query)) ||
                        (proj.tech && proj.tech.some(t => t && t.toLowerCase().includes(query))) ||
                        (proj.subtitle && proj.subtitle.toLowerCase().includes(query)) ||
                        (proj.description && proj.description.toLowerCase().includes(query))
                      );
                    }).map((proj, idx) => (
                      <motion.div
                        key={proj.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.5, delay: Math.min(idx * 0.1, 0.4), ease: "easeOut" }}
                        className="h-full"
                      >
                        <ProjectCard project={proj} />
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.section>

              {/* ================= CERTIFICATIONS TIMELINE ================= */}
              <motion.section 
                id="certifications" 
                className="mb-24 scroll-mt-20"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <div className="border-b border-slate-900 pb-3 mb-10 select-none">
                  <span className="font-mono text-[9px] text-cyan-400/80 uppercase tracking-widest block mb-0.5">_VULNERABILITY_CERTIFIED_CHANNELS</span>
                  <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-100 tracking-tight uppercase">
                    CYBERSECURITY CERTIFICATIONS
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 select-none">
                  {CERTIFICATIONS_DATA.map((cert, index) => (
                    <div 
                      key={index}
                      onClick={() => {
                        playSound.click();
                        setSelectedCert(cert);
                      }}
                      onMouseEnter={() => playSound.hover()}
                      className="p-5 rounded-xl border border-slate-800/80 bg-slate-950/40 backdrop-blur-md flex flex-col justify-between hover:border-cyan-500/40 hover:bg-cyan-950/5 hover:shadow-[0_0_20px_rgba(6,182,212,0.08)] transition-all cursor-pointer group relative overflow-hidden"
                      title="Click to view verified cryptographic certification details"
                    >
                      {/* Decorative sidebar badge indicator */}
                      <div className={`absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b ${
                        cert.glowColor === 'cyan' ? 'from-cyan-500 to-transparent' :
                        cert.glowColor === 'purple' ? 'from-purple-500 to-transparent' :
                        'from-green-500 to-transparent'
                      }`} />

                      <div>
                        <div className="flex items-center justify-between font-mono text-[9px] text-slate-500 mb-2">
                          <span>ISSUER: {cert.issuer.toUpperCase()}</span>
                          <span className="text-slate-600">{cert.year}</span>
                        </div>
                        <h3 className="text-[13.5px] font-sans font-semibold text-slate-200 tracking-tight group-hover:text-cyan-400 transition-colors normal-case leading-snug">
                          {cert.title}
                        </h3>
                      </div>

                      {/* Decoy badge logo */}
                      <div className="mt-4 pt-4 border-t border-slate-900/60 flex items-center justify-between font-mono text-[9px] text-slate-500 transition-colors group-hover:text-cyan-300">
                        <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
                          <Award className="w-3.5 h-3.5 text-cyan-500 group-hover:rotate-12 transition-transform" /> _VIEW_CREDENTIAL
                        </span>
                        <span className="text-slate-700 font-bold group-hover:text-cyan-500/50 transition-colors">DECRYPT_SHA256</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* ================= EXPERIENCE / EDUCATION TIMELINE ================= */}
              <motion.section 
                id="timeline" 
                className="mb-24 scroll-mt-20"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <div className="border-b border-slate-900 pb-3 mb-10 select-none">
                  <span className="font-mono text-[9px] text-cyan-400/80 uppercase tracking-widest block mb-0.5">_DOSSIER_TIMELINE_LOGS</span>
                  <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-100 tracking-tight uppercase">
                    EDUCATION &amp; TIMELINE
                  </h2>
                </div>

                <div className="relative border-l border-slate-800 pl-6 ml-4 space-y-8 select-text">
                  {TIMELINE_DATA.map((event, index) => (
                    <div 
                      key={index} 
                      className="relative group scroll-mt-10"
                      onMouseEnter={() => playSound.hover()}
                    >
                      
                      {/* Interactive timing line point */}
                      <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-cyan-500/80 group-hover:bg-cyan-400 group-hover:scale-110 shadow-[0_0_10px_rgba(6,182,212,0.1)] transition-transform duration-300" />

                      <div className="p-5 rounded-2xl border border-slate-850 bg-slate-950/20 backdrop-blur-md shadow-sm">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                          <span className="font-mono text-xs font-bold text-cyan-400 tracking-wider">
                            {event.period}
                          </span>
                          <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-1 sm:mt-0">
                            {event.institution}
                          </span>
                        </div>

                        <h3 className="text-base font-sans font-semibold tracking-tight text-slate-100 mb-1">
                          {event.title}
                        </h3>
                        <p className="text-[12px] text-slate-400 leading-relaxed font-sans mb-3 font-medium">
                          {event.description}
                        </p>

                        {event.details && event.details.length > 0 && (
                          <div className="flex flex-col gap-1.5 pl-1.5 border-l border-slate-800 mt-2">
                            {event.details.map((detail, dIdx) => (
                              <div key={dIdx} className="flex items-center gap-2 font-mono text-[10px] text-slate-500">
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80"></span>
                                <span>{detail}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                    </div>
                  ))}
                </div>
              </motion.section>

              {/* ================= CONTACT DIVISION ================= */}
              <motion.section 
                id="contact" 
                className="scroll-mt-20"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <div className="border-b border-slate-900 pb-3 mb-10 select-none">
                  <span className="font-mono text-[9px] text-cyan-400/80 uppercase tracking-widest block mb-0.5">_HANDSHAKE_ESTABLISH_SESSION</span>
                  <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-100 tracking-tight uppercase">
                    CONNECT SECURE TUNNEL
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-8">
                  {/* Floating 3D Contact packet form */}
                  <ContactForm />
                </div>
              </motion.section>
            </>
          )}
        </section>

      </main>

      {/* ================= EASTER EGG INTRUDERS LOGS / FLOATING TERMINAL ================= */}
      {isTerminalOpen && (
        <HackerTerminal 
          onClose={() => setIsTerminalOpen(false)}
          onToggleMatrix={() => setIsMatrixActive(!isMatrixActive)}
          isMatrixActive={isMatrixActive}
        />
      )}

      {/* ================= HOLOGRAPHIC CERTIFICATION VIEWER MODAL ================= */}
      {selectedCert && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 select-text">
          <div 
            className="w-full max-w-2xl bg-slate-950 border-2 border-cyan-500/40 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.25)] relative"
            id="cert-details-modal"
          >
            {/* Holographic scanner active bar */}
            <div className="absolute inset-x-0 h-[1.5px] bg-cyan-400 shadow-[0_0_12px_#06b6d4] animate-scanner pointer-events-none"></div>

            {/* Neon scanner grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.06)_50%,rgba(0,0,0,0.12)_50%)] bg-[length:100%_4px] pointer-events-none"></div>

            {/* Header */}
            <div className="p-6 border-b border-slate-900 bg-cyan-950/20 flex items-center justify-between relative">
              <div className="flex items-center gap-3">
                <Award className={`w-8 h-8 ${
                  selectedCert.glowColor === 'cyan' ? 'text-cyan-400' :
                  selectedCert.glowColor === 'purple' ? 'text-purple-400' :
                  selectedCert.glowColor === 'green' ? 'text-green-400' :
                  'text-blue-400'
                }`} />
                <div>
                  <h4 className="font-mono text-[9px] text-cyan-400 font-bold uppercase tracking-widest leading-none mb-1">
                    MCA_SECURE_ROOT://CREDENTIAL_VERIFIER
                  </h4>
                  <h3 className="text-lg sm:text-xl font-sans font-black text-slate-100 uppercase tracking-tight">
                    {selectedCert.title}
                  </h3>
                </div>
              </div>
              
              <button
                onClick={() => {
                  playSound.click();
                  setSelectedCert(null);
                }}
                className="w-8 h-8 rounded-full border border-slate-900 hover:border-cyan-400/40 bg-slate-950 hover:bg-cyan-950/20 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-all cursor-pointer"
                title="Close decryption terminal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* TAB SELECTOR HEADER */}
            <div className="flex border-b border-slate-900/60 bg-slate-950/30 p-1">
              <button
                onClick={() => {
                  playSound.click();
                  setModalTab('render');
                }}
                className={`flex-1 py-2 text-center font-mono text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                  modalTab === 'render' 
                    ? 'text-cyan-400 border-b-2 border-cyan-500 bg-cyan-950/10' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                [ _VISUAL_CERTIFICATE_PREVIEW ]
              </button>
              <button
                onClick={() => {
                  playSound.click();
                  setModalTab('details');
                }}
                className={`flex-1 py-2 text-center font-mono text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                  modalTab === 'details' 
                    ? 'text-cyan-400 border-b-2 border-cyan-500 bg-cyan-950/10' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                [ _TECHNICAL_META_DECRYPT ]
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 relative max-h-[70vh] overflow-y-auto">
              
              {modalTab === 'details' ? (
                <>
                  {/* Telemetry log trace */}
                  <div className="p-4 rounded-lg bg-slate-900/30 border border-slate-900 font-mono text-[10px] text-slate-400 space-y-1.5 selection:bg-cyan-500/10">
                    <div className="text-cyan-400 font-bold">{"> DEC_TUNNEL STATUS: SECURE_LINK_ACCEPTED"}</div>
                    <div>{"> signature: "}<span className="text-slate-500">SHA-256:{selectedCert.credentialId || 'PENDING'}</span></div>
                    <div>{"> certificate_subject: "}<span className="text-slate-300">{(selectedCert.recipient || 'ALAMEEN NAJEEB').toUpperCase()}</span></div>
                    <div className="flex items-center gap-1.5">
                      {"> status: "}
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-green-950/40 border border-green-500/20 text-[8.5px] text-green-400 font-bold font-mono">
                        <span className="w-1 h-1 rounded-full bg-green-400 animate-ping" />
                        ONLINE_VERIFIED
                      </span>
                    </div>
                  </div>

                  {/* Grid Metadata */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-3.5 border border-slate-900/80 bg-slate-950/60 rounded-xl">
                      <span className="font-mono text-[8.5px] text-slate-500 block uppercase mb-1">AUTHORITY_ISSUER:</span>
                      <span className="font-sans text-[13px] font-bold text-slate-200">{selectedCert.issuer}</span>
                    </div>
                    <div className="p-3.5 border border-slate-900/80 bg-slate-950/60 rounded-xl">
                      <span className="font-mono text-[8.5px] text-slate-500 block uppercase mb-1">YEAR_CONFERRED:</span>
                      <span className="font-sans text-[13px] font-bold text-slate-200">{selectedCert.year} (ACTIVE)</span>
                    </div>
                    <div className="p-3.5 border border-slate-900/80 bg-slate-950/60 rounded-xl sm:col-span-2">
                      <span className="font-mono text-[8.5px] text-slate-500 block uppercase mb-1">CREDENTIAL_LICENSE:</span>
                      <span className="font-mono text-xs text-cyan-400 font-bold selection:bg-cyan-500/10">{selectedCert.credentialId || 'PENDING://REG_DB'}</span>
                    </div>
                  </div>

                  {/* Summary Description */}
                  {selectedCert.description && (
                    <div>
                      <span className="font-mono text-[8.5px] text-slate-500 block uppercase mb-1.5">CONFERRED_SYNOPSIS:</span>
                      <p className="text-[12.5px] leading-relaxed text-slate-300 font-sans text-justify">
                        {selectedCert.description}
                      </p>
                    </div>
                  )}

                  {/* Tested Syllabus/Skills Pills */}
                  {selectedCert.skillsTested && selectedCert.skillsTested.length > 0 && (
                    <div>
                      <span className="font-mono text-[8.5px] text-slate-500 block uppercase mb-2">VERIFIED_EXAM_TOPICS_CLEARED:</span>
                      <div className="flex flex-wrap gap-2">
                        {selectedCert.skillsTested.map((tech, idx) => (
                          <span 
                            key={idx}
                            className="px-2.5 py-1 rounded-md bg-slate-900/40 border border-slate-800/80 text-[10px] text-slate-300 font-mono"
                          >
                            :: {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full relative py-1">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-purple-500/10 to-green-500/20 blur opacity-40 pointer-events-none"></div>
                  
                  <div className="relative z-10">
                    {/* TRYHACKME CUSTOM DECORATIVE TEMPLATE */}
                    {(selectedCert.certType === 'thm_2024' || selectedCert.certType === 'thm_2025') && (
                      <div className="bg-[#0b101c] border border-cyan-500/25 rounded-2xl p-5 sm:p-8 text-center text-slate-100 flex flex-col justify-between min-h-[410px] relative overflow-hidden select-text shadow-[inset_0_0_30px_rgba(0,0,0,0.8)]">
                        {/* TryHackMe Cloud Logo representation */}
                        <div className="flex flex-col items-center mb-1 relative z-10">
                          <div className="relative w-12 h-8 flex items-center justify-center">
                            <svg className="w-10 h-10 text-cyan-400 drop-shadow-[0_0_8px_#06b6d4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
                              <text x="6" y="15" fill="currentColor" stroke="none" className="font-mono text-[4px] font-extrabold font-sans">1010</text>
                            </svg>
                          </div>
                          <span className="font-mono text-[10px] tracking-widest text-[#22c55e] font-extrabold mt-1">TryHackMe</span>
                        </div>

                        <div className="relative z-10 py-1">
                          <h3 className={`font-mono text-[11px] font-black tracking-[0.25em] ${
                            selectedCert.certType === 'thm_2024' ? 'text-[#8ae012]' : 'text-cyan-400'
                          } uppercase`}>
                            CERTIFICATE OF COMPLETION
                          </h3>
                          <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent mx-auto mt-1 mb-4" />
                          
                          <p className="font-mono text-[8px] text-slate-500 uppercase tracking-widest">TO ACKNOWLEDGE THAT</p>
                          <h4 className="text-2xl sm:text-3xl font-sans font-black text-slate-100 tracking-tight italic my-1.5 py-0.5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                            {selectedCert.recipient || 'Alameen najeeb'}
                          </h4>
                          <p className={`font-mono text-[9px] font-bold ${
                            selectedCert.certType === 'thm_2024' ? 'text-[#8ae012]' : 'text-cyan-300'
                          } uppercase tracking-wider mb-4`}>
                            {selectedCert.specialText || 'has completed 24 cyber security challenges'}
                          </p>

                          {/* Inner container description wrapper */}
                          <div className={`p-4 rounded-xl border max-w-md mx-auto ${
                            selectedCert.certType === 'thm_2024' 
                              ? 'bg-emerald-950/10 border-emerald-500/20' 
                              : 'bg-cyan-950/10 border-cyan-500/20'
                          }`}>
                            <h5 className="font-sans text-[12.5px] text-slate-100 font-black mb-1 uppercase tracking-tight">
                              {selectedCert.title}
                            </h5>
                            <p className="text-[10px] leading-relaxed text-slate-400 max-w-sm mx-auto">
                              Proven understanding of cyber security fundamentals. Has shown consistency, tenacity &amp; continuous learning.
                            </p>
                          </div>
                        </div>

                        {/* Signatures & Footer Section */}
                        <div className="grid grid-cols-3 gap-2 items-end pt-5 border-t border-slate-900/80 text-[8px] font-mono text-slate-500 max-w-xl mx-auto w-full mt-4 relative z-10">
                          <div className="text-left space-y-1">
                            <span className="block text-slate-600 font-bold">AUTHORITY:</span>
                            <span className="block text-slate-400 font-sans font-bold leading-none">{selectedCert.issuer}</span>
                            <span className="block text-slate-500 leading-none">{selectedCert.date}</span>
                          </div>

                          <div className="flex flex-col items-center">
                            <div className="h-5 flex items-center justify-center font-serif text-[12px] text-cyan-400/80 italic font-medium">
                              Ashu Savani
                            </div>
                            <div className="w-16 h-[1px] bg-slate-800" />
                            <span className="text-[7.5px] text-slate-600 mt-1 uppercase font-semibold">Ashu Savani, CTO</span>
                          </div>

                          <div className="flex flex-col items-center">
                            <div className="h-5 flex items-center justify-center font-serif text-[12px] text-cyan-400/80 italic font-medium">
                              Ben Spring
                            </div>
                            <div className="w-16 h-[1px] bg-slate-800" />
                            <span className="text-[7.5px] text-slate-600 mt-1 uppercase font-mono font-semibold">Ben Spring, CEO</span>
                          </div>

                          <div className="col-span-3 text-center pt-2.5 text-[7.5px] text-slate-600 block uppercase tracking-wider font-mono">
                            VERIFICATION REF: <span className="font-bold text-cyan-400 select-all">{selectedCert.credentialId}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* EC-COUNCIL ACHIEVEMENT CUSTOM TEMPLATE */}
                    {selectedCert.certType === 'ecc_achievement' && (
                      <div className="bg-slate-50 border-4 border-slate-200 rounded-2xl p-5 sm:p-8 text-neutral-950 min-h-[415px] relative overflow-hidden select-text text-center flex flex-col justify-between shadow-lg">
                        {/* Elegant Angular Abstract EC-Council corner blocks */}
                        <div className="absolute top-0 left-0 w-24 h-24 bg-[#da251d] transform -translate-x-12 -translate-y-12 rotate-45 opacity-90 pointer-events-none"></div>
                        <div className="absolute top-0 left-0 w-28 h-28 border border-neutral-300 transform -translate-x-12 -translate-y-12 rotate-45 pointer-events-none"></div>
                        <div className="absolute bottom-[-20px] left-[-30px] w-24 h-16 bg-neutral-800 rotate-12 transform pointer-events-none"></div>
                        <div className="absolute bottom-[-10px] left-[-20px] w-16 h-12 bg-[#da251d] rotate-45 transform pointer-events-none"></div>

                        {/* Top Header Row */}
                        <div className="flex justify-between items-start relative z-10 w-full mb-1">
                          <Award className="w-8 h-8 text-[#da251d]" />
                          <span className="font-sans font-black text-[13px] tracking-tight uppercase text-[#da251d] font-semibold">
                            EC-Council
                          </span>
                        </div>

                        {/* Title Graphic Banner */}
                        <div className="relative my-2 z-10">
                          <div className="absolute inset-x-0 inset-y-0.5 bg-neutral-800 skew-x-[-12deg] z-0 shadow-md"></div>
                          <h3 className="relative z-10 text-[11px] sm:text-xs font-sans font-black tracking-[0.2em] text-white py-1.5 uppercase leading-none">
                            CERTIFICATE OF ACHIEVEMENT
                          </h3>
                        </div>

                        {/* Recipient message */}
                        <div className="relative z-10 my-1">
                          <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-sans font-semibold">This is to certify that</p>
                          <h4 className="text-3xl sm:text-4xl text-[#da251d] font-serif font-bold italic tracking-wide drop-shadow-sm leading-tight my-1 underline decoration-neutral-300">
                            {selectedCert.recipient || 'Alameen'}
                          </h4>
                          <p className="text-[9px] text-neutral-500 uppercase tracking-widest font-sans font-bold my-1">
                            Has attended and successfully completed the course
                          </p>
                          
                          <div className="my-2 border-y border-neutral-200 py-2.5 bg-neutral-100/30">
                            <h5 className="font-sans text-sm sm:text-base text-neutral-800 font-extrabold uppercase tracking-tight max-w-sm mx-auto leading-tight">
                              {selectedCert.title}
                            </h5>
                          </div>
                        </div>

                        {/* Signatory Grid Row */}
                        <div className="grid grid-cols-3 gap-2 items-end pt-4 border-t border-neutral-200 text-[8.5px] font-mono text-neutral-500 relative z-10 pointer-events-auto">
                          <div className="text-left font-mono">
                            <span className="block text-[#da251d] font-bold text-[7.5px] uppercase">Certificate Number:</span>
                            <span className="block text-neutral-800 font-bold select-all">{selectedCert.credentialId || '281405'}</span>
                          </div>

                          <div className="flex flex-col items-center">
                            <div className="h-6 flex items-center justify-center font-serif text-[17px] text-[#da251d] font-bold italic">
                              Jay Bavisi
                            </div>
                            <div className="w-16 h-[1px] bg-neutral-300" />
                            <span className="text-[7.5px] text-neutral-600 mt-1 uppercase font-sans font-bold block">Jay Bavisi, President</span>
                          </div>

                          <div className="text-right font-mono">
                            <span className="block text-[#da251d] font-bold text-[7.5px] uppercase">Date:</span>
                            <span className="block text-neutral-800 font-bold">{selectedCert.date || '03rd Jan 2024'}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* OFFENSO HACKERS ACADEMY CUSTOM TEMPLATE */}
                    {selectedCert.certType === 'offenso' && (
                      <div className="bg-[#0c0f17] border border-green-500/25 rounded-2xl p-5 sm:p-8 text-neutral-300 min-h-[415px] relative overflow-hidden select-text flex flex-col justify-between shadow-2xl text-center">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.04)_0%,transparent_70%)] pointer-events-none"></div>
                        <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-green-500/40"></div>
                        <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-green-500/40"></div>
                        <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-green-500/40"></div>
                        <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-green-500/40"></div>

                        {/* Top Header banner */}
                        <div className="bg-neutral-900/60 border border-neutral-800 rounded-lg py-1.5 px-4 flex justify-between items-center text-left mb-2 relative z-10 font-mono">
                          <div>
                            <span className="block text-[8px] font-mono text-green-500 tracking-wider font-extrabold">OFFENSO_LOGISTICS_KEY</span>
                            <span className="block text-[10px] font-bold tracking-widest text-[#22c55e]">CERTIFICATE</span>
                          </div>
                          <span className="text-[8px] text-slate-500 bg-black px-1.5 py-0.5 rounded border border-neutral-800">OF_COMPLETION</span>
                        </div>

                        {/* Center award details */}
                        <div className="my-1 py-1 relative z-10 font-sans">
                          <p className="text-[8.5px] font-mono text-slate-500 uppercase tracking-widest mb-1.5 font-bold">This certificate is proudly presented to</p>
                          <h4 className="text-2xl sm:text-3xl font-sans font-black text-slate-100 tracking-tight normal-case underline decoration-green-500/40 my-1 py-0.5">
                            {selectedCert.recipient || 'ALAMEEN NAJEEB'}
                          </h4>
                          
                          <div className="max-w-md mx-auto my-3 border border-neutral-800 bg-neutral-950/40 p-3.5 rounded-xl text-center">
                            <span className="block text-[8.5px] font-mono text-slate-500 uppercase tracking-widest leading-none mb-1 font-bold">COURSE_COMPLETED:</span>
                            <h5 className="font-sans text-xs sm:text-sm font-extrabold text-green-400 uppercase tracking-tight mb-2 leading-none">
                              {selectedCert.title}
                            </h5>
                            <p className="text-[9.5px] leading-relaxed text-slate-400 font-sans text-justify sm:text-center">
                              You have successfully completed the Introduction to Ethical Hacking certification course and are now one step closer to becoming a proficient ethical hacker.
                            </p>
                          </div>
                        </div>

                        {/* Lower layout footer */}
                        <div className="grid grid-cols-2 gap-4 items-end pt-4 border-t border-neutral-900 text-left font-mono text-[8.5px] text-slate-500 relative z-10 pointer-events-auto">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                              <span className="font-bold text-slate-400 uppercase">offenso Hackers Academy</span>
                            </div>
                            <div>ISSUED_ON: <span className="text-slate-300 font-bold">{selectedCert.date}</span></div>
                            <div>STATUS: <span className="text-green-400 font-bold">VERIFIED_MEMBERS_CORE</span></div>
                          </div>

                          <div className="text-right flex flex-col items-end">
                            <div className="h-6 flex items-center justify-end font-serif text-[13.5px] text-green-400 italic font-semibold">
                              Farhan Bin Fazil
                            </div>
                            <div className="w-24 h-[1px] bg-neutral-800" />
                            <span className="text-[7.5px] text-slate-400 mt-1 uppercase font-bold block">Farhan Bin Fazil, Advisory Board</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* REDTEAM360 CUSTOM DECORATIVE TEMPLATE */}
                    {selectedCert.certType === 'redteam360' && (
                      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 text-slate-900 min-h-[415px] relative overflow-hidden select-text flex flex-col justify-between shadow-xl text-center">
                        {/* Red geometric block accents at bottom left */}
                        <div className="absolute bottom-0 left-0 w-32 h-6 bg-red-600 transform -skew-x-12 origin-bottom-left pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-36 h-3 bg-slate-900 transform -skew-x-12 origin-bottom-left -translate-y-6 pointer-events-none"></div>

                        {/* Top Brand Logo representation */}
                        <div className="flex flex-col items-center mb-2 relative z-10">
                          <div className="font-sans font-black text-base tracking-widest text-slate-950 flex items-center gap-1">
                            REDTEAM <span className="text-red-500 font-extrabold">360</span>
                          </div>
                          <span className="font-mono text-[6.5px] text-slate-500 tracking-widest uppercase font-bold -mt-0.5 leading-none">
                            AMALGAMATING CYBERSECURITY EDUCATION
                          </span>
                        </div>

                        <div className="relative z-10">
                          <h3 className="font-serif text-md sm:text-lg font-black tracking-wide text-neutral-800 font-bold mb-1">
                            Certificate of Course Completion
                          </h3>
                          <div className="w-16 h-[1.5px] bg-red-600 mx-auto mb-4" />

                          <p className="text-[9.5px] text-slate-500 uppercase tracking-widest mb-1 font-sans font-bold">This Certificate is Awarded to</p>
                          <h4 className="text-2.5xl sm:text-3xl font-sans font-black text-slate-950 my-1 py-0.5 leading-none">
                            {selectedCert.recipient || 'Alameen Najeeb'}
                          </h4>
                          <p className="text-[9px] text-slate-500 uppercase tracking-widest max-w-sm mx-auto my-1 leading-snug">
                            is hereby awarded this certificate for the successful completion of the course
                          </p>
                          <h5 className="font-sans text-xs sm:text-[13px] font-extrabold text-red-600 uppercase tracking-tight py-1 inline-block bg-slate-50 px-3 rounded border border-slate-200">
                            '{selectedCert.title || 'Ethical Hacking Associate'}'
                          </h5>
                        </div>

                        {/* Signatures & Footer Section */}
                        <div className="grid grid-cols-2 gap-4 items-end pt-5 border-t border-slate-200 text-[8.5px] font-mono text-slate-500 text-left relative z-10 pointer-events-auto">
                          <div>
                            <span className="block text-slate-400 font-bold text-[7.5px] uppercase font-mono">CONFERRED_DATE:</span>
                            <span className="block text-slate-800 font-bold font-sans">{selectedCert.date}</span>
                            <span className="block text-slate-400 text-[7px] font-mono">REF: {selectedCert.credentialId}</span>
                          </div>

                          <div className="flex flex-col items-end text-right">
                            <div className="h-6 flex items-center justify-end font-serif text-[15px] text-slate-800 italic font-bold">
                              Jaizal Ali
                            </div>
                            <div className="w-24 h-[1px] bg-slate-300" />
                            <span className="text-[7.5px] text-slate-600 mt-1 uppercase font-sans font-bold">Jaizal Ali, Founder &amp; Director</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>

            {/* Footer containing trigger CTAs */}
            <div className="p-6 border-t border-slate-900 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="font-mono text-[9px] text-slate-500 tracking-wider">
                MCA RECRUITING CORES APPROVED 
              </span>
              
              <div className="flex items-center gap-3 w-full sm:w-auto font-mono">
                <button
                  onClick={() => {
                    playSound.click();
                    setSelectedCert(null);
                  }}
                  className="w-full sm:w-auto px-4 py-2 border border-slate-800 hover:border-slate-700 bg-slate-950 text-slate-400 hover:text-slate-200 rounded-lg font-mono text-[10px] font-bold tracking-wider transition-colors cursor-pointer"
                >
                  _EXIT_FILE
                </button>

                {selectedCert.verificationUrl && (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playSound.click()}
                    className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-cyan-600 to-cyan-800 hover:from-cyan-500 hover:to-cyan-700 text-white border border-cyan-400/20 rounded-lg font-mono text-[10.5px] font-black tracking-widest flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all cursor-pointer uppercase"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> _VERIFY_CREDENTIAL
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Persistent specialized Cyberpunk Synthwave Player deck */}
      <CyberSynthController />

      {/* Bottom status visual rail indicator bar */}
      <footer className="fixed bottom-0 inset-x-0 h-8 bg-slate-950 border-t border-slate-900 z-30 font-mono text-[9.5px] text-slate-500 select-none flex items-center justify-between px-6">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping"></span>
          <span>CHANNELS://SECURE_OK</span>
        </div>
        <div>
          <span>CRAFTED FOR RECRUITERS AT NOKIA &amp; SECURE LABS</span>
        </div>
        <div>
          <span>© 2200 // ALAMEEN NAJEEB</span>
        </div>
      </footer>

    </div>
  );
}
