import React, { useEffect, useRef } from 'react';

export default function NeuralCanvas({ enabled = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let layers = [];
    let pulses = [];
    let rafId = null;
    let isVisible = true;
    let resizeTimer = null;

    const LAYER_SIZES = [4, 6, 6, 4];
    const PULSE_COLORS = ['#a855f7', '#3b82f6', '#00d4ff', '#60a5fa', '#c084fc'];
    const H_PADDING = 70;
    const V_MARGIN_RATIO = 0.16;

    function setupLayers() {
      const usableW = Math.max(200, W - 2 * H_PADDING);
      const usableH = H * (1 - 2 * V_MARGIN_RATIO);
      const topY = H * V_MARGIN_RATIO;

      layers = LAYER_SIZES.map((size, layerIdx) => {
        const x = H_PADDING + (layerIdx / (LAYER_SIZES.length - 1)) * usableW;
        const nodes = [];
        const spacing = usableH / (size + 1);
        for (let i = 0; i < size; i++) {
          nodes.push({
            x,
            y: topY + spacing * (i + 1),
            glow: 0,
            layerIdx,
            idx: i,
          });
        }
        return nodes;
      });
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(W * dpr));
      canvas.height = Math.max(1, Math.floor(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      setupLayers();
    }

    function spawnPulse() {
      if (!layers.length) return;
      const path = [];
      let currentLayerIdx = 0;
      let currentNode = layers[0][Math.floor(Math.random() * layers[0].length)];
      path.push(currentNode);

      while (currentLayerIdx < layers.length - 1) {
        currentLayerIdx++;
        const nextLayer = layers[currentLayerIdx];
        const nextNode = nextLayer[Math.floor(Math.random() * nextLayer.length)];
        path.push(nextNode);
        currentNode = nextNode;
      }

      pulses.push({
        path,
        segIdx: 0,
        progress: 0,
        speed: 0.008 + Math.random() * 0.007,
        color: PULSE_COLORS[Math.floor(Math.random() * PULSE_COLORS.length)],
      });
    }

    function draw() {
      if (!isVisible) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, W, H);

      for (let l = 0; l < layers.length - 1; l++) {
        for (const a of layers[l]) {
          for (const b of layers[l + 1]) {
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.09)';
            ctx.lineWidth = 1;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        const from = p.path[p.segIdx];
        const to = p.path[p.segIdx + 1];

        ctx.beginPath();
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 2;
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
        ctx.globalAlpha = 1;

        const x = from.x + (to.x - from.x) * p.progress;
        const y = from.y + (to.y - from.y) * p.progress;

        const grad = ctx.createRadialGradient(x, y, 0, x, y, 15);
        grad.addColorStop(0, p.color);
        grad.addColorStop(0.5, `${p.color}AA`);
        grad.addColorStop(1, `${p.color}00`);
        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.arc(x, y, 15, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = '#ffffff';
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        from.glow = Math.max(from.glow, 0.8);
        p.progress += p.speed;
        if (p.progress >= 1) {
          to.glow = Math.max(to.glow, 1);
          p.progress = 0;
          p.segIdx++;
          if (p.segIdx >= p.path.length - 1) {
            pulses.splice(i, 1);
          }
        }
      }

      for (const layer of layers) {
        for (const n of layer) {
          if (n.glow > 0.02) {
            const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 22);
            halo.addColorStop(0, `rgba(139, 92, 246, ${0.42 * n.glow})`);
            halo.addColorStop(1, 'rgba(139, 92, 246, 0)');
            ctx.beginPath();
            ctx.fillStyle = halo;
            ctx.arc(n.x, n.y, 22, 0, Math.PI * 2);
            ctx.fill();
          }

          const r = 3.5 + n.glow * 1.6;
          ctx.beginPath();
          ctx.fillStyle = `rgba(168, 85, 247, ${0.65 + n.glow * 0.35})`;
          ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.fillStyle = `rgba(255, 255, 255, ${0.5 + n.glow * 0.5})`;
          ctx.arc(n.x, n.y, 1.5, 0, Math.PI * 2);
          ctx.fill();

          n.glow *= 0.94;
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        isVisible = false;
      } else {
        isVisible = true;
        if (!rafId) draw();
      }
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    };

    let io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (!isVisible) {
                isVisible = true;
                if (!rafId) draw();
              }
            } else {
              isVisible = false;
            }
          });
        },
        { threshold: 0.05 }
      );
      io.observe(canvas);
    }

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('resize', onResize);

    resize();
    draw();
    const intervalId = setInterval(spawnPulse, 750);
    spawnPulse();
    const t1 = setTimeout(spawnPulse, 300);
    const t2 = setTimeout(spawnPulse, 600);

    return () => {
      isVisible = false;
      if (rafId) cancelAnimationFrame(rafId);
      clearInterval(intervalId);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(resizeTimer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
      if (io) io.disconnect();
    };
  }, [enabled]);

  return <canvas ref={canvasRef} id="neuralCanvas" className="hero-canvas" aria-hidden="true" />;
}
