import { useEffect, useRef } from 'react';

interface MatrixRainProps {
  color?: string;
  speed?: number;
}

export default function MatrixRain({ color = '#0f0', speed = 1 }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fill screen bounds
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Characters library (Japanese Katakana, Cypher, Alphanumeric codes)
    const characters = 'ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890XYZ$%#@&*+-=<>:/';
    const charArray = characters.split('');

    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);

    // Initialize drop tracking structure
    const drops: number[] = [];
    for (let x = 0; x < columns; x++) {
      drops[x] = Math.random() * -100; // staggered start offsets
    }

    let frameId: number;
    let lastRenderTime = 0;
    const interval = 30 / speed; // Framerate controller

    // Draw frame
    const draw = (currentTime: number) => {
      frameId = requestAnimationFrame(draw);

      if (currentTime - lastRenderTime < interval) return;
      lastRenderTime = currentTime;

      // Draw faint black background to accumulate traces and trails
      ctx.fillStyle = 'rgba(2, 6, 23, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Setup font
      ctx.font = `600 ${fontSize}px system-ui`;

      // Set glyph colors or fallback
      let mainColor = color;
      let glowColor = 'rgba(34, 197, 94, 0.45)'; // fallback green
      
      if (color.startsWith('#')) {
        // Simple neon maps
        if (color === '#00f0ff') glowColor = 'rgba(0, 240, 255, 0.45)';
        if (color === '#bd00ff') glowColor = 'rgba(189, 0, 255, 0.45)';
      }

      for (let i = 0; i < drops.length; i++) {
        // Pick random glyph
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        
        ctx.save();
        ctx.shadowBlur = 10;
        ctx.shadowColor = mainColor;

        // Make the topmost glyph bright white for standard terminal aesthetics, remainder custom colored
        if (Math.random() > 0.975) {
          ctx.fillStyle = '#ffffff';
        } else {
          ctx.fillStyle = mainColor;
        }

        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);
        ctx.restore();

        // Increment drop speed
        if (y > canvas.height && Math.random() > 0.98) {
          drops[i] = 0;
        } else {
          drops[i] += 1;
        }
      }
    };

    frameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [color, speed]);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full object-cover select-none pointer-events-none z-0 opacity-45"
      id="matrix-rain-overlay"
    />
  );
}
