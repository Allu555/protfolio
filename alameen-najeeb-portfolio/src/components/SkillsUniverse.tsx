import { useEffect, useRef, useState } from 'react';
import { playSound } from '../utils/audio';

interface SkillTag {
  text: string;
  category: 'cyber' | 'prog' | 'web';
  x: number;
  y: number;
  z: number;
  scale: number;
  screenX: number;
  screenY: number;
  opacity: number;
  glowColor: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  size: number;
}

const SKILL_ITEMS: { text: string; category: 'cyber' | 'prog' | 'web' }[] = [
  // Programming
  { text: 'Python', category: 'prog' },
  { text: 'Java', category: 'prog' },
  { text: 'C Programming', category: 'prog' },
  { text: 'Embedded C', category: 'prog' },
  { text: 'Bash Scripting', category: 'prog' },
  { text: 'SQL', category: 'prog' },
  { text: 'HTML / CSS', category: 'prog' },
  // Cyber
  { text: 'Kali Linux', category: 'cyber' },
  { text: 'Burp Suite', category: 'cyber' },
  { text: 'Wireshark', category: 'cyber' },
  { text: 'Metasploit', category: 'cyber' },
  { text: 'OWASP Top 10', category: 'cyber' },
  { text: 'Penetration Testing', category: 'cyber' },
  { text: 'Vulnerability Assessment', category: 'cyber' },
  // Web
  { text: 'Django', category: 'web' },
  { text: 'ASP.NET', category: 'web' },
  { text: 'MySQL', category: 'web' },
];

export default function SkillsUniverse() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Core 3D parameters
  const [rotationSpeedX, setRotationSpeedX] = useState(0.003);
  const [rotationSpeedY, setRotationSpeedY] = useState(0.005);
  
  // Track dragging physics
  const isDragging = useRef(false);
  const previousMousePos = useRef({ x: 0, y: 0 });
  const targetRotationSpeed = useRef({ x: 0.003, y: 0.005 });
  const dragDeceleration = 0.95;

  // Track cursor position and explosions
  const hoverTagIdx = useRef<number | null>(null);
  const particles = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize handler
    const fitToContainer = () => {
      const parent = container;
      canvas.width = parent.clientWidth;
      canvas.height = Math.max(parent.clientHeight, 400);
    };
    fitToContainer();

    const resizeObserver = new ResizeObserver(() => fitToContainer());
    resizeObserver.observe(container);

    // Position skills uniformly on a 3D Sphere using a Fibonacci spiral
    const radius = Math.min(canvas.width, canvas.height) * 0.35;
    const count = SKILL_ITEMS.length;
    
    const tags: SkillTag[] = SKILL_ITEMS.map((item, idx) => {
      // Golden spiral algorithms
      const phi = Math.acos(-1 + (2 * idx) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      // Map color category
      let color = '#00f0ff'; // cyan
      if (item.category === 'cyber') color = '#22c55e'; // neon green / exploit alert
      if (item.category === 'web') color = '#bd00ff'; // magenta web layer

      return {
        text: item.text,
        category: item.category,
        x: Math.sin(phi) * Math.cos(theta) * radius,
        y: Math.sin(phi) * Math.sin(theta) * radius,
        z: Math.cos(phi) * radius,
        scale: 1,
        screenX: 0,
        screenY: 0,
        opacity: 1,
        glowColor: color,
      };
    });

    let angleX = 0;
    let angleY = 0;

    // Triggering particle animations on click
    const createExplosion = (x: number, y: number, color: string) => {
      playSound.accessGranted();
      for (let i = 0; i < 35; i++) {
        const speed = 1.5 + Math.random() * 5;
        const angle = Math.random() * Math.PI * 2;
        particles.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          alpha: 1,
          size: 2 + Math.random() * 4,
        });
      }
    };

    // Physics update and render loop
    let requestFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Apply decelaration to spin speeds
      if (!isDragging.current) {
        targetRotationSpeed.current.x *= dragDeceleration;
        targetRotationSpeed.current.y *= dragDeceleration;

        // Ensure a minimal aesthetic rotation doesn't die out completely
        if (Math.abs(targetRotationSpeed.current.x) < 0.001) targetRotationSpeed.current.x = 0.001;
        if (Math.abs(targetRotationSpeed.current.y) < 0.001) targetRotationSpeed.current.y = 0.0015;
      }

      const activeSpeedX = targetRotationSpeed.current.x;
      const activeSpeedY = targetRotationSpeed.current.y;

      // Trig multipliers for rotation matrices
      const cosX = Math.cos(activeSpeedX);
      const sinX = Math.sin(activeSpeedX);
      const cosY = Math.cos(activeSpeedY);
      const sinY = Math.sin(activeSpeedY);

      // 1. Cyber Grid overlay or connection lines
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.2)';
      ctx.lineWidth = 1;

      // Draw light digital grid in the sphere background
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.1, 0, Math.PI * 2);
      ctx.stroke();

      // Connect tags temporarily if they are close to build a "cyber constellation"
      for (let i = 0; i < tags.length; i++) {
        for (let j = i + 1; j < tags.length; j++) {
          const dx = tags[i].x - tags[j].x;
          const dy = tags[i].y - tags[j].y;
          const dz = tags[i].z - tags[j].z;
          const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
          
          if (dist < radius * 1.25) {
            // Draw interactive connector line
            const midZ = (tags[i].z + tags[j].z) / 2;
            const averageOpacity = Math.max(0, 0.15 * (1 + midZ / radius));
            if (averageOpacity > 0.02) {
              ctx.strokeStyle = `rgba(0, 240, 255, ${averageOpacity * 0.4})`;
              ctx.beginPath();
              ctx.moveTo(tags[i].screenX, tags[i].screenY);
              ctx.lineTo(tags[j].screenX, tags[j].screenY);
              ctx.stroke();
            }
          }
        }
      }

      // 2. Rotate to project in 3D
      tags.forEach((tag, idx) => {
        // Rotate Y Axis (yaw)
        const yRotX = tag.x * cosY - tag.z * sinY;
        const yRotZ = tag.z * cosY + tag.x * sinY;

        // Rotate X Axis (pitch)
        const xRotY = tag.y * cosX - yRotZ * sinX;
        const xRotZ = yRotZ * cosX + tag.y * sinX;

        // Store back rotated coordinates
        tag.x = yRotX;
        tag.y = xRotY;
        tag.z = xRotZ;

        // Perspective projection calculation
        const perspective = 1000;
        const cameraDistance = radius * 2.3;
        const depthRatio = perspective / (perspective + cameraDistance - xRotZ);

        tag.screenX = cx + yRotX * depthRatio;
        tag.screenY = cy + xRotY * depthRatio;
        tag.scale = depthRatio * 1.15;
        // Map depth visibility
        tag.opacity = Math.max(0.15, (perspective - (radius - xRotZ)) / perspective);
      });

      // Sort tags by Z (back to front) to prevent rendering overlaps
      const sortedTags = [...tags].sort((a, b) => a.z - b.z);

      // Render tags
      sortedTags.forEach((tag) => {
        ctx.save();

        const isHovered = (hoverTagIdx.current !== null && 
                           tags[hoverTagIdx.current].text === tag.text);

        // Calculate size base
        const baseFontSize = isHovered ? 17 : 14;
        const fontSize = Math.round(baseFontSize * tag.scale);

        ctx.font = `600 ${fontSize}px var(--font-sans), system-ui`;
        
        // Add subtle shadows of code glow
        ctx.shadowBlur = isHovered ? 18 : 6;
        ctx.shadowColor = tag.glowColor;

        // Adjust color based on position depth
        const hexToRgb = (hex: string) => {
          const res = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
          return res ? `${parseInt(res[1], 16)}, ${parseInt(res[2], 16)}, ${parseInt(res[3], 16)}` : '0,240,255';
        };

        const rgb = hexToRgb(tag.glowColor);
        // Base opacity drops value the further back the tag is
        const finalOpacity = isHovered ? 1 : tag.opacity;
        ctx.fillStyle = `rgba(${rgb}, ${finalOpacity})`;

        // Draw a glowing border/capsule around the hovered item
        if (isHovered) {
          const textMetric = ctx.measureText(tag.text);
          const blockW = textMetric.width + 16;
          const blockH = fontSize + 12;

          ctx.strokeStyle = tag.glowColor;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(tag.screenX - blockW / 2, tag.screenY - blockH / 2, blockW, blockH, 6);
          ctx.stroke();

          // Capsule translucent background fill (high-contrast solid fill for light mode, light translucent for dark mode)
          const isLightTheme = document.documentElement.classList.contains('theme-light');
          ctx.fillStyle = `rgba(${rgb}, ${isLightTheme ? 0.9 : 0.15})`;
          ctx.fill();
          
          // Re-trigger text color to white on hover
          ctx.fillStyle = '#ffffff';
        }

        // Draw text
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tag.text, tag.screenX, tag.screenY);

        ctx.restore();
      });

      // 3. Render cyber explosions
      particles.current.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05; // gravity pull
        p.alpha -= 0.02;

        if (p.alpha <= 0) {
          particles.current.splice(idx, 1);
          return;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      requestFrameId = requestAnimationFrame(render);
    };

    render();

    // Interaction Listeners
    const handleMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      previousMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      if (isDragging.current) {
        const deltaX = e.clientX - previousMousePos.current.x;
        const deltaY = e.clientY - previousMousePos.current.y;

        // Custom rotational torque forces
        targetRotationSpeed.current.x = deltaY * 0.0004;
        targetRotationSpeed.current.y = deltaX * 0.0004;

        previousMousePos.current = { x: e.clientX, y: e.clientY };
      } else {
        // Hover audit
        let foundIdx: number | null = null;
        for (let i = 0; i < tags.length; i++) {
          const t = tags[i];
          const textW = ctx.measureText(t.text).width + 20;
          const textH = 25;

          // Check click radius of tags
          if (
            mouseX > t.screenX - textW / 2 &&
            mouseX < t.screenX + textW / 2 &&
            mouseY > t.screenY - textH / 2 &&
            mouseY < t.screenY + textH / 2 &&
            t.z > radius * -0.5 // only hoverable elements on matching front shell
          ) {
            foundIdx = i;
            break;
          }
        }

        if (foundIdx !== hoverTagIdx.current) {
          if (foundIdx !== null) {
            playSound.hover();
          }
          hoverTagIdx.current = foundIdx;
          canvas.style.cursor = foundIdx !== null ? 'pointer' : 'default';
        }
      }
    };

    const handleMouseUp = (e: MouseEvent) => {
      isDragging.current = false;
    };

    const handleCanvasClick = (e: MouseEvent) => {
      if (hoverTagIdx.current !== null) {
        const tag = tags[hoverTagIdx.current];
        setSelectedTag(tag.text);
        createExplosion(tag.screenX, tag.screenY, tag.glowColor);
      }
    };

    // Touch Support for Mobile
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      isDragging.current = true;
      previousMousePos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches[0].clientX;
      const clientY = e.touches[0].clientY;
      
      if (isDragging.current) {
        const deltaX = clientX - previousMousePos.current.x;
        const deltaY = clientY - previousMousePos.current.y;
        
        targetRotationSpeed.current.x = deltaY * 0.0006;
        targetRotationSpeed.current.y = deltaX * 0.0006;
        
        previousMousePos.current = { x: clientX, y: clientY };
      }
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('click', handleCanvasClick);
    
    // Mobile Touch binds
    canvas.addEventListener('touchstart', handleTouchStart);
    canvas.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      cancelAnimationFrame(requestFrameId);
      resizeObserver.disconnect();
      canvas.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      canvas.removeEventListener('click', handleCanvasClick);
      
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full aspect-square max-w-lg mx-auto flex items-center justify-center">
      <canvas 
        ref={canvasRef} 
        className="w-full h-full select-none cursor-grab active:cursor-grabbing max-h-[500px]"
      />
      {/* Dynamic details ticker */}
      {selectedTag && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 border border-cyan-500/30 bg-slate-950/80 backdrop-blur-md rounded-lg text-xs font-mono text-cyan-400 flex items-center gap-2 shadow-lg animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
          ACTIVE CLUSTER SELECTED: {selectedTag.toUpperCase()}
          <button 
            onClick={() => setSelectedTag(null)}
            className="ml-3 hover:text-white transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
