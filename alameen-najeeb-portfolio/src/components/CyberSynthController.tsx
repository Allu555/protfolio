import React, { useState, useEffect, useRef } from 'react';
import { synthwaveEngine, TRACKS, TrackConfig } from '../utils/synthwavePlayer';
import { playSound } from '../utils/audio';
import { Play, Pause, SkipForward, Volume2, VolumeX, Music, Disc, ChevronUp, ChevronDown, Radio } from 'lucide-react';

export default function CyberSynthController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<TrackConfig>(TRACKS[0]);
  const [volume, setVolume] = useState(0.12);
  const [isMuted, setIsMuted] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Initialize and mirror system defaults
  useEffect(() => {
    synthwaveEngine.setVolume(volume);
    setIsPlaying(synthwaveEngine.getIsPlaying());
    setCurrentTrack(synthwaveEngine.getCurrentTrack());
  }, []);

  // Visualizer render loop via requestAnimationFrame
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      if (!canvas) return;

      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Get real data from audio analyzer
      const data = synthwaveEngine.getAnalyserData();
      const isEnginePlaying = synthwaveEngine.getIsPlaying();

      const barCount = 12;
      const barWidth = Math.floor(width / barCount) - 2;
      const gap = 2;

      for (let i = 0; i < barCount; i++) {
        // Map data index slightly exponentially for better bass/mid-range response
        const dataIdx = Math.floor(Math.pow(i / barCount, 1.3) * (data.length * 0.7));
        const rawValue = data[dataIdx] || 0;

        // Scale bar height based on playing state. Add a tiny ambient pulse if playing but sound is quiet.
        let barHeight = (rawValue / 255) * height * 1.05;
        if (!isEnginePlaying) {
          // Flatten to static resting state
          barHeight = 2;
        } else if (barHeight < 4) {
          // Ambient gentle beat placeholder
          barHeight = 4 + Math.sin(Date.now() * 0.008 + i) * 2;
        }

        // Clip constraints
        barHeight = Math.min(height - 2, Math.max(2, barHeight));

        const x = i * (barWidth + gap);
        const y = height - barHeight;

        // Custom Cyberpunk Neon Cyan/Purple vertical gradient
        const gradient = ctx.createLinearGradient(0, height, 0, 0);
        gradient.addColorStop(0, '#7c3aed'); // Purple deep base
        gradient.addColorStop(0.5, '#06b6d4'); // Cyan mid
        gradient.addColorStop(1, '#22c55e'); // Green peaks

        ctx.fillStyle = gradient;

        // Draw visualizer bar
        ctx.fillRect(x, y, barWidth, barHeight);

        // Optional: draw subtle peak indicator blocks
        if (isEnginePlaying) {
          ctx.fillStyle = '#00f0ff';
          ctx.fillRect(x, Math.max(0, y - 2), barWidth, 1.5);
        }
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, isCollapsed]);

  const handlePlayToggle = () => {
    playSound.click();
    const playingState = synthwaveEngine.toggle();
    setIsPlaying(playingState);
    setCurrentTrack(synthwaveEngine.getCurrentTrack());
  };

  const handleNextTrack = () => {
    playSound.click();
    synthwaveEngine.nextTrack();
    setCurrentTrack(synthwaveEngine.getCurrentTrack());
    setIsPlaying(true);
    // Restart audio loop just in case it was stopped
    synthwaveEngine.play();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = parseFloat(e.target.value);
    setVolume(nextVol);
    synthwaveEngine.setVolume(isMuted ? 0 : nextVol);
  };

  const handleMuteToggle = () => {
    playSound.click();
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    synthwaveEngine.setVolume(nextMute ? 0 : volume);
  };

  const handleTrackSelect = (idx: number) => {
    playSound.click();
    synthwaveEngine.selectTrack(idx);
    setCurrentTrack(TRACKS[idx]);
    setIsPlaying(true);
    synthwaveEngine.play();
  };

  return (
    <div 
      className={`fixed right-6 bottom-12 z-40 font-mono text-[11px] select-none transition-all duration-300 pointer-events-auto rounded-xl border border-slate-900 bg-slate-950/90 backdrop-blur-md shadow-[0_0_25px_rgba(6,182,212,0.1)] ${
        isCollapsed ? 'w-11 h-11' : 'w-64 p-4'
      }`}
      id="synthwave-media-deck"
    >
      {isCollapsed ? (
        // Minimized Disk State
        <button
          onClick={() => { playSound.click(); setIsCollapsed(false); }}
          className="w-full h-full flex items-center justify-center relative cursor-pointer group"
          title="Open background CyberSynth tracks"
        >
          <Disc className={`w-5 h-5 text-cyan-400 group-hover:text-cyan-300 ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '3s' }} />
          {isPlaying && (
            <span className="absolute top-1 right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
          )}
        </button>
      ) : (
        // Full Cyber Controller Player Board
        <div className="flex flex-col gap-3">
          
          {/* Header & Collapse Control */}
          <div className="flex items-center justify-between border-b border-slate-900 pb-2">
            <div className="flex items-center gap-1.5 text-cyan-400">
              <Radio className="w-4 h-4 animate-pulse" />
              <span className="font-bold tracking-widest text-[9.5px]">CYBERSYNTH V2.0</span>
            </div>
            
            <button
              onClick={() => { playSound.click(); setIsCollapsed(true); }}
              className="p-1 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
              title="Minimize player"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Audio Visualizer Graphic Node */}
          <div className="relative h-11 bg-[#020205] border border-slate-900 rounded p-1 overflow-hidden" id="viz-wrapper">
            <canvas 
              ref={canvasRef} 
              width={224} 
              height={36} 
              className="w-full h-full block opacity-85"
            />
            {/* Decoy frequency sweep coordinate lines */}
            <div className="absolute inset-x-0 h-[1px] bg-cyan-500/10 top-1/2 pointer-events-none"></div>
          </div>

          {/* Current track information */}
          <div className="h-9 flex flex-col justify-center">
            <span className="text-[8px] text-slate-500 uppercase tracking-widest block mb-0.5">PLAYING FREQ:</span>
            <span className="text-[10px] text-slate-100 font-bold truncate tracking-wider uppercase animate-ticker">
              {currentTrack.name} <span className="text-cyan-400">({currentTrack.bpm} BPM)</span>
            </span>
          </div>

          {/* Selection of 3 tracks tab buttons */}
          <div className="grid grid-cols-3 gap-1 py-1 border-t border-b border-slate-900">
            {TRACKS.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => handleTrackSelect(idx)}
                className={`py-1 text-[8.5px] font-bold text-center rounded border transition-all uppercase tracking-tight cursor-pointer ${
                  currentTrack.id === t.id && isPlaying
                    ? 'bg-cyan-950/20 border-cyan-500/30 text-cyan-400'
                    : 'border-slate-900 text-slate-500 hover:text-slate-300 hover:bg-slate-900 bg-transparent'
                }`}
                title={`Play ${t.name}`}
              >
                TR_0{idx+1}
              </button>
            ))}
          </div>

          {/* Hardware audio playback sliders */}
          <div className="flex items-center justify-between gap-3 mt-1 select-none">
            
            {/* Media deck buttons */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePlayToggle}
                className={`w-7 h-7 rounded border flex items-center justify-center transition-all cursor-pointer ${
                  isPlaying 
                    ? 'bg-green-500/10 border-green-500/30 text-green-400 hover:bg-green-500/20 shadow-[0_0_8px_rgba(34,197,94,0.15)]' 
                    : 'border-slate-800 text-slate-300 hover:bg-slate-900 bg-transparent'
                }`}
                title={isPlaying ? 'Pause Track' : 'Play Synth Track'}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
              </button>

              <button
                onClick={handleNextTrack}
                className="w-7 h-7 rounded border border-slate-800 hover:bg-slate-900 text-slate-300 flex items-center justify-center transition-all cursor-pointer"
                title="Skip to next cyber track"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Volume control block */}
            <div className="flex items-center gap-2 flex-1 justify-end">
              <button
                onClick={handleMuteToggle}
                className="p-1 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
                title={isMuted ? 'Unmute' : 'Mute Background Audio'}
              >
                {isMuted || volume === 0 ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-slate-400" />}
              </button>
              
              <input 
                type="range"
                min="0"
                max="0.4" // Limit max volume to avoid clipping or being too loud
                step="0.01"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-16 h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-500 focus:outline-none"
                style={{
                  background: `linear-gradient(to right, #00f0ff 0%, #00f0ff ${(isMuted ? 0 : volume) / 0.4 * 100}%, #0f172a ${(isMuted ? 0 : volume) / 0.4 * 100}%, #0f172a 100%)`
                }}
              />
            </div>

          </div>

          {/* Quick status message check line */}
          <div className="text-[8.5px] text-slate-600 font-mono text-right scale-95 origin-right">
            KEY: <span className="text-purple-400">{currentTrack.keyName}</span> / TIME CODE: {isPlaying ? 'LOCKED_ON' : 'STDBY'}
          </div>

        </div>
      )}
    </div>
  );
}
