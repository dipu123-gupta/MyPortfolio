import React, { useEffect, useRef } from "react";

export const BackgroundEffects: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    // const maxParticles = Math.min(120, Math.floor((width * height) / 12000));
    const maxParticles = Math.min(
      width < 768 ? 25 : 65,
      Math.floor((width * height) / 18000),
    );
    const connectionDistance = 120;
    const mouse = { x: -1000, y: -1000, radius: 160 };

    // Neon particle colors
    const colors = [
      { r: 6, g: 182, b: 212 }, // cyan
      { r: 124, g: 58, b: 237 }, // purple
      { r: 37, g: 99, b: 235 }, // blue
      { r: 217, g: 70, b: 239 }, // pink
    ];

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      baseAlpha: number;
      alpha: number;
      color: { r: number; g: number; b: number };

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * Math.min(height, 2000);
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 1.8 + 0.6;
        this.baseAlpha = Math.random() * 0.35 + 0.1;
        this.alpha = this.baseAlpha;
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x += Math.cos(angle) * force * 2;
          this.y += Math.sin(angle) * force * 2;
          this.alpha = Math.min(0.9, this.baseAlpha + force * 0.5);
        } else {
          if (this.alpha > this.baseAlpha) this.alpha -= 0.008;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        const { r, g, b } = this.color;
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.alpha})`;
        context.fill();
      }
    }

    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      // mouse.y = e.clientY + window.scrollY;
      mouse.y = e.clientY;
    };

    const onMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("resize", onResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.update();
        p1.draw(ctx);

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const alpha =
              (1.0 - dist / connectionDistance) *
              0.1 *
              Math.min(p1.alpha, p2.alpha);
            const { r, g, b } = p1.color;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Canvas for Colored Particle System */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(6,182,212,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6,182,212,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Aurora Spot 1 - Top Left Blue */}
      <div className="absolute top-[5%] left-[5%] w-[50vw] h-[50vw] max-w-[700px] rounded-full bg-gradient-to-tr from-primary/12 via-secondary/6 to-transparent blur-[130px] animate-float-slow pointer-events-none" />

      {/* Aurora Spot 2 - Center Right Purple */}
      <div
        className="absolute top-[35%] right-[5%] w-[55vw] h-[55vw] max-w-[750px] rounded-full bg-gradient-to-bl from-secondary/10 via-neon-pink/5 to-transparent blur-[150px] animate-float-medium pointer-events-none"
        style={{ animationDelay: "-3s" }}
      />

      {/* Aurora Spot 3 - Bottom Left Cyan */}
      <div
        className="absolute bottom-[5%] left-[10%] w-[45vw] h-[45vw] max-w-[600px] rounded-full bg-gradient-to-r from-accent/8 to-transparent blur-[110px] animate-float-fast pointer-events-none"
        style={{ animationDelay: "-6s" }}
      />

      {/* Aurora Spot 4 - Mid top magenta accent */}
      <div
        className="absolute top-[20%] left-[45%] w-[30vw] h-[30vw] max-w-[400px] rounded-full bg-gradient-to-br from-neon-pink/6 to-transparent blur-[90px] animate-float-medium pointer-events-none"
        style={{ animationDelay: "-9s" }}
      />

      {/* Meteor Trails */}
      <div
        className="absolute left-[25%] top-[-100px] w-[1px] h-[90px] bg-gradient-to-b from-accent to-transparent rotate-[45deg] animate-meteor"
        style={{ animationDelay: "1s", animationDuration: "7s" }}
      />
      <div
        className="absolute left-[55%] top-[-100px] w-[1px] h-[110px] bg-gradient-to-b from-secondary to-transparent rotate-[45deg] animate-meteor"
        style={{ animationDelay: "3.5s", animationDuration: "9s" }}
      />
      <div
        className="absolute left-[80%] top-[-100px] w-[1px] h-[70px] bg-gradient-to-b from-primary to-transparent rotate-[45deg] animate-meteor"
        style={{ animationDelay: "5.5s", animationDuration: "6s" }}
      />
      <div
        className="absolute left-[10%] top-[-100px] w-[1px] h-[60px] bg-gradient-to-b from-neon-pink/80 to-transparent rotate-[45deg] animate-meteor"
        style={{ animationDelay: "8s", animationDuration: "8s" }}
      />
    </div>
  );
};
