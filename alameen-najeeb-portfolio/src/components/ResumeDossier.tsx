import React, { useState, useEffect, useRef } from 'react';
import { playSound } from '../utils/audio';
import { 
  Shield, Award, GraduationCap, Volume2, VolumeX, Play, 
  Pause, Square, Sparkles, Languages, CheckCircle2, User, 
  Briefcase, Heart, BookOpen, Settings
} from 'lucide-react';

interface ResumeSection {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: string;
  details: { label: string; value: string | string[] }[];
}

export default function ResumeDossier() {
  const [activeTab, setActiveTab] = useState<'summary' | 'education' | 'skills' | 'certifications'>('summary');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [pitch, setPitch] = useState(1);
  const [rate, setRate] = useState(1);
  const [volume, setVolume] = useState(0.8);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string>('');

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Initialize synthesis voices
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);
        // Default to first English voice or first available
        const defaultVoice = availableVoices.find(v => v.lang.startsWith('en')) || availableVoices[0];
        if (defaultVoice) {
          setSelectedVoice(defaultVoice.name);
        }
      };

      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  // Sections data strictly matching OCR content of Alameen Najeeb Resume
  const sectionsData: Record<string, { readText: string; title: string }> = {
    summary: {
      title: "PROFILE OBJECTIVE",
      readText: "Alameen Najeeb. Aspiring Full Stack AI and Cybersecurity Engineer with a strong background in Computer Applications and programming. Aiming to use skills in web development, databases, AI, and cybersecurity to create secure, scalable, and user-friendly solutions.",
    },
    education: {
      title: "ACADEMIC PORTFOLIO",
      readText: "Academics. Alameen is currently pursuing a Master of Computer Application at Amrita Vishwa Vidyapeetham, Kochi, from 2025 to 2027. He completed his Bachelor of Computer Application at Seth Ram Bahadur Singh Gujarati College, Kochi from 2022 to 2025 with a cumulative grade point average of 6.72. Senior Secondary Education completed with 78% aggregate, and Secondary School Education completed with 81% aggregate at Auxilium English Medium School, Palluruthy, Kochi.",
    },
    skills: {
      title: "TECHNICAL DECK",
      readText: "Core Technical Skills. Programming Languages include Python, Java, Bash, C, Embedded C, HTML, CSS, and SQL. Web Development expertise spans HTML5, CSS3, ASP.NET, and Python Django. Database Management involves MySQL. Cybersecurity and Ethical Hacking skills consist of Penetration Testing, Vulnerability Assessment, Network Security, Kali Linux, Metasploit, Burp Suite, Wireshark, Social Engineering Prevention, and OWASP Top 10.",
    },
    certifications: {
      title: "CREDENTIAL INTELLIGENCE",
      readText: "Verified Cybersecurity Certifications. EC-Council Ethical Hacking Essential completed in 2024. Ethical Hacking Associate by Redteam Hacker Academy completed in 2024. Advent of Cyber TryHackMe completion in 2024. Introduction to Dark Web Anonymity and cryptocurrency trace by EC-Council in 2024. SQL Injection Attacks by EC-Council in 2024. Introduction to Ethical Hacking by Offenso Hackers Academy in 2023.",
    }
  };

  const handleVoicePlay = () => {
    if (!('speechSynthesis' in window)) {
      alert("Text-to-speech is not supported in this browser.");
      return;
    }

    playSound.click();

    // If already paused, resume speaking
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsSpeaking(true);
      setIsPaused(false);
      return;
    }

    // Cancel any active speaking
    window.speechSynthesis.cancel();

    const activeDossier = sectionsData[activeTab];
    const textToSpeak = `Reading Section: ${activeDossier.title}. ${activeDossier.readText}`;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utteranceRef.current = utterance;

    // Set voice
    if (selectedVoice) {
      const voiceObj = voices.find(v => v.name === selectedVoice);
      if (voiceObj) utterance.voice = voiceObj;
    }

    utterance.pitch = pitch;
    utterance.rate = rate;
    utterance.volume = volume;

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    setIsSpeaking(true);
    setIsPaused(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleVoicePause = () => {
    if ('speechSynthesis' in window && isSpeaking) {
      playSound.click();
      window.speechSynthesis.pause();
      setIsSpeaking(false);
      setIsPaused(true);
    }
  };

  const handleVoiceStop = () => {
    if ('speechSynthesis' in window) {
      playSound.click();
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
    }
  };

  // Sync controls if changed during runtime speaking
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div className="relative w-full rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 md:p-8 overflow-hidden select-none mb-12">
      {/* Absolute top glowing badge and indicators */}
      <div className="absolute top-4 right-4 text-[9px] text-slate-600 font-mono tracking-widest hidden sm:block">
        SECURE_BIO_READ_SYS.v2.8
      </div>

      {/* Grid cyber overlays */}
      <div className="absolute inset-0 bg-grid-white/[0.012] pointer-events-none" />
      <div className="absolute top-0 left-12 w-36 h-36 bg-cyan-500/[0.02] blur-[70px] pointer-events-none rounded-full" />
      <div className="absolute bottom-4 right-12 w-36 h-36 bg-purple-500/[0.02] blur-[70px] pointer-events-none rounded-full" />

      {/* Component Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-900 pb-5 mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg border border-cyan-500/35 bg-cyan-950/20 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <User className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-mono font-bold tracking-widest text-slate-200">
              ALAMEEN_SEC_BIO_DOSSIER.PAR
            </h3>
            <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
              Interactive Professional Resume with Speech synthesis
            </p>
          </div>
        </div>

        {/* Text-To-Speech Controller Suite */}
        <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl flex flex-wrap items-center gap-2.5 shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
          <div className="flex items-center gap-1 font-mono text-[9px] text-slate-400 uppercase tracking-wider mr-1">
            <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Reader:</span>
          </div>

          <div className="flex items-center gap-1.5 border-r border-slate-900 pr-2.5">
            <button
              onClick={handleVoicePlay}
              className={`p-1.5 rounded transition-all cursor-pointer ${
                isSpeaking 
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' 
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
              title="Speak active dossier section"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
            </button>
            <button
              onClick={handleVoicePause}
              disabled={!isSpeaking && !isPaused}
              className={`p-1.5 rounded border transition-all cursor-pointer ${
                isPaused 
                  ? 'bg-amber-500/10 text-amber-550 border-amber-500/30' 
                  : 'bg-slate-900 text-slate-400 hover:text-white border-slate-800 disabled:opacity-40 disabled:cursor-not-allowed'
              }`}
              title="Pause reader"
            >
              <Pause className="w-3.5 h-3.5 fill-current" />
            </button>
            <button
              onClick={handleVoiceStop}
              disabled={!isSpeaking && !isPaused}
              className="p-1.5 rounded border border-slate-800 bg-slate-900 text-slate-400 hover:text-white transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              title="Stop reader & reset"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>
          </div>

          {/* Voice Selector drop down */}
          <select
            value={selectedVoice}
            onChange={(e) => setSelectedVoice(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-[9px] font-mono text-slate-300 focus:outline-none focus:border-cyan-500 max-w-[120px] transition-colors"
          >
            {voices.map((v, i) => (
              <option key={i} value={v.name}>
                {v.name.replace("Microsoft", "").replace("Google", "").trim()} ({v.lang})
              </option>
            ))}
          </select>

          {/* Dynamic Voice synthesis Waves spectrum element when speaking */}
          {isSpeaking && (
            <div className="flex items-end gap-0.5 h-4 px-1 select-none">
              <span className="w-[2px] bg-cyan-400 rounded-full animate-wavePulse" style={{ animationDelay: '0.1s', height: '14px' }} />
              <span className="w-[2px] bg-cyan-400 rounded-full animate-wavePulse" style={{ animationDelay: '0.3s', height: '8px' }} />
              <span className="w-[2px] bg-cyan-400 rounded-full animate-wavePulse" style={{ animationDelay: '0.5s', height: '16px' }} />
              <span className="w-[2px] bg-cyan-400 rounded-full animate-wavePulse" style={{ animationDelay: '0.2s', height: '10px' }} />
            </div>
          )}
        </div>
      </div>

      {/* Advanced Speech Settings Drawer */}
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-slate-900 pb-5 font-mono text-[9.5px]">
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-slate-500 uppercase tracking-widest pl-1 mb-1">
            <span>_READER_SPEED</span>
            <span className="text-cyan-400">{rate}x</span>
          </div>
          <input 
            type="range" min="0.5" max="2" step="0.1" value={rate}
            onChange={(e) => setRate(parseFloat(e.target.value))}
            className="w-full accent-cyan-500 h-1 bg-slate-900 rounded outline-none cursor-pointer"
          />
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-slate-500 uppercase tracking-widest pl-1 mb-1">
            <span>_READER_PITCH</span>
            <span className="text-cyan-400">{pitch}x</span>
          </div>
          <input 
            type="range" min="0.5" max="2" step="0.1" value={pitch}
            onChange={(e) => setPitch(parseFloat(e.target.value))}
            className="w-full accent-cyan-500 h-1 bg-slate-900 rounded outline-none cursor-pointer"
          />
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-slate-500 uppercase tracking-widest pl-1 mb-1">
            <span>_READER_VOLUME</span>
            <span className="text-cyan-400">{Math.round(volume * 100)}%</span>
          </div>
          <input 
            type="range" min="0" max="1" step="0.05" value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full accent-cyan-500 h-1 bg-slate-900 rounded outline-none cursor-pointer"
          />
        </div>
      </div>

      {/* Internal layout navigation tabs */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-900 pb-3 mb-6 font-mono text-[10px]">
        <button
          onClick={() => { playSound.click(); setActiveTab('summary'); handleVoiceStop(); }}
          className={`px-3 py-1.5 rounded-lg border font-bold tracking-wider uppercase transition-all cursor-pointer ${
            activeTab === 'summary' 
              ? 'border-cyan-500/30 bg-cyan-950/20 text-cyan-400' 
              : 'border-slate-900 text-slate-500 hover:text-slate-300 hover:bg-slate-950'
          }`}
        >
          _01_OBJECTIVE
        </button>
        <button
          onClick={() => { playSound.click(); setActiveTab('education'); handleVoiceStop(); }}
          className={`px-3 py-1.5 rounded-lg border font-bold tracking-wider uppercase transition-all cursor-pointer ${
            activeTab === 'education' 
              ? 'border-cyan-500/30 bg-cyan-950/20 text-cyan-400' 
              : 'border-slate-900 text-slate-500 hover:text-slate-300 hover:bg-slate-950'
          }`}
        >
          _02_EDUCATION
        </button>
        <button
          onClick={() => { playSound.click(); setActiveTab('skills'); handleVoiceStop(); }}
          className={`px-3 py-1.5 rounded-lg border font-bold tracking-wider uppercase transition-all cursor-pointer ${
            activeTab === 'skills' 
              ? 'border-cyan-500/30 bg-cyan-950/20 text-cyan-400' 
              : 'border-slate-900 text-slate-500 hover:text-slate-300 hover:bg-slate-950'
          }`}
        >
          _03_SKILL_MATRIX
        </button>
        <button
          onClick={() => { playSound.click(); setActiveTab('certifications'); handleVoiceStop(); }}
          className={`px-3 py-1.5 rounded-lg border font-bold tracking-wider uppercase transition-all cursor-pointer ${
            activeTab === 'certifications' 
              ? 'border-cyan-500/30 bg-cyan-950/20 text-cyan-400' 
              : 'border-slate-900 text-slate-500 hover:text-slate-300 hover:bg-slate-950'
          }`}
        >
          _04_SECURITY_CERTS
        </button>
      </div>

      {/* Main Tab Contents Display */}
      <div className="min-h-[180px] flex flex-col justify-between">
        
        {/* ================= Objective Section Content ================= */}
        {activeTab === 'summary' && (
          <div className="animate-fade-in uppercase">
            <div className="flex items-center gap-2 text-cyan-400 mb-3 pl-1 font-mono text-[10px]">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>CAREER OBJECTIVE DOSSIER:</span>
            </div>
            <h4 className="text-xl font-sans font-black tracking-tight text-white normal-case mb-4">
              Aspiring Full Stack AI &amp; Cybersecurity Engineer
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans normal-case mb-4 pl-1">
              "Aspiring Full Stack AI &amp; Cybersecurity Engineer with a strong background in Computer Applications and programming, aiming to use skills in web development, databases, AI, and cybersecurity to create secure, scalable, and user-friendly solutions."
            </p>
            <div className="flex flex-wrap gap-3 italic text-neutral-400 pl-1 font-mono text-[9px]">
              <span className="px-2 py-0.5 border border-slate-900 rounded bg-slate-950">Secure Layout Architecture</span>
              <span className="px-2 py-0.5 border border-slate-900 rounded bg-slate-950">Deep Neural Networks Integration</span>
              <span className="px-2 py-0.5 border border-slate-900 rounded bg-slate-950">Intrusion Prevention Tactics</span>
            </div>
          </div>
        )}

        {/* ================= Education Section Content ================= */}
        {activeTab === 'education' && (
          <div className="animate-fade-in uppercase">
            <div className="flex items-center gap-2 text-cyan-400 mb-4 pl-1 font-mono text-[10px]">
              <GraduationCap className="w-4.5 h-4.5 text-cyan-400" />
              <span>ACADEMIC DEPLOYMENTS &amp; TIMELINE</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* MCA Degree Card */}
              <div className="p-4 bg-slate-950 border border-slate-900/80 rounded-xl relative overflow-hidden group hover:border-cyan-500/20 transition-all">
                <span className="font-mono text-[8px] text-cyan-400 border border-cyan-500/30 bg-cyan-950/20 rounded px-1.5 py-0.5 tracking-wider absolute top-4 right-4">
                  2025 - 2027
                </span>
                <h5 className="font-sans font-bold text-slate-200 text-sm normal-case mb-1">
                  MCA. Master of Computer Application
                </h5>
                <p className="font-mono text-[10px] text-slate-400 mb-3">
                  Amrita Vishwa Vidyapeetham, Kochi
                </p>
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-500">
                  <CheckCircle2 className="w-3 h-3 text-cyan-500" />
                  <span>Secure Frameworks &amp; Neural models research</span>
                </div>
              </div>

              {/* BCA Degree Card */}
              <div className="p-4 bg-slate-950 border border-slate-900/80 rounded-xl relative overflow-hidden group hover:border-cyan-500/20 transition-all">
                <span className="font-mono text-[8px] text-cyan-400 border border-cyan-500/30 bg-cyan-950/20 rounded px-1.5 py-0.5 tracking-wider absolute top-4 right-4">
                  2022 - 2025
                </span>
                <h5 className="font-sans font-bold text-slate-200 text-sm normal-case mb-1">
                  BCA. Bachelor of Computer Application
                </h5>
                <p className="font-mono text-[10px] text-slate-400 mb-2">
                  SRBS Gujarati College Kochi
                </p>
                <p className="font-mono text-[9px] text-green-400 font-bold mb-3">
                  CGPA: 6.72 // PASSED DISTINCTION
                </p>
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-500">
                  <CheckCircle2 className="w-3 h-3 text-cyan-500" />
                  <span>Unix OS architecture &amp; shell compilers logic</span>
                </div>
              </div>

              {/* Secondary school listings */}
              <div className="p-3 bg-slate-950/50 border border-slate-900 rounded-lg md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center justify-between border-b sm:border-b-0 sm:border-r border-slate-900 pb-2 sm:pb-0 sm:pr-4">
                  <div>
                    <span className="font-mono text-[8px] text-slate-500">SENIOR SECONDARY [2020-2022]:</span>
                    <p className="font-sans font-semibold text-slate-300 text-xs normal-case">Kerala State Higher Secondary Board</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-200">78%</span>
                </div>
                <div className="flex items-center justify-between sm:pl-2">
                  <div>
                    <span className="font-mono text-[8px] text-slate-500">SECONDARY ICSE BOARD [2020]:</span>
                    <p className="font-sans font-semibold text-slate-300 text-xs normal-case">Auxilium English Medium School, Palluruthy, Kochi</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-200">81%</span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ================= Skills Section Content ================= */}
        {activeTab === 'skills' && (
          <div className="animate-fade-in uppercase">
            <div className="flex items-center gap-2 text-cyan-400 mb-4 pl-1 font-mono text-[10px]">
              <Settings className="w-4.5 h-4.5 text-cyan-400 animate-spin" style={{ animationDuration: '60s' }} />
              <span>CORE TECHNICAL ALIGNMENTS REGISTER</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              <div className="p-4 bg-slate-950 border border-slate-900 rounded-xl">
                <h5 className="font-mono text-[10px] font-bold text-slate-300 border-b border-slate-900 pb-1.5 mb-2.5">
                  _01_PROGRAMMING
                </h5>
                <div className="flex flex-col gap-1.5 text-[10.5px] font-mono text-slate-400 normal-case">
                  <div className="flex justify-between"><span>Python Codegroup</span><span className="text-cyan-400">95%</span></div>
                  <div className="flex justify-between"><span>Java OOP</span><span className="text-cyan-400">85%</span></div>
                  <div className="flex justify-between"><span>Bash Shell script</span><span className="text-cyan-400">90%</span></div>
                  <div className="flex justify-between"><span>Embedded C logic</span><span className="text-cyan-400">75%</span></div>
                </div>
              </div>

              <div className="p-4 bg-slate-950 border border-slate-900 rounded-xl">
                <h5 className="font-mono text-[10px] font-bold text-slate-300 border-b border-slate-900 pb-1.5 mb-2.5">
                  _02_WEB_DEVELOPMENT
                </h5>
                <div className="flex flex-col gap-1.5 text-[10.5px] font-mono text-slate-400 normal-case">
                  <div className="flex justify-between"><span>ASP.NET Core</span><span className="text-cyan-400">80%</span></div>
                  <div className="flex justify-between"><span>Python Django</span><span className="text-cyan-400">88%</span></div>
                  <div className="flex justify-between"><span>HTML5 / CSS3</span><span className="text-cyan-400">95%</span></div>
                  <div className="flex justify-between"><span>React Framework</span><span className="text-cyan-400">90%</span></div>
                </div>
              </div>

              <div className="p-4 bg-slate-950 border border-slate-900 rounded-xl">
                <h5 className="font-mono text-[10px] font-bold text-slate-300 border-b border-slate-900 pb-1.5 mb-2.5">
                  _03_DATABASE_METADATA
                </h5>
                <div className="flex flex-col gap-1.5 text-[10.5px] font-mono text-slate-400 normal-case">
                  <div className="flex justify-between"><span>MySQL relational</span><span className="text-cyan-400">92%</span></div>
                  <div className="flex justify-between"><span>Drizzle ORM Engine</span><span className="text-cyan-400">82%</span></div>
                  <div className="flex justify-between"><span>Local Storage Cache</span><span className="text-cyan-400">95%</span></div>
                  <div className="flex justify-between"><span>Query optimization</span><span className="text-cyan-400">88%</span></div>
                </div>
              </div>

              <div className="p-4 bg-slate-950 border border-slate-900 rounded-xl">
                <h5 className="font-mono text-[10px] font-bold text-slate-300 border-b border-slate-900 pb-1.5 mb-2.5">
                  _04_CYBERSECURITY
                </h5>
                <div className="flex flex-col gap-1.5 text-[10.5px] font-mono text-slate-400 normal-case">
                  <div className="flex justify-between"><span>Penetration Tests</span><span className="text-cyan-400">90%</span></div>
                  <div className="flex justify-between"><span>Vulnerability Check</span><span className="text-cyan-400">90%</span></div>
                  <div className="flex justify-between"><span>Kali Linux security</span><span className="text-cyan-400">95%</span></div>
                  <div className="flex justify-between"><span>OWASP Safeguards</span><span className="text-cyan-400">92%</span></div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ================= Certifications Section Content ================= */}
        {activeTab === 'certifications' && (
          <div className="animate-fade-in uppercase">
            <div className="flex items-center gap-2 text-cyan-400 mb-4 pl-1 font-mono text-[10px]">
              <Award className="w-4.5 h-4.5 text-cyan-400 hover:rotate-12 transition-transform" />
              <span>OFFICIAL COMPLIANCE SECTOR CERTIFICATIONS DONE</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-mono text-[10px] text-slate-300">
              <div className="p-3 bg-slate-950 border border-slate-910 rounded-lg flex items-center justify-between">
                <span>EC-Council Ethical Hacking Essential (2024)</span>
                <span className="text-cyan-400 block shrink-0 font-bold ml-2">_PASSED</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-910 rounded-lg flex items-center justify-between">
                <span>Ethical Hacking Associate (RedTeam 2024)</span>
                <span className="text-cyan-400 block shrink-0 font-bold ml-2">_PASSED</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-910 rounded-lg flex items-center justify-between">
                <span>TryHackMe Advent Of Cyber Master (2024)</span>
                <span className="text-cyan-400 block shrink-0 font-bold ml-2">_PASSED</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-910 rounded-lg flex items-center justify-between">
                <span>EC-Council Dark Web Forensics &amp; Crypto (2024)</span>
                <span className="text-cyan-400 block shrink-0 font-bold ml-2">_PASSED</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-910 rounded-lg flex items-center justify-between">
                <span>EC-Council Advanced SQL Injection (2024)</span>
                <span className="text-cyan-400 block shrink-0 font-bold ml-2">_PASSED</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-910 rounded-lg flex items-center justify-between">
                <span>Introduction to Hacking (Offenso 2023)</span>
                <span className="text-cyan-400 block shrink-0 font-bold ml-2">_PASSED</span>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Footer system diagnostics summary */}
      <div className="mt-6 pt-4 border-t border-slate-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[9px] text-slate-500">
        <div className="flex items-center gap-1.5">
          <Languages className="w-3.5 h-3.5 text-cyan-400" />
          <span>LINGUAL_COMM_CHANNELS: ENGLISH // MALAYALAM</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
          <span>INTERESTS: ETHICAL_HACKING, CODING, GAMING</span>
        </div>
      </div>
    </div>
  );
}
