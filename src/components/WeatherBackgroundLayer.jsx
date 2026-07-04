import React, { useRef, useEffect } from 'react';
import { getConditionColors, interpolateHSL } from '../utils/conditions';

const PARTICLE_COUNT = {
  sun: 30,
  stars: 40,
  rain: 80,
  drizzle: 50,
  snow: 60,
  clouds: 12,
  thunder: 90,
  fog: 8,
};

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function createParticles(type, width, height) {
  const count = PARTICLE_COUNT[type] || 30;
  const particles = [];

  for (let i = 0; i < count; i++) {
    switch (type) {
      case 'sun':
        particles.push({
          x: randomBetween(0, width),
          y: randomBetween(0, height),
          size: randomBetween(2, 5),
          speed: randomBetween(0.2, 0.6),
          angle: randomBetween(0, Math.PI * 2),
          opacity: randomBetween(0.15, 0.4),
        });
        break;
      case 'stars':
        particles.push({
          x: randomBetween(0, width),
          y: randomBetween(0, height * 0.7),
          size: randomBetween(1, 2.5),
          twinkle: randomBetween(0, Math.PI * 2),
          speed: randomBetween(0.02, 0.05),
        });
        break;
      case 'rain':
      case 'drizzle':
      case 'thunder':
        particles.push({
          x: randomBetween(0, width),
          y: randomBetween(-height, height),
          length: type === 'drizzle' ? randomBetween(8, 14) : randomBetween(12, 22),
          speed: type === 'drizzle' ? randomBetween(4, 7) : randomBetween(8, 14),
          opacity: randomBetween(0.2, 0.5),
        });
        break;
      case 'snow':
        particles.push({
          x: randomBetween(0, width),
          y: randomBetween(-height, height),
          size: randomBetween(2, 5),
          speed: randomBetween(0.5, 1.5),
          drift: randomBetween(-0.5, 0.5),
          opacity: randomBetween(0.4, 0.8),
        });
        break;
      case 'clouds':
        particles.push({
          x: randomBetween(-100, width),
          y: randomBetween(height * 0.05, height * 0.45),
          width: randomBetween(80, 160),
          height: randomBetween(30, 50),
          speed: randomBetween(0.15, 0.4),
          opacity: randomBetween(0.08, 0.18),
        });
        break;
      case 'fog':
        particles.push({
          x: randomBetween(-200, width),
          y: randomBetween(height * 0.2, height * 0.8),
          width: randomBetween(200, 400),
          height: randomBetween(20, 40),
          speed: randomBetween(0.1, 0.25),
          opacity: randomBetween(0.05, 0.12),
        });
        break;
      default:
        break;
    }
  }

  return particles;
}

function drawParticles(ctx, type, particles, width, height, extras = {}) {
  ctx.save();

  switch (type) {
    case 'sun': {
      const { sunRotation = 0 } = extras;
      const cx = width * 0.85;
      const cy = height * 0.12;
      const rayCount = 12;
      ctx.strokeStyle = 'rgba(255, 200, 50, 0.25)';
      ctx.lineWidth = 2;
      for (let i = 0; i < rayCount; i++) {
        const angle = sunRotation + (i / rayCount) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * 30, cy + Math.sin(angle) * 30);
        ctx.lineTo(cx + Math.cos(angle) * 55, cy + Math.sin(angle) * 55);
        ctx.stroke();
      }
      particles.forEach((p) => {
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;
        if (p.x < 0 || p.x > width) p.angle = Math.PI - p.angle;
        if (p.y < 0 || p.y > height) p.angle = -p.angle;
        ctx.fillStyle = `rgba(255, 210, 80, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }
    case 'stars':
      particles.forEach((p) => {
        p.twinkle += p.speed;
        const alpha = 0.3 + Math.sin(p.twinkle) * 0.3;
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    case 'rain':
    case 'drizzle':
    case 'thunder':
      ctx.strokeStyle = type === 'thunder' ? 'rgba(180, 200, 255, 0.45)' : 'rgba(100, 150, 220, 0.4)';
      ctx.lineWidth = type === 'drizzle' ? 1 : 1.5;
      particles.forEach((p) => {
        p.y += p.speed;
        p.x += type === 'thunder' ? 1.5 : 0.5;
        if (p.y > height) {
          p.y = randomBetween(-50, -10);
          p.x = randomBetween(0, width);
        }
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + (type === 'drizzle' ? 1 : 2), p.y + p.length);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
      break;
    case 'snow':
      particles.forEach((p) => {
        p.y += p.speed;
        p.x += p.drift + Math.sin(p.y * 0.01) * 0.3;
        if (p.y > height) {
          p.y = randomBetween(-20, -5);
          p.x = randomBetween(0, width);
        }
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    case 'clouds':
      particles.forEach((p) => {
        p.x += p.speed;
        if (p.x > width + 100) p.x = -p.width - 50;
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.width * 0.5, p.height * 0.5, 0, 0, Math.PI * 2);
        ctx.ellipse(p.x + p.width * 0.3, p.y - p.height * 0.2, p.width * 0.35, p.height * 0.4, 0, 0, Math.PI * 2);
        ctx.ellipse(p.x - p.width * 0.25, p.y + p.height * 0.1, p.width * 0.3, p.height * 0.35, 0, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    case 'fog':
      particles.forEach((p) => {
        p.x += p.speed;
        if (p.x > width + 200) p.x = -p.width;
        const grad = ctx.createLinearGradient(p.x, p.y, p.x + p.width, p.y);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(0.5, `rgba(255,255,255,${p.opacity})`);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(p.x, p.y, p.width, p.height);
      });
      break;
    default:
      break;
  }

  ctx.restore();
}

export default function WeatherBackgroundLayer({ activeCondition = 'clear', isDay = true }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    currentCondition: activeCondition,
    targetCondition: activeCondition,
    transition: 1,
    sunRotation: 0,
    flashOpacity: 0,
    flashTimer: 0,
    particles: {},
    paused: false,
    reducedMotion: false,
    frameId: null,
    lastFrame: 0,
  });

  useEffect(() => {
    const state = stateRef.current;
    if (activeCondition !== state.targetCondition) {
      state.targetCondition = activeCondition;
      state.transition = 0;
    }
  }, [activeCondition]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const state = stateRef.current;
    state.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const types = ['sun', 'stars', 'rain', 'drizzle', 'snow', 'clouds', 'thunder', 'fog'];
      types.forEach((type) => {
        state.particles[type] = createParticles(type, w, h);
      });
    };

    const handleVisibility = () => {
      state.paused = document.visibilityState === 'hidden';
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);

    const loop = (timestamp) => {
      state.frameId = requestAnimationFrame(loop);

      if (state.paused) return;

      const elapsed = timestamp - state.lastFrame;
      if (elapsed < 32) return;
      state.lastFrame = timestamp;

      const ctx = canvas.getContext('2d');
      const w = window.innerWidth;
      const h = window.innerHeight;

      if (state.transition < 1) {
        state.transition = Math.min(1, state.transition + 0.05);
        if (state.transition >= 1) {
          state.currentCondition = state.targetCondition;
        }
      }

      const fromColors = getConditionColors(state.currentCondition, isDay);
      const toColors = getConditionColors(state.targetCondition, isDay);
      const bg = state.transition < 1
        ? interpolateHSL(fromColors, toColors, state.transition)
        : toColors.bg;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = state.reducedMotion ? toColors.bg : bg;
      ctx.fillRect(0, 0, w, h);

      if (state.reducedMotion) return;

      const fromParticle = fromColors.particle;
      const toParticle = toColors.particle;
      const blendFrom = state.transition < 1 ? 1 - state.transition : 0;
      const blendTo = state.transition < 1 ? state.transition : 1;

      state.sunRotation += 0.003;

      if (state.targetCondition === 'thunder' || state.currentCondition === 'thunder') {
        state.flashTimer -= 1;
        if (state.flashTimer <= 0) {
          state.flashOpacity = Math.random() > 0.92 ? 0.35 : 0;
          state.flashTimer = randomBetween(60, 180);
        } else if (state.flashOpacity > 0) {
          state.flashOpacity *= 0.85;
        }
      } else {
        state.flashOpacity = 0;
      }

      if (blendFrom > 0.01) {
        ctx.globalAlpha = blendFrom;
        drawParticles(ctx, fromParticle, state.particles[fromParticle] || [], w, h, {
          sunRotation: state.sunRotation,
        });
      }

      ctx.globalAlpha = blendTo;
      drawParticles(ctx, toParticle, state.particles[toParticle] || [], w, h, {
        sunRotation: state.sunRotation,
      });
      ctx.globalAlpha = 1;

      if (state.flashOpacity > 0.01) {
        ctx.fillStyle = `rgba(255, 255, 255, ${state.flashOpacity})`;
        ctx.fillRect(0, 0, w, h);
      }
    };

    state.frameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(state.frameId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [isDay]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
}
