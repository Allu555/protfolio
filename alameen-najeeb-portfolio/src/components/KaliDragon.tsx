import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Radio, Zap, ShieldAlert, Cpu, Laptop, Terminal, Layers } from 'lucide-react';
import { playSound } from '../utils/audio';

interface KaliDragonProps {
  theme?: 'neon' | 'matrix' | 'amber' | 'crimson' | 'light';
  retriggerThunder?: (e: any) => void;
}

export default function KaliDragon({ theme = 'neon', retriggerThunder }: KaliDragonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [emissions, setEmissions] = useState<{ id: number; x: number; y: number }[]>([]);
  const [activeModule, setActiveModule] = useState<'recon' | 'firmware' | 'exploit'>('recon');
  const [isCharging, setIsCharging] = useState(false);

  // Define colors based on the current active theme
  const getThemeColors = () => {
    switch (theme) {
      case 'matrix':
        return {
          glow: 'rgba(34, 197, 94, 0.8)',
          glowHex: '#22c55e',
          accent: '#16a34a',
          accentGlow: 'rgba(22, 163, 74, 0.3)',
          fill: 'rgba(4, 120, 87, 0.05)',
          text: 'text-green-400',
          border: 'border-green-500/20',
          bg: 'bg-green-950/10'
        };
      case 'amber':
        return {
          glow: 'rgba(245, 158, 11, 0.8)',
          glowHex: '#f59e0b',
          accent: '#ea580c',
          accentGlow: 'rgba(234, 88, 12, 0.3)',
          fill: 'rgba(217, 119, 6, 0.05)',
          text: 'text-amber-400',
          border: 'border-amber-500/20',
          bg: 'bg-amber-950/10'
        };
      case 'crimson':
        return {
          glow: 'rgba(244, 63, 94, 0.8)',
          glowHex: '#f43f5e',
          accent: '#be123c',
          accentGlow: 'rgba(190, 18, 60, 0.3)',
          fill: 'rgba(225, 29, 72, 0.05)',
          text: 'text-rose-400',
          border: 'border-rose-500/20',
          bg: 'bg-rose-950/10'
        };
      case 'light':
        return {
          glow: 'rgba(2, 132, 199, 0.85)',
          glowHex: '#0284c7',
          accent: '#7c3aed',
          accentGlow: 'rgba(124, 58, 237, 0.25)',
          fill: 'rgba(2, 132, 199, 0.03)',
          text: 'text-sky-700',
          border: 'border-sky-300/30',
          bg: 'bg-sky-50'
        };
      case 'neon':
      default:
        return {
          glow: 'rgba(0, 240, 255, 0.8)',
          glowHex: '#00f0ff',
          accent: '#bd00ff',
          accentGlow: 'rgba(189, 0, 255, 0.3)',
          fill: 'rgba(6, 182, 212, 0.05)',
          text: 'text-cyan-400',
          border: 'border-cyan-500/20',
          bg: 'bg-cyan-950/10'
        };
    }
  };

  const colors = getThemeColors();

  const handleChargeBlast = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCharging) return;
    
    setIsCharging(true);
    playSound.charge();
    
    // Create fire/electric blast particles relative to the click direction
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newEmissions = Array.from({ length: 12 }).map((_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() * 50 - 25),
      y: y + (Math.random() * 50 - 25),
    }));
    
    setEmissions((prev) => [...prev, ...newEmissions]);

    // Cleanup emissions
    setTimeout(() => {
      setEmissions((prev) => prev.filter(p => !newEmissions.find(n => n.id === p.id)));
    }, 1500);

    setTimeout(() => {
      setIsCharging(false);
      if (retriggerThunder) {
        retriggerThunder(e);
      } else {
        playSound.thunderAndShockwave();
      }
    }, 850);
  };

  return (
    <div 
      className={`rounded-2xl border ${colors.border} ${theme === 'light' ? 'bg-white' : 'bg-slate-950/40'} backdrop-blur-md p-6 relative overflow-hidden select-none transition-all duration-300 shadow-sm`}
      onMouseEnter={() => { setIsHovered(true); playSound.hover(); }}
      onMouseLeave={() => setIsHovered(false)}
      id="kali-dragon-card"
    >
      {/* Background Grid Accent with subtle scanning animation */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.03)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] pointer-events-none opacity-40"></div>
      <div 
        className="absolute -right-20 -top-20 w-80 h-80 rounded-full filter blur-3xl pointer-events-none transition-all duration-700"
        style={{ backgroundColor: isHovered ? colors.glow : colors.accentGlow, opacity: isHovered ? 0.12 : 0.04 }}
      />
      
      {/* Top Header metrics */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-900/60 pb-4 mb-6 relative z-10">
        <div>
          <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block mb-0.5">
            // CRITICAL_OPERATIONAL_ASSET_NODE
          </span>
          <h3 className="text-lg font-sans font-black tracking-tight text-slate-100 uppercase flex items-center gap-2">
            <Zap className={`w-5 h-5 ${colors.text} animate-pulse`} />
            KALI_DRAGON // MULTI_UNIT_HUD
          </h3>
        </div>
        
        <div className="flex items-center gap-1.5 font-mono text-[9px] self-start sm:self-center">
          <button 
            onClick={() => { playSound.click(); setActiveModule('recon'); }}
            className={`px-3 py-1 rounded transition-all flex items-center gap-1 ${activeModule === 'recon' ? `${colors.bg} border border-cyan-500/30 ${colors.text} font-bold` : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Terminal className="w-3 h-3" /> _RECON
          </button>
          <button 
            onClick={() => { playSound.click(); setActiveModule('firmware'); }}
            className={`px-3 py-1 rounded transition-all flex items-center gap-1 ${activeModule === 'firmware' ? `${colors.bg} border border-cyan-500/30 ${colors.text} font-bold` : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Layers className="w-3 h-3" /> _FIRMWARE
          </button>
          <button 
            onClick={() => { playSound.click(); setActiveModule('exploit'); }}
            className={`px-3 py-1 rounded transition-all flex items-center gap-1 ${activeModule === 'exploit' ? `${colors.bg} border border-cyan-500/30 ${colors.text} font-bold` : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Laptop className="w-3 h-3" /> _EXPLOIT
          </button>
        </div>
      </div>

      {/* Main Interactive SVG Dragon Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
        
        {/* Dragon Showcase Graphic */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center relative bg-gradient-to-b from-black/40 to-black/20 border border-slate-900/50 rounded-2xl p-6 min-h-[340px]">
          
          {/* Scanning Beam bar */}
          <div className="absolute inset-x-0 h-[1.5px] bg-cyan-400/40 shadow-[0_0_10px_#00f0ff] animate-scanner pointer-events-none"></div>
          
          {/* Cyber HUD Overlays */}
          <div className="absolute top-4 left-4 font-mono text-[8px] text-slate-500 flex items-center gap-1.5 uppercase">
            <Radio className="w-3 h-3 text-cyan-400 animate-pulse" /> TARGET: INTERACTIVE_DRAGON
          </div>
          <div className="absolute top-4 right-4 font-mono text-[8px] text-slate-500 flex items-center gap-1.5 uppercase">
            <Cpu className="w-3 h-3 text-emerald-400" /> COR_LINK: SECURE
          </div>

          <div 
            onClick={handleChargeBlast}
            className="w-full max-w-[320px] aspect-square relative cursor-pointer group flex items-center justify-center"
            title="Click Alameen's authentic Kali Dragon to trigger a real energy blast & sound!"
          >
            {/* Dynamic Energy Blast Ring */}
            <AnimatePresence>
              {isCharging && (
                <motion.div 
                  initial={{ scale: 0.1, opacity: 0.9, rotate: 0 }}
                  animate={{ scale: 1.8, opacity: 0, rotate: 180 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.82, ease: "easeOut" }}
                  className="absolute rounded-full border-4 border-dashed pointer-events-none w-28 h-28 z-25"
                  style={{ borderColor: colors.glowHex, boxShadow: `0 0 35px ${colors.glowHex}` }}
                />
              )}
            </AnimatePresence>

            {/* Exploded plasma particles */}
            {emissions.map((p) => (
              <motion.span
                key={p.id}
                className="absolute w-2 h-2 rounded-full pointer-events-none z-30"
                style={{
                  left: p.x,
                  top: p.y,
                  backgroundColor: colors.glowHex,
                  boxShadow: `0 0 12px ${colors.glowHex}`,
                }}
                initial={{ scale: 1.2, opacity: 1 }}
                animate={{ scale: 4.2, opacity: 0, x: Math.random() * 140 - 70, y: Math.random() * -140 - 40 }}
                transition={{ duration: 1.3, ease: "easeOut" }}
              />
            ))}

            {/* THE AUTHENTIC KALI DRAGON SVG */}
            <motion.svg 
              viewBox="0 0 320 320" 
              className="w-full h-full text-slate-100 transition-all duration-300"
              animate={isCharging ? { scale: [1, 0.96, 1.04, 1], rotate: [0, -2, 2, 0] } : isHovered ? { scale: 1.03, y: -2 } : { scale: 1, y: 0 }}
              transition={isCharging ? { duration: 0.8, repeat: Infinity } : { duration: 3, ease: "easeInOut" }}
            >
              <defs>
                {/* 3D Glassmorphism Orb radial gradient mapping from screenshot */}
                <radialGradient id="kaliOrb3D" cx="30%" cy="25%" r="70%">
                  <stop offset="0%" stopColor="#38bdf8" /> {/* High-intensity cyan sky-400 */}
                  <stop offset="30%" stopColor="#1e90ff" /> {/* Electric blue */}
                  <stop offset="70%" stopColor="#2563eb" /> {/* Pure Royal Blue 600 */}
                  <stop offset="100%" stopColor="#1a365d" /> {/* Dark Core Blue */}
                </radialGradient>

                <filter id="vectorNeonGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <filter id="glassSphereShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="10" stdDeviation="16" floodColor="#2563eb" floodOpacity="0.45" />
                </filter>
              </defs>

              {/* HOLOGRAPHIC TECH RING ASSEMBLY */}
              <circle cx="180" cy="160" r="102" fill="none" stroke={colors.glowHex} strokeOpacity="0.06" strokeWidth="1" strokeDasharray="6 6" className="animate-spin" style={{ animationDuration: '40s' }} />
              <circle cx="180" cy="160" r="92" fill="none" stroke={colors.accent} strokeOpacity="0.1" strokeWidth="1.5" strokeDasharray="20 10" className="animate-spin" style={{ animationDuration: '24s', animationDirection: 'reverse' }} />

              {/* 3D GLASS ORB BACKDROP PLATE (Matches screenshot exactly) */}
              <motion.circle 
                cx="180" 
                cy="160" 
                r="82" 
                fill="url(#kaliOrb3D)" 
                filter="url(#glassSphereShadow)"
                animate={{
                  boxShadow: isHovered ? `0 0 30px ${colors.glowHex}` : '0 10px 30px rgba(0,0,0,0.5)'
                }}
              />
              
              {/* Glossy Specular Light Flare Overlay */}
              <ellipse 
                cx="145" 
                cy="115" 
                rx="48" 
                ry="26" 
                fill="#ffffff" 
                fillOpacity="0.12" 
                transform="rotate(-28 145 115)" 
                pointerEvents="none"
              />

              {/* AUTHENTIC VECTOR FOR KALI DRAGON SILHOUETTE */}
              <g transform="translate(180, 160) scale(6.2) translate(-12, -12)">
                <motion.g 
                  id="pure-kali-dragon"
                  animate={isHovered ? { rotate: [0, -1.5, 1.5, 0] } : {}}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transformOrigin: '12px 12px' }}
                >
                  
                  {/* Official optimized Kali Linux single path */}
                  <motion.path 
                    d="M12.778 5.943s-1.97-.13-5.327.92c-3.42 1.07-5.36 2.587-5.36 2.587s5.098-2.847 10.852-3.008zm7.351 3.095l.257-.017s-1.468-1.78-4.278-2.648c1.58.642 2.954 1.493 4.021 2.665zm.42.74c.039-.068.166.217.263.337.004.024.01.039-.045.027-.005-.025-.013-.032-.013-.032s-.135-.08-.177-.137c-.041-.057-.049-.157-.028-.195zm3.448 8.479s.312-3.578-5.31-4.403a18.277 18.277 0 0 0-2.524-.187c-4.506.06-4.67-5.197-1.275-5.462 1.407-.116 3.087.643 4.73 1.408-.007.204.002.385.136.552.134.168.648.35.813.445.164.094.691.43 1.014.85.07-.131.654-.512.654-.512s-.14.003-.465-.119c-.326-.122-.713-.49-.722-.511-.01-.022-.015-.055.06-.07.059-.049-.072-.207-.13-.265-.058-.058-.445-.716-.454-.73-.009-.016-.012-.031-.04-.05-.085-.027-.46.04-.46.04s-.575-.283-.774-.893c.003.107-.099.224 0 .469-.3-.127-.558-.344-.762-.88-.12.305 0 .499 0 .499s-.707-.198-.82-.85c-.124.293 0 .469 0 .469s-1.153-.602-3.069-.61c-1.283-.118-1.55-2.374-1.43-2.754 0 0-1.85-.975-5.493-1.406-3.642-.43-6.628-.065-6.628-.065s6.45-.31 11.617 1.783c.176.785.704 2.094.989 2.723-.815.563-1.733 1.092-1.876 2.97-.143 1.878 1.472 3.53 3.474 3.58 1.9.102 3.214.116 4.806.942 1.52.84 2.766 3.4 2.89 5.703.132-1.709-.509-5.383-3.5-6.498 4.181.732 4.549 3.832 4.549 3.832zM12.68 5.663l-.15-.485s-2.484-.441-5.822-.204C3.37 5.211 0 6.38 0 6.38s6.896-1.735 12.68-.717Z"
                    fill="#ffffff"
                    animate={isCharging ? { scale: [1, 1.06, 0.96, 1.04, 1] } : {}}
                    transition={{ duration: 0.8 }}
                    style={{ 
                      filter: isHovered 
                        ? `drop-shadow(0 0 10px ${colors.glowHex})` 
                        : `drop-shadow(0 0 4px ${colors.glowHex}cc)` 
                    }}
                  />

                  {/* Master Crimson Laser Cyber-Eye indicator node aligned on the head */}
                  <circle 
                    cx="19.4" 
                    cy="10.3" 
                    r="0.4" 
                    fill="#ff0044" 
                    className="animate-ping" 
                    style={{ animationDuration: '1.4s', transformOrigin: '19.4px 10.3px' }} 
                  />
                  <circle 
                    cx="19.4" 
                    cy="10.3" 
                    r="0.22" 
                    fill="#ff0044" 
                  />

                </motion.g>
              </g>

              {/* Dynamic electric thunder vectors emitted during charges */}
              {isCharging && (
                <g stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" className="animate-pulse">
                  <path d="M 258 220 L 290 232 L 310 248" stroke="#00f0ff" filter="url(#vectorNeonGlow)" />
                  <path d="M 258 220 L 285 208 L 305 198" stroke="#bd00ff" filter="url(#vectorNeonGlow)" />
                </g>
              )}
            </motion.svg>

            {/* Tap core flash indicator */}
            <div className="absolute bottom-4 inset-x-0 text-center pointer-events-none">
              <span className="font-mono text-[8px] bg-slate-900/95 border border-slate-800 text-slate-300 py-1.5 px-3.5 rounded-full uppercase tracking-wider group-hover:border-cyan-500/40 group-hover:text-cyan-400 transition-colors">
                {isCharging ? '🔌 SYNTHESIZING THUNDER...' : '⚡ CLICK FOR WARP SOUND CONSOLE'}
              </span>
            </div>
            
          </div>
        </div>

        {/* Right Dashboard panel details */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full gap-5">
          <div className="space-y-4">
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-cyan-500/20 bg-cyan-950/15 text-cyan-400 rounded font-mono text-[9px] uppercase tracking-widest font-black`}>
              <Sparkles className="w-3.5 h-3.5 animate-spin" /> VERIFIED_KALI_DISTRO
            </div>

            <p className="text-xs sm:text-[13px] text-slate-300 normal-case leading-relaxed font-sans">
              Matches the exact structural geometry of the official **Kali Linux** security distribution logo with extreme fidelity. Positioned elegantly over a 3D glassmorphic orbital plate, Alameen's customized systems dragon represents rigorous penetration methodologies, hard-line kernel sandboxing, and real-time defensive infrastructure monitoring.
            </p>
          </div>

          {/* Interactive telemetry dashboards based on selected tab */}
          <div className="p-4 bg-slate-950/65 border border-slate-900 rounded-xl space-y-3 select-text text-slate-400 font-mono text-[10px]">
            {activeModule === 'recon' && (
              <>
                <div className="flex justify-between pb-1.5 border-b border-slate-900/40">
                  <span className="text-slate-500">_OPS_ROUTINE:</span>
                  <span className={`${colors.text} font-bold`}>Pen-testing Scanner v4.2</span>
                </div>
                <div className="flex justify-between pb-1.5 border-b border-slate-900/40">
                  <span className="text-slate-500">_AUDIT_INTERFACE:</span>
                  <span className="text-slate-300">WLAN0MON // Socket-Raw</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">_SEC_INTEGRITY:</span>
                  <span className="text-emerald-400 font-bold">100.00% Authentic Hand-Coded</span>
                </div>
              </>
            )}

            {activeModule === 'firmware' && (
              <>
                <div className="flex justify-between pb-1.5 border-b border-slate-900/40">
                  <span className="text-slate-500">_ENV_KERNEL:</span>
                  <span className={`${colors.text} font-bold`}>Linux-Zen-Security-Hardened</span>
                </div>
                <div className="flex justify-between pb-1.5 border-b border-slate-900/40">
                  <span className="text-slate-500">_COMPILER_FLAGS:</span>
                  <span className="text-slate-300">-O3 -D_FORTIFY_SOURCE=2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">_SHA256_HASH:</span>
                  <span className="text-violet-400 truncate w-24 text-right font-semibold">cb7ea12fc9a..</span>
                </div>
              </>
            )}

            {activeModule === 'exploit' && (
              <>
                <div className="flex justify-between pb-1.5 border-b border-slate-900/40">
                  <span className="text-slate-500">_PAYLOAD_DEPLOY:</span>
                  <span className="text-rose-400 font-bold uppercase text-[9px]">Reverse TLS Shell payload</span>
                </div>
                <div className="flex justify-between pb-1.5 border-b border-slate-900/40">
                  <span className="text-slate-500">_DISINFECT_PROT:</span>
                  <span className="text-slate-300">Clean Sweep Sandboxing</span>
                </div>
                <div className="flex justify-between text-yellow-500 font-bold uppercase flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>WARNING: AUDIO DETONATION ACTIVE</span>
                </div>
              </>
            )}
          </div>

          <div className="border-t border-slate-900/60 pt-3 flex items-center justify-between font-mono text-[9px] text-slate-500">
            <span>_CHG_STATE: {isCharging ? 'PROCESSING_BLAST' : 'READY_STANDBY'}</span>
            <span className={`${colors.text} font-bold`}>KALI_COR_PASS_OK</span>
          </div>
        </div>
      </div>
    </div>
  );
}
