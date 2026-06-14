import { useState, useEffect } from 'react';
import { playSound } from '../utils/audio';
import { Shield, ShieldCheck, Cpu, Database, Activity, RefreshCw, AlertCircle, ToggleLeft, ToggleRight, Radio, Lock, KeyRound } from 'lucide-react';

interface LogItem {
  id: string;
  msg: string;
  type: 'info' | 'success' | 'warn' | 'error';
  time: string;
}

export default function HackerDashboard() {
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [threatRating, setThreatRating] = useState(0.04);
  const [firewallActive, setFirewallActive] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [metrics, setMetrics] = useState({
    cpuLoad: 31,
    ramAlloc: 4.8,
    scansCount: 1421,
    breachesPrevented: 98
  });

  const generateLog = (msg: string, type: 'info' | 'success' | 'warn' | 'error' = 'info') => {
    const d = new Date();
    const time = d.toTimeString().split(' ')[0];
    return { id: Math.random().toString(36).substring(4), msg, type, time };
  };

  // Generate automated logs representing network audits
  useEffect(() => {
    const welcomeLogs = [
      generateLog('Sec_Ops system environment booted successfully.', 'success'),
      generateLog('Bypassing standard proxy channels... secure tunneling active.', 'info'),
      generateLog('Database listeners mapped to port 3000.', 'info'),
      generateLog('Zero-Trust firewall filters set to high.', 'success')
    ];
    setLogs(welcomeLogs);

    // Periodic simulation ticker
    const timer = setInterval(() => {
      const logOptions = [
        { msg: 'SSL port 443 incoming handshake verified.', type: 'info' as const },
        { msg: 'OWASP Top 10 automated test block passed cleanly.', type: 'success' as const },
        { msg: 'Attempt on closed Port 23 blocked.', type: 'warn' as const },
        { msg: 'Double-blind SQL Injection vector blocked on contact outbox.', type: 'success' as const },
        { msg: 'Compiling Docker cluster garbage collections...', type: 'info' as const },
        { msg: 'CPU temperature spike: 58C.', type: 'warn' as const }
      ];

      const choice = logOptions[Math.floor(Math.random() * logOptions.length)];
      setLogs((prev) => [generateLog(choice.msg, choice.type), ...prev.slice(0, 9)]);

      // Mutate telemetry values slightly
      setMetrics((prev) => ({
        ...prev,
        cpuLoad: Math.round(20 + Math.random() * 45),
        ramAlloc: parseFloat((4.2 + Math.random() * 0.9).toFixed(1)),
        scansCount: prev.scansCount + 1,
        breachesPrevented: prev.breachesPrevented + (Math.random() > 0.9 ? 1 : 0)
      }));
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const triggerDiagnosticRefresh = () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    playSound.cyberScan();
    setLogs((prev) => [generateLog('SYSTEM RE-RECONNAISSANCE COMMENCING...', 'warn'), ...prev]);

    setTimeout(() => {
      setIsRefreshing(false);
      playSound.accessGranted();
      setLogs((prev) => [
        generateLog('Re-audit pass successful. Vulnerabilities rating: 0.04 - Normal.', 'success'),
        ...prev
      ]);
      setMetrics((prev) => ({ ...prev, scansCount: prev.scansCount + 12 }));
    }, 1200);
  };

  const handleToggleFirewall = () => {
    playSound.click();
    const nextState = !firewallActive;
    setFirewallActive(nextState);
    if (!nextState) {
      playSound.denied();
      setThreatRating(0.85);
      setLogs((prev) => [
        generateLog('ALERT: ACCESS FIREWALL DISENGAGED. THREAT RATIO RISING.', 'error'),
        ...prev
      ]);
    } else {
      playSound.accessGranted();
      setThreatRating(0.04);
      setLogs((prev) => [
        generateLog('Firewall reactivated. Zero-trust parameter mapping enabled.', 'success'),
        ...prev
      ]);
    }
  };

  return (
    <div className="w-full rounded-2xl border border-slate-800 bg-slate-950 p-6 md:p-8 font-mono select-none relative overflow-hidden">
      
      {/* Decorative ambient background overlays */}
      <div className="absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent top-0" />
      <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 blur-[50px] pointer-events-none" />

      {/* Header telemetry blocks */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-5 mb-6">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-lg border flex items-center justify-center ${
            firewallActive 
              ? 'border-green-500/30 bg-green-950/10 text-green-400' 
              : 'border-rose-500/30 bg-rose-950/10 text-rose-400 animate-spin'
          }`}>
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-200">
              CYBER_THREAT_MONITOR.LOG
            </h3>
            <p className="text-[9.5px] text-cyan-400/80 uppercase tracking-widest">
              Securing systems from OWASP vector channels
            </p>
          </div>
        </div>

        {/* Diagnostic controls */}
        <button
          onClick={triggerDiagnosticRefresh}
          disabled={isRefreshing}
          className="self-start sm:self-center flex items-center gap-2 px-3 py-1.5 rounded border border-slate-800 bg-slate-950 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all text-[10px] uppercase font-bold cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-cyan-400' : ''}`} />
          {isRefreshing ? 'RUNNING SCAN...' : 'LAUNCH SECURITY AUDIT'}
        </button>
      </div>

      {/* Primary telemetry metrics cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800/50">
          <span className="text-[8.5px] text-slate-500 uppercase tracking-widest block mb-1">CPU_LOAD:</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-bold text-slate-200">{metrics.cpuLoad}</span>
            <span className="text-[10px] text-cyan-400 font-bold">%</span>
          </div>
          <div className="h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-cyan-400 transition-all duration-500" style={{ width: `${metrics.cpuLoad}%` }} />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800/50">
          <span className="text-[8.5px] text-slate-500 uppercase tracking-widest block mb-1">MEM_ALLOC:</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-bold text-slate-200">{metrics.ramAlloc}</span>
            <span className="text-[10px] text-purple-400 font-bold">GB</span>
          </div>
          <div className="h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-purple-500 transition-all duration-500" style={{ width: `${(metrics.ramAlloc/6)*100}%` }} />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800/50">
          <span className="text-[8.5px] text-slate-500 uppercase tracking-widest block mb-1">SYS_SCANS:</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-bold text-slate-200">{metrics.scansCount}</span>
            <span className="text-[10px] text-cyan-400 font-bold">COUNT</span>
          </div>
          <div className="h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-cyan-400" style={{ width: '65%' }} />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800/50">
          <span className="text-[8.5px] text-slate-500 uppercase tracking-widest block mb-1">BREACHES_BLOCKED:</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-bold text-green-400">{metrics.breachesPrevented}</span>
            <span className="text-[10px] text-green-400 font-bold">#</span>
          </div>
          <div className="h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-green-500" style={{ width: '100%' }} />
          </div>
        </div>

      </div>

      {/* Row showing toggle switches & threats ratios */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-6">
        
        {/* Toggle Switch */}
        <div className="md:col-span-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800/40 flex items-center justify-between">
          <div>
            <span className="text-[9px] text-slate-500 uppercase tracking-widest block">ZERO_TRUST_FW:</span>
            <span className="text-xs font-bold text-slate-300 uppercase mt-1 block">
              {firewallActive ? 'PARANOID_ACTIVE' : 'DISENGAGED_WARNING'}
            </span>
          </div>
          <button 
            onClick={handleToggleFirewall}
            className="p-1 focus:outline-none cursor-pointer text-cyan-400 hover:text-cyan-300 transition-all"
            title="Toggle zero-trust firewall parameters"
          >
            {firewallActive ? (
              <ToggleRight className="w-9 h-9 text-green-500" />
            ) : (
              <ToggleLeft className="w-9 h-9 text-rose-500" />
            )}
          </button>
        </div>

        {/* Threat Meter Indicator */}
        <div className="md:col-span-8 p-4 rounded-xl bg-slate-900/60 border border-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <span className="text-[9px] text-slate-500 uppercase tracking-widest block mb-1">INTELLIGENCE_THREAT_RATING:</span>
            <div className="flex items-center gap-3">
              <span className={`text-[15px] font-black ${firewallActive ? 'text-green-400' : 'text-rose-500 animate-pulse'}`}>
                {threatRating * 100}% {firewallActive ? 'SAFE' : 'CRITICAL WARNING'}
              </span>
              <div className="flex-1 h-2 bg-slate-850 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-700 ${firewallActive ? 'bg-green-500' : 'bg-rose-500'}`} 
                  style={{ width: `${threatRating * 100}%` }} 
                />
              </div>
            </div>
          </div>
          {threatRating > 0.5 ? (
            <div className="px-3 py-1.5 rounded border border-rose-500/30 bg-rose-950/15 text-rose-400 text-[10px] font-bold flex items-center gap-1.5 animate-bounce">
              <AlertCircle className="w-3.5 h-3.5" /> RECOIL INTRUDERS_ALERT
            </div>
          ) : (
            <div className="px-3 py-1.5 rounded border border-green-500/30 bg-green-950/15 text-green-400 text-[10px] font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> ENCRYPTION OK
            </div>
          )}
        </div>

      </div>

      {/* Workspace Environment Encryption Shield */}
      <div className="p-5 rounded-xl border border-dashed border-cyan-500/20 bg-cyan-950/15 mb-6 text-slate-300">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 mt-1">
              <Lock className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <h4 className="text-xs font-black text-slate-100 uppercase tracking-widest flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-emerald-400" /> SYSTEM SECURED: REAL-TIME KEY PROTECTION ACTIVE
              </h4>
              <p className="text-[11px] leading-relaxed text-slate-400 mt-1 font-sans">
                All microservices, AI pipelines, and credential logs are fortified. Secrets like your private <code className="text-cyan-400 bg-black/40 px-1 py-0.5 rounded">GEMINI_API_KEY</code> are loaded solely inside isolated, server-side Node.js memory (<span className="text-emerald-400">process.env</span>) and never transmitted to the browser console. Full defensive cross-origin resource sharing (CORS) and dynamic double-blind SQL Injection protection blocks are locked.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start md:self-center shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[9px] font-bold text-emerald-400 tracking-wider">SECURE VAULT SEALED</span>
          </div>
        </div>
      </div>

      {/* Live running diagnostic logs ticker */}
      <div>
        <span className="text-[9.5px] text-slate-500 tracking-wider uppercase block mb-3 pl-1 flex items-center gap-1.5">
          <Radio className="w-3 h-3 text-cyan-400 animate-ping" /> SECURE AUDIT OPERATIONS TELEMETRY FEED:
        </span>
        <div className="p-4 bg-slate-950 border border-slate-900 rounded-xl h-44 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 flex flex-col gap-2 relative">
          
          {logs.map((log) => (
            <div key={log.id} className="text-[10.5px] leading-tight flex items-start gap-2 select-text border-b border-slate-900/30 pb-1.5 last:border-0 last:pb-0">
              <span className="text-slate-600 shrink-0">[{log.time}]</span>
              <span className={
                log.type === 'success' ? 'text-green-400' :
                log.type === 'warn' ? 'text-amber-400' :
                log.type === 'error' ? 'text-rose-500 font-bold' :
                'text-slate-400'
              }>
                {log.msg}
              </span>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}
