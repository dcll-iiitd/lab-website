import { useEffect } from 'react';

export default function SphereAnimation() {
  useEffect(() => {
    const canvas = document.getElementById('sphereCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;

    // Config
    const globeRadius = 140;
    const globeColor = '#8e44ad';
    const nodeCount = 80;
    const connectionDistance = 45;
    const rotationSpeed = 0.005;

    // State
    let nodes = [];
    let angleX = 0;
    let angleY = 0;
    let mouseX = 0;
    let mouseY = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
    }

    class Node3D {
      constructor() {
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos(Math.random() * 2 - 1);

        this.x = globeRadius * Math.sin(phi) * Math.cos(theta);
        this.y = globeRadius * Math.sin(phi) * Math.sin(theta);
        this.z = globeRadius * Math.cos(phi);

        this.baseSize = Math.random() * 1.5 + 0.5;
        this.pulseTimer = Math.random() * 100;
      }

      rotate(angleX, angleY) {
        let tempX = this.x * Math.cos(angleY) - this.z * Math.sin(angleY);
        let tempZ = this.x * Math.sin(angleY) + this.z * Math.cos(angleY);
        this.x = tempX;
        this.z = tempZ;

        let tempY = this.y * Math.cos(angleX) - this.z * Math.sin(angleX);
        tempZ = this.y * Math.sin(angleX) + this.z * Math.cos(angleX);
        this.y = tempY;
        this.z = tempZ;
      }

      draw() {
        const scale = 300 / (300 + this.z);
        const projX = width / 2 + this.x * scale;
        const projY = height / 2 + this.y * scale;

        const alpha = Math.max(0.1, (this.z + globeRadius) / (2 * globeRadius));

        ctx.beginPath();
        ctx.arc(projX, projY, this.baseSize * scale, 0, Math.PI * 2);
        ctx.fillStyle = globeColor;
        ctx.globalAlpha = alpha;
        ctx.fill();

        this.pulseTimer += 0.1;
        if (Math.sin(this.pulseTimer) > 0.95) {
          ctx.beginPath();
          ctx.arc(projX, projY, this.baseSize * scale * 4, 0, Math.PI * 2);
          ctx.fillStyle = globeColor;
          ctx.globalAlpha = alpha * 0.3;
          ctx.fill();
        }

        return { x: projX, y: projY, z: this.z, scale: scale };
      }
    }

    function init() {
      resize();
      nodes = [];
      for (let i = 0; i < nodeCount; i++) {
        nodes.push(new Node3D());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      let targetAngleX = (mouseY - height / 2) * 0.0001;
      let targetAngleY = (mouseX - width / 2) * 0.0001;

      angleX += (targetAngleX - angleX) * 0.05 + rotationSpeed * 0.2;
      angleY += (targetAngleY - angleY) * 0.05 + rotationSpeed;

      nodes.sort((a, b) => b.z - a.z);

      const projectedNodes = [];

      nodes.forEach((node) => {
        node.rotate(angleX * 0.3, angleY * 0.3);
        projectedNodes.push(node.draw());
      });

      ctx.globalAlpha = 1;
      for (let i = 0; i < projectedNodes.length; i++) {
        for (let j = i + 1; j < projectedNodes.length; j++) {
          const p1 = projectedNodes[i];
          const p2 = projectedNodes[j];

          if (p1.z < -50 || p2.z < -50) continue;

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance * p1.scale) {
            ctx.beginPath();
            ctx.strokeStyle = globeColor;
            ctx.globalAlpha =
              (1 - dist / (connectionDistance * p1.scale)) *
              ((p1.z + globeRadius) / (2 * globeRadius)) *
              0.4;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    }

    window.addEventListener('resize', init);
    canvas.parentElement.addEventListener('mousemove', (e) => {
      const rect = canvas.parentElement.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    });

    init();
    animate();

    return () => {
      window.removeEventListener('resize', init);
    };
  }, []);

  return (
    <div
      id="sphere-container"
      className="w-full h-96 bg-slate-50 rounded-3xl border border-purple-600/20 relative overflow-hidden flex items-center justify-center cursor-move"
    >
      <canvas id="sphereCanvas" className="absolute inset-0 w-full h-full"></canvas>

      <div className="absolute bottom-6 left-6 z-10">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-purple-600 animate-pulse"></div>
          <span className="text-xs font-bold text-purple-600 uppercase tracking-widest">
            Distributed ML
          </span>
        </div>
        <div className="text-[10px] text-slate-400 font-mono">Research at: DCLL IIIT-Delhi</div>
      </div>
    </div>
  );
}
