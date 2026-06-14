import React, { useState, useRef } from 'react';
import { Project } from '../types';
import { playSound } from '../utils/audio';
import { Terminal, Code, Cpu, ExternalLink, Play, CheckCircle2, ShieldCheck } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  key?: string;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [isRunning, setIsRunning] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [simCompleted, setSimCompleted] = useState(false);

  // Mouse tilt variables
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x coordinate inside element
    const y = e.clientY - rect.top;  // y coordinate inside element

    // Normalize cords relative to card center -1 to 1
    const xRatio = (x / rect.width) * 2 - 1;
    const yRatio = (y / rect.height) * 2 - 1;

    // Angle limits (max 10 degrees pitch & yaw)
    const rotateY = xRatio * 10;
    const rotateX = -yRatio * 10;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      boxShadow: `0 20px 40px rgba(0, 0, 0, 0.4), 0 0 30px rgba(${
        project.category === 'cyber' ? '34, 197, 94' : '6, 182, 212'
      }, 0.15)`,
      transition: 'none'
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.25)',
      transition: 'all 0.5s ease'
    });
  };

  const startSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setSimCompleted(false);
    setSimulationLogs([]);
    playSound.cyberScan();

    let logs: string[] = [];
    let idx = 0;

    let simSteps: string[] = [];
    if (project.id === 'allu-player') {
      simSteps = [
        '>>> Loading HTML5 Audio API Context listener...',
        '>>> Parsing Spotify playlist ID parameters with regex expressions...',
        '>>> Handshake with Netlify continuous deployment build edge...',
        '>>> Checking response latency for media CDN nodes...',
        '>>> Synchronizing client localStorage playlists with cached cache-group...',
        '>>> CHECK: STEREO CORES ONLINE & VOLUME BUFFER COMMITTED [VERIFIED]',
        '>>> System active. Allu Streaming Client listening on port 443.'
      ];
    } else if (project.id === 'mwrs') {
      simSteps = [
        '>>> Booting Python interpreter v3.11.4...',
        '>>> Loading OpenCV camera feed objects...',
        '>>> Loading weights for pre-trained CNN YOLO-v8 Model...',
        '>>> Compiling database schema models for worker rosters...',
        '>>> Scanning local machinery assets (RFID buffers)...',
        '>>> CHECK: SECURE INGRESS HOOK [VERIFIED]',
        '>>> System test complete. All rentals reporting on channel 12.'
      ];
    } else if (project.id === 'bike-booking') {
      simSteps = [
        '>>> Booting booking state calculator...',
        '>>> Mapping operational scheduling constraints...',
        '>>> Verifying backend routing templates...',
        '>>> Testing transaction handshake security parameters...',
        '>>> Diagnostic: SMS API response in 143ms.',
        '>>> Active workshop loading: ok',
        '>>> System test complete. Booking scheduler reporting active.'
      ];
    } else {
      // Dragon Hunter
      simSteps = [
        '>>> Initializing Gobuster directory scanner...',
        '>>> Loading subdomains scrapers (subfinder v2.0)...',
        '>>> Launching target sweep on scope: tryhackme.com',
        '>>> INFO: Checking ports 22, 80, 443, 8080...',
        '>>> ALERT: Found unencrypted trace: cookies missing HttpOnly.',
        '>>> Scanning SQL injection filters for parameters: ID, SEARCH.',
        '>>> Generating vulnerability report in /reports/dragon_sweep.md',
        '>>> Exploit analysis completed.'
      ];
    }

    const interval = setInterval(() => {
      if (idx < simSteps.length) {
        logs.push(simSteps[idx]);
        setSimulationLogs([...logs]);
        playSound.hover();
        idx++;
      } else {
        clearInterval(interval);
        setIsRunning(false);
        setSimCompleted(true);
        playSound.accessGranted();
      }
    }, 450);
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className="relative flex flex-col h-full rounded-2xl border border-slate-800/60 bg-gradient-to-br from-slate-900/40 via-slate-950/20 to-slate-900/60 backdrop-blur-md overflow-hidden select-none"
      id={`project-card-${project.id}`}
    >
      
      {/* Decorative neon corner overlays */}
      <div className={`absolute top-0 right-0 w-24 h-24 bg-radial-gradient from-${
        project.category === 'cyber' ? 'green-500/10' : 'cyan-500/10'
      } to-transparent pointer-events-none rounded-bl-full`} />
      
      {/* Glow border line top */}
      <div className={`absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-${
        project.category === 'cyber' ? 'green-500/20' : 'cyan-500/20'
      } to-transparent`} />

      <div className="p-6 flex-1 flex flex-col justify-between">
        {/* Core details */}
        <div>
          <div className="flex items-center gap-1.5 font-mono text-[9px] mb-2.5">
            <span className={`px-2 py-0.5 rounded border font-bold capitalize ${
              project.category === 'cyber' 
                ? 'text-green-400 border-green-500/30 bg-green-950/10' 
                : 'text-cyan-400 border-cyan-500/30 bg-cyan-950/10'
            }`}>
              {project.category === 'cyber' ? 'CYBER SECURITY' : 'AI & DEVS'}
            </span>
            <span className="text-slate-600">ID: {project.id.toUpperCase()}</span>
          </div>

          <h3 className="text-[17px] font-sans font-semibold tracking-tight text-slate-100 group-hover:text-cyan-400 transition-colors mb-1">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-cyan-400/80 uppercase tracking-wider mb-3">
            {project.subtitle}
          </p>
          <p className="text-[12.5px] text-slate-400 leading-relaxed font-sans mb-5">
            {project.description}
          </p>

          {/* Key Features bullet lists */}
          <div className="mb-6">
            <span className="font-mono text-[9.5px] text-slate-500 tracking-wider uppercase block mb-2">
              _INTEGRATION_PIPELINES:
            </span>
            <div className="flex flex-col gap-2">
              {project.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                    project.category === 'cyber' ? 'text-green-500' : 'text-cyan-400'
                  }`} />
                  <span className="text-[11.5px] text-slate-300 font-sans leading-snug">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tech tags list */}
        <div>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tech.map((term, index) => (
              <span 
                key={index} 
                className="font-mono text-[10px] text-slate-400 px-2.5 py-1 rounded bg-slate-950 border border-slate-800"
              >
                {term}
              </span>
            ))}
          </div>

          {/* Interactive controls */}
          <div className="flex items-center gap-2 ml-auto border-t border-slate-900/80 pt-4 mt-auto w-full">
            <button
              onClick={() => { playSound.click(); startSimulation(); }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg font-mono text-[10px] font-bold transition-all cursor-pointer ${
                isRunning 
                  ? 'bg-slate-950 border border-amber-500/20 text-amber-500' 
                  : project.category === 'cyber'
                    ? 'bg-green-950/20 border border-green-500/30 text-green-400 hover:bg-green-900/30 hover:border-green-400'
                    : 'bg-cyan-950/20 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-900/30 hover:border-cyan-400'
              }`}
            >
              <Play className={`w-3 h-3 ${isRunning ? 'animate-spin text-amber-500' : ''}`} />
              {isRunning ? 'BOOTING...' : 'TEST REPO'}
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound.click()}
                onMouseEnter={() => playSound.hover()}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3.5 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-450 hover:to-cyan-550 text-slate-950 rounded-lg font-mono text-[10px] font-black tracking-wider transition-all cursor-pointer shadow-[0_0_12px_rgba(6,182,212,0.15)] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-[1.01]"
                title={`Launch official ${project.title} live interface`}
              >
                <ExternalLink className="w-3.5 h-3.5 text-slate-950" />
                <span>EXPLORE_LIVE</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Embedded Terminal Simulation log drawer */}
      {(isRunning || simulationLogs.length > 0) && (
        <div className="p-4 bg-slate-950 border-t border-slate-900 font-mono text-[10px] h-36 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 select-text relative">
          <div className="text-[9px] text-slate-500 tracking-wider border-b border-slate-900 pb-1.5 mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <Terminal className="w-3 h-3 text-cyan-400" /> SIMULATOR CONSOLE FEED
            </span>
            {simCompleted && (
              <span className="text-green-500 flex items-center gap-0.5">
                <ShieldCheck className="w-3 h-3" /> PIPELINE_PASS
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1 text-slate-300">
            {simulationLogs.map((log, index) => (
              <div key={index} className="leading-tight break-all">
                {log.startsWith('>>> CHECK') ? (
                  <span className="text-green-400 font-bold">{log}</span>
                ) : log.startsWith('>>> ALERT') ? (
                  <span className="text-amber-400 font-semibold">{log}</span>
                ) : (
                  <span>{log}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
