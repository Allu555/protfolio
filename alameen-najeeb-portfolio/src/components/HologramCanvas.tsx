import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HologramCanvasProps {
  intensity?: number;
  theme?: 'neon' | 'matrix' | 'amber' | 'crimson' | 'light';
}

export default function HologramCanvas({ intensity = 1, theme = 'neon' }: HologramCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const isLight = theme === 'light';
    
    // Create SCENE
    const scene = new THREE.Scene();
    
    // Smooth fog transition: match general document background perfectly
    const fogHexColor = isLight ? 0xf8fafc : 0x020208;
    scene.fog = new THREE.FogExp2(fogHexColor, 0.045);

    // Create CAMERA
    const width = container.clientWidth;
    const height = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 15;

    // Create RENDERER
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Match clear color
    renderer.setClearColor(fogHexColor, isLight ? 1.0 : 0.0);
    container.appendChild(renderer.domElement);

    // Create Hologram Main Group
    const hologramGroup = new THREE.Group();
    scene.add(hologramGroup);

    // Adaptive Colors based on theme context
    let coreColorHex = 0x00f0ff; // Default Cyan
    let accentColorHex = 0xbd00ff; // Default Purple/Magenta
    let particleColor1 = 0x00f0ff;
    let particleColor2 = 0xbd00ff;
    let particleColor3 = 0x1e3a8a;

    if (isLight) {
      coreColorHex = 0x0284c7; // High contrast dark cyber blue
      accentColorHex = 0x7c3aed; // High contrast violet
      particleColor1 = 0x0284c7;
      particleColor2 = 0x7c3aed;
      particleColor3 = 0x475569;
    } else if (theme === 'matrix') {
      coreColorHex = 0x22c55e;
      accentColorHex = 0x4ade80;
      particleColor1 = 0x22c55e;
      particleColor2 = 0x16a34a;
      particleColor3 = 0x052e16;
    } else if (theme === 'amber') {
      coreColorHex = 0xf59e0b;
      accentColorHex = 0xea580c;
      particleColor1 = 0xf39c12;
      particleColor2 = 0xd35400;
      particleColor3 = 0x7e5109;
    } else if (theme === 'crimson') {
      coreColorHex = 0xf43f5e;
      accentColorHex = 0x9333ea;
      particleColor1 = 0xf43f5e;
      particleColor2 = 0xbe123c;
      particleColor3 = 0x4c0519;
    }

    // 1. Cyber core wireframe structure
    const coreGeometry = new THREE.IcosahedronGeometry(2.8, 1);
    const coreWireframe = new THREE.WireframeGeometry(coreGeometry);
    const coreMaterial = new THREE.LineBasicMaterial({
      color: coreColorHex,
      transparent: true,
      opacity: (isLight ? 0.85 : 0.7) * intensity,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending
    });
    const coreLines = new THREE.LineSegments(coreWireframe, coreMaterial);
    hologramGroup.add(coreLines);

    // 2. Secondary nested wireframe structure
    const innerGeometry = new THREE.OctahedronGeometry(1.6, 0);
    const innerWireframe = new THREE.WireframeGeometry(innerGeometry);
    const innerMaterial = new THREE.LineBasicMaterial({
      color: accentColorHex,
      transparent: true,
      opacity: (isLight ? 0.95 : 0.9) * intensity,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending
    });
    const innerLines = new THREE.LineSegments(innerWireframe, innerMaterial);
    hologramGroup.add(innerLines);

    // 3. Cyber Scanner Rings
    const ringGroup = new THREE.Group();
    hologramGroup.add(ringGroup);

    const ringCount = 3;
    const rings: THREE.Line[] = [];
    const ringMaterials: THREE.LineBasicMaterial[] = [];

    for (let i = 0; i < ringCount; i++) {
      const radius = 3.8 + i * 1.1;
      const segments = 64;
      const ringGeo = new THREE.BufferGeometry();
      const vertices: number[] = [];

      for (let j = 0; j <= segments; j++) {
        const theta = (j / segments) * Math.PI * 2;
        vertices.push(Math.cos(theta) * radius, Math.sin(theta) * radius, 0);
      }

      ringGeo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
      
      const isTeal = i % 2 === 0;
      const ringMat = new THREE.LineBasicMaterial({
        color: isTeal ? coreColorHex : accentColorHex,
        transparent: true,
        opacity: (isLight ? 0.65 : 0.45) * intensity,
        blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending
      });
      
      const ring = new THREE.Line(ringGeo, ringMat);
      
      // Randomly tilt the orbits
      ring.rotation.x = Math.random() * Math.PI;
      ring.rotation.y = Math.random() * Math.PI;
      
      ringGroup.add(ring);
      rings.push(ring);
      ringMaterials.push(ringMat);
    }

    // 4. Large Glowing Dynamic Particle Cloud
    const particleCount = 1200;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const factorRandoms = new Float32Array(particleCount);

    const color1 = new THREE.Color(particleColor1);
    const color2 = new THREE.Color(particleColor2);
    const color3 = new THREE.Color(particleColor3);

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const u = Math.random() * 2 - 1;
      const radius = 4 + Math.random() * 9;
      
      const x = Math.sqrt(1 - u * u) * Math.cos(angle) * radius;
      const y = Math.sqrt(1 - u * u) * Math.sin(angle) * radius;
      const z = u * radius;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Color gradients corresponding to locations
      const mixedColor = new THREE.Color();
      const ratio = Math.random();
      if (ratio < 0.4) {
        mixedColor.lerpColors(color1, color2, ratio / 0.4);
      } else {
        mixedColor.lerpColors(color2, color3, (ratio - 0.4) / 0.6);
      }

      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;

      speeds[i] = 0.5 + Math.random() * 1.5;
      factorRandoms[i] = Math.random();
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom adaptive glowing particle dot texture using canvas program
    const createCircleTexture = () => {
      const size = 16;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
        if (isLight) {
          grad.addColorStop(0, 'rgba(3, 105, 161, 1)');
          grad.addColorStop(0.3, 'rgba(124, 58, 237, 0.85)');
          grad.addColorStop(1, 'rgba(248, 250, 252, 0)');
        } else {
          grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
          grad.addColorStop(0.3, 'rgba(0, 240, 255, 0.7)');
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const particleMat = new THREE.PointsMaterial({
      size: isLight ? 0.22 : 0.16,
      map: createCircleTexture(),
      vertexColors: true,
      transparent: true,
      opacity: (isLight ? 0.95 : 0.9) * intensity,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 5. Grid helper in 3D representing virtual security firewall matrix
    const gridColor1 = isLight ? 0x94a3b8 : 0x1e3a8a;
    const gridColor2 = isLight ? 0xe2e8f0 : 0x020617;
    const gridHelper = new THREE.GridHelper(30, 30, gridColor1, gridColor2);
    gridHelper.position.y = -7;
    gridHelper.material.opacity = isLight ? 0.35 : 0.25;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // MOUSE EVENTS FOR ROTATION PARALLAX
    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      
      mouseRef.current.targetX = x * 2.8;
      mouseRef.current.targetY = y * 2.8;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // RESIZE AGENT
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    // ANIMATE RENDER LOOP
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth lerp for mouse parallax
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Rotate hologram Core group
      hologramGroup.rotation.y = elapsedTime * 0.15;
      hologramGroup.rotation.x = elapsedTime * 0.08;

      // Spin internal structures in opposite direction
      coreLines.rotation.y = -elapsedTime * 0.22;
      innerLines.rotation.z = elapsedTime * 0.35;

      // Oscillate scanner rings representing frequency adjustments
      rings.forEach((ring, idx) => {
        const sign = idx % 2 === 0 ? 1 : -1;
        ring.rotation.x += 0.004 * sign;
        ring.rotation.y -= 0.002 * sign;
        
        const scaleVal = 1 + Math.sin(elapsedTime * 1.5 + idx) * 0.03;
        ring.scale.set(scaleVal, scaleVal, scaleVal);
      });

      // Slowly rotate particle field
      particles.rotation.y = elapsedTime * 0.05;
      particles.rotation.x = elapsedTime * 0.02;

      // Apply mouse parallax offsets directly on camera & group positions
      camera.position.x += (mouseRef.current.x - camera.position.x) * 0.05;
      camera.position.y += (mouseRef.current.y - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      // Pulse core colors slightly simulating power surges
      const pulseColor = Math.abs(Math.sin(elapsedTime * 1.8));
      if (!isLight) {
        coreMaterial.color.setHex(pulseColor > 0.5 ? 0x00f0ff : 0x00a3ff);
      } else {
        coreMaterial.color.setHex(pulseColor > 0.5 ? 0x0284c7 : 0x0369a1);
      }

      renderer.render(scene, camera);
    };

    animate();

    // CLEANUP
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      
      coreGeometry.dispose();
      coreWireframe.dispose();
      coreMaterial.dispose();
      innerGeometry.dispose();
      innerWireframe.dispose();
      innerMaterial.dispose();
      ringMaterials.forEach((mat) => mat.dispose());
      rings.forEach((ring) => ring.geometry.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [intensity, theme]);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full select-none z-0 pointer-events-auto"
      id="hologram-viewport"
    />
  );
}
