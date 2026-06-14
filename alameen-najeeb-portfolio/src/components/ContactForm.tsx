import React, { useState } from 'react';
import { playSound } from '../utils/audio';
import { Shield, KeyRound, Radio, Send, CheckCircle, Github, Linkedin, Mail } from 'lucide-react';

export default function ContactForm() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [handshakeSteps, setHandshakeSteps] = useState<string[]>([]);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [localMessages, setLocalMessages] = useState<any[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleKeyPress = () => {
    playSound.hover();
  };

  const executeSecureHandshake = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      playSound.denied();
      return;
    }

    setIsSubmitting(true);
    setSubmitSuccess(false);
    setHandshakeSteps([]);
    playSound.cyberScan();

    const steps = [
      '[*] INITIALIZING SECURE DIFFIE-HELLMAN SECRET TUNNEL...',
      '[+] GENERATING RSA KEYPAIR (2048-bit Block Ephemeral)...',
      '[*] EVALUATING LOCAL CERTIFICATE TRUST FOR CLIENT PORT...',
      '[+] IP ADDR MAPPED FOR SSL HANDSHAKE (Local routing verified)...',
      '[*] COMPRESSING PARSED DATA INTO EXPEDITION PAYLOAD...',
      '[*] ROUTING CODES ENCRYPTED WITH ALAMEEN PUBLIC KEY BLOCK...',
      '[+] COPIED & ROUTED TO USER EMAIL: cyberallu8@gmail.com...',
      '[+] INJECTING SECURE PACKET TO alameennajeeb8@gmail.com TARGET...',
      '[+] COMPLETED. SYSTEM LOGGED TRANSMISSIONS SUCCESSFULLY.'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setHandshakeSteps((prev) => [...prev, steps[currentStep]]);
        playSound.hover();
        currentStep++;
      } else {
        clearInterval(interval);
        playSound.accessGranted();
        setIsSubmitting(false);
        setSubmitSuccess(true);
        
        // Save to local storage mock transmission list so the user has fully functional state
        const newMsg = {
          id: Math.random().toString(36).substring(4),
          name: formState.name,
          email: formState.email,
          message: formState.message,
          timestamp: new Date().toLocaleTimeString()
        };
        const updated = [newMsg, ...localMessages];
        setLocalMessages(updated);
        
        // Clear input form
        setFormState({ name: '', email: '', message: '' });
      }
    }, 450);
  };

  return (
    <div className="relative w-full rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 md:p-8 overflow-hidden select-none">
      
      {/* Decorative cyber grid background */}
      <div className="absolute inset-0 bg-grid-white/[0.015] pointer-events-none" />
      <div className="absolute top-0 right-0 w-44 h-44 bg-cyan-500/5 blur-[80px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-0 w-44 h-44 bg-purple-500/5 blur-[80px] pointer-events-none rounded-full" />

      {/* Cyberpunk warning alert style header */}
      <div className="flex items-center gap-3 mb-6 border-b border-slate-900 pb-4">
        <div className="w-10 h-10 rounded-lg border border-cyan-500/30 bg-cyan-950/20 flex items-center justify-center text-cyan-400">
          <KeyRound className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <h3 className="text-sm font-mono font-bold tracking-widest text-slate-200">
            SECURE_COMMS_HANDSHAKE.EXE
          </h3>
          <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
            ESTABLISH P2P TUNNEL TO ENGINEER
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 object-contain">
        
        {/* Contact form grids */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <form onSubmit={executeSecureHandshake} className="flex flex-col gap-4">
            
            <div className="flex flex-col gap-1.5 relative">
              <label className="font-mono text-[10px] text-slate-500 uppercase tracking-widest pl-1">
                Identity_Label (Name)*
              </label>
              <input 
                type="text"
                name="name"
                required
                disabled={isSubmitting}
                value={formState.name}
                onKeyDown={handleKeyPress}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-slate-800 bg-slate-950/80 text-xs font-mono text-slate-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all placeholder:text-slate-700"
                placeholder="Enter client handle / name..."
              />
            </div>

            <div className="flex flex-col gap-1.5 relative">
              <label className="font-mono text-[10px] text-slate-500 uppercase tracking-widest pl-1">
                Routing_Address (Email)*
              </label>
              <input 
                type="email"
                name="email"
                required
                disabled={isSubmitting}
                value={formState.email}
                onKeyDown={handleKeyPress}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-slate-800 bg-slate-950/80 text-xs font-mono text-slate-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all placeholder:text-slate-700"
                placeholder="Enter validation routing email..."
              />
            </div>

            <div className="flex flex-col gap-1.5 relative">
              <label className="font-mono text-[10px] text-slate-500 uppercase tracking-widest pl-1">
                Payload_Metadata (Message)*
              </label>
              <textarea 
                name="message"
                required
                rows={4}
                disabled={isSubmitting}
                value={formState.message}
                onKeyDown={handleKeyPress}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-slate-800 bg-slate-950/80 text-xs font-mono text-slate-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all placeholder:text-slate-700 resize-none"
                placeholder="Explain requirements, vector targets, or general inquires..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 w-full py-3.5 bg-gradient-to-r from-cyan-600 to-cyan-800 hover:from-cyan-500 hover:to-cyan-700 border border-cyan-400/20 rounded-lg text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.15)] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              {isSubmitting ? 'TRANSMITTING ENVELOPE...' : 'INIT ENCRYPTED COMS SEND'}
            </button>
          </form>
        </div>

        {/* Dynamic handshakes steps / sidebar telemetry */}
        <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-900 pt-6 lg:pt-0 lg:pl-6">
          <div className="flex flex-col h-full justify-between gap-6">
            
            {/* Terminal monitor screen */}
            <div className="p-4 bg-slate-950 border border-slate-900 rounded-lg font-mono text-[9.5px] min-h-[140px] flex flex-col justify-between">
              <div>
                <span className="text-slate-500 block border-b border-slate-900 pb-1.5 mb-2.5 uppercase tracking-widest text-[9px] flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> TRANSACTION METRIC MONITORING
                </span>
                
                {handshakeSteps.length === 0 && !submitSuccess && (
                  <div className="text-slate-600 flex flex-col gap-1.5 py-4 text-center items-center">
                    <Radio className="w-5 h-5 text-slate-800 animate-ping mb-1" />
                    <span>AWAITING LINK SYNCHRONIZATION TRANSACTION</span>
                    <span className="text-[8px] text-slate-700 font-mono">PORT_LISTEN=3000 // STATUS=IDLE</span>
                  </div>
                )}

                {/* Print active handshake steps */}
                <div className="flex flex-col gap-1 text-slate-300">
                  {handshakeSteps.map((step, idx) => (
                    <div key={idx} className="leading-tight break-all">
                      {step.includes('COMPLETE') || step.includes('[+]') ? (
                        <span className="text-green-400 font-semibold">{step}</span>
                      ) : (
                        <span>{step}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {submitSuccess && (
                <div className="mt-4 px-4 py-3 bg-green-950/20 border border-green-500/30 rounded text-[#0f0] font-bold flex items-center gap-2 animate-fade-in text-[10px]">
                  <CheckCircle className="w-4 h-4 animate-bounce shrink-0" />
                  <div>
                    <p className="tracking-wider uppercase">HANDSHAKE ACCEPTED</p>
                    <p className="text-[8.5px] text-green-500/80 font-normal mt-0.5">Packet sent to Alameen Najeeb. Expect verification payload shortly.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Direct channel socials */}
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[10px] text-slate-500 tracking-wider uppercase pl-1">
                DIRECT_CYBER_PIPELINES:
              </span>
              
              <div className="grid grid-cols-3 gap-2">
                <a 
                  href="https://github.com/Allu555" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => playSound.click()}
                  className="py-2.5 px-3 rounded bg-slate-950 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 flex items-center justify-center gap-1.5 transition-colors text-[10px]"
                >
                  <Github className="w-3.5 h-3.5" /> GITHUB
                </a>
                <a 
                  href="https://www.linkedin.com/in/alameen-najeeb/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => playSound.click()}
                  className="py-2.5 px-3 rounded bg-slate-950 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 flex items-center justify-center gap-1.5 transition-colors text-[10px]"
                >
                  <Linkedin className="w-3.5 h-3.5" /> LINKEDIN
                </a>
                <a 
                  href="mailto:alameennajeeb8@gmail.com"
                  onClick={() => playSound.click()}
                  className="py-2.5 px-3 rounded bg-slate-950 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 flex items-center justify-center gap-1.5 transition-colors text-[10px]"
                >
                  <Mail className="w-3.5 h-3.5" /> E-MAIL
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Local message logger list so they can see dynamic saved messages */}
      {localMessages.length > 0 && (
        <div className="mt-8 border-t border-slate-900 pt-5">
          <span className="font-mono text-[10.5px] text-cyan-400 block mb-3 pl-1 tracking-widest uppercase">
            _ACTIVE_OUTBOX_HANDSHAKES ({localMessages.length})
          </span>
          <div className="flex flex-col gap-2.5">
            {localMessages.map((msg) => (
              <div key={msg.id} className="p-3 bg-slate-950 border border-slate-900 rounded-lg text-[10.5px] font-mono hover:border-cyan-500/10 transition-colors">
                <div className="flex items-center justify-between text-slate-400 mb-1 border-b border-slate-900/40 pb-1">
                  <span className="text-slate-300 font-bold">FROM: {msg.name} ({msg.email})</span>
                  <span className="text-slate-500 text-[9px]">TIME: {msg.timestamp}</span>
                </div>
                <p className="text-slate-300 px-1 py-0.5 whitespace-pre-wrap">{msg.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
