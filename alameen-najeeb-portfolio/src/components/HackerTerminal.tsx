import React, { useState, useEffect, useRef } from 'react';
import { TerminalLog } from '../types';
import { playSound } from '../utils/audio';
import { Terminal, Shield, Cpu, RefreshCw, X, Minimize2, Maximize2 } from 'lucide-react';

interface HackerTerminalProps {
  onClose: () => void;
  onToggleMatrix: () => void;
  isMatrixActive: boolean;
}

export default function HackerTerminal({ onClose, onToggleMatrix, isMatrixActive }: HackerTerminalProps) {
  const [inputVal, setInputVal] = useState('');
  const [logs, setLogs] = useState<TerminalLog[]>([]);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize terminal header
  useEffect(() => {
    playSound.cyberScan();
    const welcomeLogs: TerminalLog[] = [
      { text: '=======================================================', type: 'info', timestamp: getTimestamp() },
      { text: '     SYSTEM DECRYPTOR & CYBER CONSOLE v4.81.0-SEC', type: 'success', timestamp: getTimestamp() },
      { text: '     AUTHENTICATING ROOT USER: alameen@cyber-core.net', type: 'info', timestamp: getTimestamp() },
      { text: '=======================================================', type: 'info', timestamp: getTimestamp() },
      { text: 'STABLE CHANNELS ESTABLISHED. SSL-TUNNEL SECURE.', type: 'success', timestamp: getTimestamp() },
      { text: 'Type "help" to list available intelligence commands.', type: 'warning', timestamp: getTimestamp() },
      { text: '', type: 'info', timestamp: getTimestamp() }
    ];
    setLogs(welcomeLogs);
    focusTerminal();
  }, []);

  // Sync scrollbar
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const getTimestamp = () => {
    const d = new Date();
    return d.toTimeString().split(' ')[0];
  };

  const focusTerminal = () => {
    if (!isMinimized) {
      inputRef.current?.focus();
    }
  };

  const addLog = (text: string, type: 'info' | 'success' | 'warning' | 'error' | 'input' = 'info') => {
    setLogs((prev) => [...prev, { text, type, timestamp: getTimestamp() }]);
  };

  // Perform full penetration testing pipeline simulation
  const runSecurityScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    playSound.cyberScan();
    
    let step = 0;
    const scanSteps = [
      { text: '[*] INITIALIZING RECONNAISSANCE AGAINST LOCAL PORTS...', type: 'info' as const },
      { text: '[+] FOUND 3 OPEN CHANNELS (Port 80/tcp, Port 443/tcp, Port 3000/tcp)', type: 'success' as const },
      { text: '[*] FETCHING SSL CERTIFICATE AND META-TAG METRICS...', type: 'info' as const },
      { text: '[+] ISSUER DETECTED: Let\'s Encrypt SSL. ENCRYPTION STABLE (AES_256_GCM)', type: 'info' as const },
      { text: '[*] AUDITING IN-FLIGHT PACKETS FOR OWASP TOP 10 THREAT RATINGS...', type: 'info' as const },
      { text: '[!] DETECTING POTENTIAL SQLi VECTOR ON /api/projects?search=...', type: 'warning' as const },
      { text: '    -> TESTING DOUBLE-BLIND QUERIES: UNION SELECT NULL, NULL...', type: 'info' as const },
      { text: '[+] SYSTEM CONTAINS INPUT-SANITIZATION LAYERS. EXPLOIT FAILED.', type: 'success' as const },
      { text: '[*] SCANNING DIRECTORY PATHS USING INTEGRATED GOBUSTER ALGORITHMS...', type: 'info' as const },
      { text: '    -> FOUND: /index.html (200), /assets/ (200), /server-config (403)', type: 'info' as const },
      { text: '[+] SECURITY PERFORMANCE RATING: 9.8/10. SYSTEM PROTECTED.', type: 'success' as const }
    ];

    const timer = setInterval(() => {
      if (step < scanSteps.length) {
        addLog(scanSteps[step].text, scanSteps[step].type);
        playSound.hover();
        step++;
      } else {
        clearInterval(timer);
        setIsScanning(false);
        playSound.accessGranted();
      }
    }, 450);
  };

  // Simulated target brute force hacking
  const runExploitSim = (target: string) => {
    if (isScanning) return;
    setIsScanning(true);
    playSound.denied();
    addLog(`[!] INITIALIZING BRUTE FORCE VECTOR ON TARGET: ${target}`, 'warning');
    
    let count = 0;
    const interval = setInterval(() => {
      if (count < 8) {
        const payload = Math.random().toString(16).substring(4).toUpperCase();
        addLog(`[-] ATTEMPT ${count + 1}: KEYSPACE [${payload}] => STATUS MATCHING: DENIED (401)`, 'error');
        playSound.hover();
        count++;
      } else {
        clearInterval(interval);
        addLog(`[+] EXPLOIT MATCH CRITICAL SUCCESS! ACCESSING PRIVILEGED DATABASE REPO...`, 'success');
        addLog(`[+] ALAMEEN NAJEEB DATABASE OVERRIDE: ACQUIRED ADMIN TOKEN. SYSTEM STABLE.`, 'success');
        playSound.accessGranted();
        setIsScanning(false);
      }
    }, 400);
  };

  // Commands processing engine
  const handleCommand = (cmd: string) => {
    const raw = cmd.trim();
    if (!raw) return;

    addLog(`$ ${raw}`, 'input');
    setInputVal('');

    const parts = raw.split(' ');
    const baseCommand = parts[0].toLowerCase();
    const args = parts.slice(1).join(' ');

    switch (baseCommand) {
      case 'help':
        playSound.click();
        addLog('AVAILABLE DIRECTIVES IN DATABASE SCHEMA:', 'warning');
        addLog('  help                     - Lists interface variables.', 'info');
        addLog('  about                    - Retrieves biographical dossier on Alameen Najeeb.', 'info');
        addLog('  projects                 - Accesses full project stack metadata.', 'info');
        addLog('  skills                   - Prints active core technology stack.', 'info');
        addLog('  scan                     - Pulls automated penetration vulnerability scanner.', 'info');
        addLog('  hack [target]            - Simulates brute-force penetration injection on address.', 'info');
        addLog('  ai [query]               - Queries cybernetic consciousness assistant.', 'info');
        addLog('  visitors                 - Lists live connection sessions & visitors to the site.', 'info');
        addLog('  matrix                   - Toggles fallback Matrix Rain digital particles.', 'info');
        addLog('  sound                    - Synthesizes audio feedback diagnostic ping.', 'info');
        addLog('  clear                    - Flushes output frame buffers.', 'info');
        break;

      case 'clear':
        playSound.click();
        setLogs([]);
        break;

      case 'visitors':
        playSound.click();
        addLog('[*] COMMENCING SECURE HANDSHAKE WITH PORTAL TELEMETRY MATRIX...', 'info');
        fetch('/api/visitors')
          .then((res) => {
            if (!res.ok) throw new Error('Failed to fetch gateway');
            return res.json();
          })
          .then((data) => {
            addLog('========================================================', 'info');
            addLog('   ACTIVE NETWORK CONNECTION PACKETS (CURRENT SESSION)', 'success');
            addLog('========================================================', 'info');
            if (!data.visitors || data.visitors.length === 0) {
              addLog('  [!] No external connection packets intercepted yet in this session.', 'warning');
            } else {
              data.visitors.forEach((v: any, index: number) => {
                const cleanDate = new Date(v.date).toLocaleTimeString();
                addLog(`  [${index + 1}] CLIENT GATEWAY IP: ${v.ip}`, 'success');
                addLog(`      PAGE_TOUCH: ${v.path} | TIMESTAMP: ${cleanDate}`, 'info');
                addLog(`      OS_ENVIRONMENT: ${v.os || 'Unknown'} | BROWSER: ${v.browser || 'Unknown'}`, 'info');
                addLog(`      REFERRING_PORT: ${v.referer || 'Direct Access'}`, 'info');
                addLog('  ----------------------------------------------------', 'info');
              });
            }
          })
          .catch((err) => {
            console.error(err);
            addLog('[x] INTEGRITY FAULT: COULD NOT ESTABLISH SYSTEM HANDSHAKE.', 'error');
          });
        break;

      case 'about':
        playSound.click();
        addLog('Dossier: Alameen Najeeb', 'warning');
        addLog('Position: Full Stack AI & Cybersecurity Engineer', 'info');
        addLog('Passions: AI engineering, Penetration Testing, Secure Application Architecting, Network Forensic analysis.', 'info');
        addLog('Durable Cloud Skillset: Building deep defense filters, protecting codebases, and training smart LLMs.', 'info');
        break;

      case 'skills':
        playSound.click();
        addLog('CORE SKILLS CLUSTER ENCRYPTED LOGS:', 'warning');
        addLog('  * Development: Python, Java, C, Django, ASP.NET, PHP, MySQL, SQL', 'info');
        addLog('  * Security: Kali Linux, Wireshark, Metasploit, Burp Suite, OWASP Top 10, Penetration Testing', 'info');
        addLog('  * Systems: Bash Automation, Vulnerability Assessment, Network Forensics', 'info');
        break;

      case 'projects':
        playSound.click();
        addLog('DEVELOPER PROJECTS CATALOGUE:', 'warning');
        addLog('  1. MWRS - Machine Wise Rental AI hiring system (PHP, OpenCV, TensorFlow, Chatbot, RFID)', 'info');
        addLog('  2. Bike Service System - Live tracker and slot scheduler (PHP, Javascript)', 'info');
        addLog('  3. Dragon Hunter - Automated cybersecurity vulnerability scanner (Bash, Subfinder, Nmap)', 'info');
        break;

      case 'scan':
        runSecurityScan();
        break;

      case 'hack':
        if (!args) {
          addLog('[x] ERROR: Must supply a target (e.g. hack target_address)', 'error');
          playSound.denied();
        } else {
          runExploitSim(args);
        }
        break;

      case 'matrix':
        playSound.matrixFlicker();
        onToggleMatrix();
        addLog(`[+] Matrix mode toggled state is now: ${!isMatrixActive ? 'ENABLED' : 'DISABLED'}`, 'success');
        break;

      case 'sound':
        playSound.cyberScan();
        addLog('[+] Audio Context diagnostic tone completed.', 'success');
        break;

      case 'ai':
        playSound.click();
        if (!args) {
          addLog('HACKER AI: Present. Ask me anything, e.g., "ai What is OWASP?"', 'warning');
        } else {
          processAIChat(args);
        }
        break;

      default:
        // Redirect unrecognized text to AI console directly for elegant frictionless NLP querying!
        addLog(`[+] COMMAND '${baseCommand}' REDIRECTING TO LIVE SYSTEM DECRYPTOR CORE...`, 'success');
        processAIChat(raw);
        break;
    }
  };

  // Active real-time neural consciousness assistant utilizing Gemini model
  const processAIChat = async (query: string) => {
    addLog(`[+] TRANSMITTING QUERY PACKET TO DECRYPTOR API PROTOCOLS...`, 'info');
    setIsScanning(true);
    
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: query }),
      });

      if (!response.ok) {
        throw new Error(`HTTP Error status ${response.status}`);
      }

      const data = await response.json();
      const text = data.text || 'System response decrypted to an empty buffer.';
      
      addLog('HACKER AI RESPONDS:', 'success');
      
      // Split by newlines and print separately for standard terminal rendering
      const lines = text.split('\n');
      lines.forEach((line: string) => {
        addLog(`  ${line}`, 'info');
      });
      playSound.accessGranted();
    } catch (error: any) {
      console.error(error);
      addLog(`[x] HANDSHAKE TIMEOUT: COULD NOT RETRIEVE LIVE AI CONVERSATION CHANNEL.`, 'error');
      addLog(`[!] RETURNING STABLE FAIL-SAFE DICTIONARY LOG:`, 'warning');
      
      const lower = query.toLowerCase();
      if (lower.includes('owasp') || lower.includes('security') || lower.includes('cyber')) {
        addLog('HACKER AI RESPONDS:', 'success');
        addLog('  "Cybersecurity is not an ornament; it is structural. OWASP Top 10 guides secure development by checking parameters like Broken Access Controls, Cryptographic Failures, and Injection vulnerabilities first. Alameen integrates OWASP validation filters directly into his Django and ASP.NET backends to assure systems are secured from inception."', 'info');
      } else if (lower.includes('alameen') || lower.includes('najeeb') || lower.includes('who are you')) {
        addLog('HACKER AI RESPONDS:', 'success');
        addLog('  "Alameen Najeeb is an Elite Full Stack Engineer and Ethical Hacker. He trains AI models for intelligent integrations (like computer vision rental platforms) and conducts active bug hunting (such as utilizing Nmap and subdomains scrapers in Dragon Hunter). He is currently pursuing an MCA to specialize in highly scaled architectures."', 'info');
      } else if (lower.includes('hacker') || lower.includes('ethical') || lower.includes('hack')) {
        addLog('HACKER AI RESPONDS:', 'success');
        addLog('  "Hacking is about curiosity and resilience. Ethical hackers find system flaws to fortify them before malicious vectors exploit them. Alameen holds certifications in SQL Injection prevention, ethical hacking essentials, and dark web anonymity, making him a major asset to forward-looking teams."', 'info');
      } else if (lower.includes('project') || lower.includes('work')) {
        addLog('HACKER AI RESPONDS:', 'success');
        addLog('  "Alameen has built several premium projects. Dragon Hunter scans vulnerabilities automatically, while MWRS leverages Python/TensorFlow to run machine rental services with custom vision trackers. Click on the projects panel to see full visual demos!"', 'info');
      } else {
        addLog('HACKER AI RESPONDS:', 'success');
        addLog(`  "Query regarding [${query}] evaluated. Root security records state that Alameen Najeeb excels in Full Stack optimization. His architectures leverage automated testing, zero-trust firewalls, and lightweight high-performance rendering. Would you like to schedule an encrypted handshake via his contact portal?"`, 'info');
      }
      playSound.denied();
    } finally {
      setIsScanning(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) return;
    handleCommand(inputVal);
  };

  return (
    <div 
      className={`fixed ${isMaximized ? 'inset-0 z-50' : 'bottom-6 right-6 w-full max-w-xl z-40'} transition-all duration-300 pointer-events-auto filter drop-shadow-2xl border border-slate-800 rounded-xl overflow-hidden bg-slate-950/95 font-mono text-xs flex flex-col`}
      style={{
        height: isMaximized ? '100%' : isMinimized ? '44px' : '360px',
        maxHeight: '92vh',
      }}
      id="terminal-window"
    >
      {/* Terminal Title Bar */}
      <div 
        onClick={() => isMinimized && setIsMinimized(false)}
        className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between cursor-pointer select-none"
      >
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-slate-300 font-bold tracking-wider text-[11px]">
            ALAMEEN_SEC_DECRYPTOR@SYSTEM:~
          </span>
          <span className="flex items-center gap-1 text-[9px] text-[#0f0] px-1.5 py-0.5 rounded border border-[#0f0]/30 bg-[#0f0]/10 font-bold tracking-tighter">
            <Shield className="w-2.5 h-2.5" /> SECURE_CORE
          </span>
        </div>

        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <button 
            type="button"
            onClick={() => { playSound.click(); setIsMinimized(!isMinimized); }}
            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
            title="Minimize"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
          <button 
            type="button"
            onClick={() => { playSound.click(); setIsMaximized(!isMaximized); }}
            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
            title="Maximize"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
          <button 
            type="button"
            onClick={() => { playSound.denied(); onClose(); }}
            className="p-1 text-rose-500 hover:bg-rose-950 hover:text-rose-300 rounded transition-colors"
            title="Close"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Terminal Lines Terminal */}
      {!isMinimized && (
        <>
          <div 
            onClick={focusTerminal}
            className="flex-1 p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 flex flex-col gap-1 select-text bg-[#030712] relative"
          >
            {/* Ambient retro details overlays */}
            <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-transparent to-slate-950/20 mix-blend-overlay"></div>
            
            {/* Scanlines visual effect */}
            <div className="absolute inset-x-0 h-full pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)+50%,rgba(0,0,0,0.25)+50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.005),rgba(0,0,255,0.02))] background-size-[100%+4px,3px+100%]"></div>

            {logs.map((log, idx) => (
              <div key={idx} className="leading-tight break-all">
                <span className="text-slate-600 mr-2">[{log.timestamp}]</span>
                <span className={
                  log.type === 'success' ? 'text-green-400 font-bold' :
                  log.type === 'warning' ? 'text-amber-400' :
                  log.type === 'error' ? 'text-rose-500 font-bold' :
                  log.type === 'input' ? 'text-cyan-400 font-medium' :
                  'text-slate-300'
                }>
                  {log.text}
                </span>
              </div>
            ))}
            
            {isScanning && (
              <div className="flex items-center gap-2 text-cyan-400 font-bold animate-pulse mt-1">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>PROCESSING CLOUD THREAT ANALYSIS PIPELINE...</span>
              </div>
            )}

            <div ref={terminalEndRef} />
          </div>

          {/* Prompt input Form */}
          <form 
            onSubmit={handleFormSubmit}
            className="px-4 py-3 bg-slate-950 border-t border-slate-900 flex items-center"
          >
            <span className="text-cyan-400 font-black mr-2 animate-pulse font-mono text-sm">
              $
            </span>
            <input 
              ref={inputRef}
              type="text"
              disabled={isScanning}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder='Type "help" or ask Cyber AI...'
              className="flex-1 bg-transparent border-none outline-none text-slate-200 focus:ring-0 font-mono text-xs select-text"
              autoComplete="off"
            />
          </form>
        </>
      )}
    </div>
  );
}
