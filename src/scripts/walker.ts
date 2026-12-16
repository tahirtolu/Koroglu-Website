/**
 * Hareket yakalama tarzında, nokta işaretleyicilerle yürüyen insan figürü.
 * Eklem açıları, normal yürüyüşün yaklaşık sagital düzlem eğrilerinden üretilir (temsili).
 */
type Key = [number, number][];
const HIP: Key = [[0, 25], [10, 22], [30, 5], [50, -10], [60, -5], [75, 15], [87, 27], [100, 25]];
const KNEE: Key = [[0, 3], [15, 18], [38, 5], [50, 10], [62, 38], [72, 60], [85, 30], [97, 2], [100, 3]];
const ANKLE: Key = [[0, 0], [7, -6], [30, 6], [48, 12], [62, -18], [72, -8], [85, 2], [100, 0]];

const rad = Math.PI / 180;
function interp(k: Key, p: number) {
  p = ((p % 100) + 100) % 100;
  for (let i = 0; i < k.length - 1; i++) {
    const [x0, y0] = k[i], [x1, y1] = k[i + 1];
    if (p >= x0 && p <= x1) {
      const t = (p - x0) / (x1 - x0);
      const s = (1 - Math.cos(t * Math.PI)) / 2;
      return y0 + (y1 - y0) * s;
    }
  }
  return k[0][1];
}

type P = { x: number; y: number };
function leg(p: number) {
  const h = interp(HIP, p) * rad, k = interp(KNEE, p) * rad, a = interp(ANKLE, p) * rad;
  const hip = { x: 0, y: 0 };
  const knee = { x: Math.sin(h) * 0.245, y: Math.cos(h) * 0.245 };
  const s = h - k;
  const ankle = { x: knee.x + Math.sin(s) * 0.246, y: knee.y + Math.cos(s) * 0.246 };
  const f = s - a;
  const fd = { x: Math.cos(f), y: Math.sin(f) };
  const heel = { x: ankle.x - fd.x * 0.05 + 0.0, y: ankle.y - fd.y * 0.05 + 0.045 };
  const toe = { x: ankle.x + fd.x * 0.15, y: ankle.y + fd.y * 0.15 + 0.035 };
  return { hip, knee, ankle, heel, toe };
}
function arm(p: number, shoulder: P) {
  const sh = (-(interp(HIP, p) - 7.5) * 0.9) * rad;
  const el = (12 + 14 * (0.5 + 0.5 * Math.cos((p / 100) * 2 * Math.PI + Math.PI))) * rad;
  const elbow = { x: shoulder.x + Math.sin(sh) * 0.186, y: shoulder.y + Math.cos(sh) * 0.186 };
  const fa = sh + el;
  const wrist = { x: elbow.x + Math.sin(fa) * 0.146, y: elbow.y + Math.cos(fa) * 0.146 };
  return { elbow, wrist };
}

export function pose(p: number) {
  const near = leg(p), far = leg(p + 50);
  const shoulder = { x: 0.01, y: -0.29 };
  const head = { x: 0.03, y: -0.41 };
  const nearArm = arm(p + 50, shoulder), farArm = arm(p, shoulder);
  const lowest = Math.max(near.heel.y, near.toe.y, far.heel.y, far.toe.y);
  return { near, far, shoulder, head, nearArm, farArm, lowest };
}

export interface WalkerOpts { speed?: number; onPhase?: (p: number) => void; trail?: boolean; grid?: boolean }
export function mountWalker(canvas: HTMLCanvasElement, opts: WalkerOpts = {}) {
  const ctx = canvas.getContext('2d')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let p = 0, playing = !reduce, raf = 0, lastT = 0, groundOff = 0, prevStance: { side: string; x: number } | null = null;
  const trail: P[] = [];
  const speed = opts.speed ?? 1;
  let W = 0, H = 0, dpr = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
  };
  const ro = new ResizeObserver(() => { resize(); draw(); });
  ro.observe(canvas);
  resize();

  function draw() {
    if (!W) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const S = Math.min(H * 0.8, W * 1.2);
    const groundY = H * 0.86;
    const cx = W * 0.5;
    const ps = pose(p);
    const oy = groundY - ps.lowest * S;
    const T = (q: P) => ({ x: cx + q.x * S, y: oy + q.y * S });

    // ground stance tracking → moving ground ticks
    const nearLow = Math.max(ps.near.heel.y, ps.near.toe.y), farLow = Math.max(ps.far.heel.y, ps.far.toe.y);
    const side = nearLow >= farLow ? 'n' : 'f';
    const st = side === 'n' ? ps.near : ps.far;
    const sx = st.heel.y >= st.toe.y ? st.heel.x : st.toe.x;
    if (prevStance && prevStance.side === side) groundOff += (sx - prevStance.x) * S;
    prevStance = { side, x: sx };

    if (opts.grid !== false) {
      ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      ctx.lineWidth = 1;
      const step = 48;
      const off = ((groundOff % step) + step) % step;
      for (let x = off - step; x < W + step; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, groundY); ctx.lineTo(cx + (x - cx) * 2.2, H + 40);
        ctx.stroke();
      }
      const g = ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(W, groundY); ctx.stroke();
    }

    // trail of near ankle
    if (opts.trail !== false) {
      trail.push({ x: ps.near.toe.x * S, y: ps.near.toe.y * S + oy });
      if (trail.length > 70) trail.shift();
      ctx.lineWidth = 2;
      for (let i = 1; i < trail.length; i++) {
        ctx.strokeStyle = `rgba(255,90,60,${(i / trail.length) * 0.45})`;
        ctx.beginPath();
        ctx.moveTo(cx + trail[i - 1].x - (trail.length - i) * 0, trail[i - 1].y);
        ctx.lineTo(cx + trail[i].x, trail[i].y);
        ctx.stroke();
      }
    }

    const seg = (a: P, b: P, c: string, w = 2) => { const A = T(a), B = T(b); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); };
    const dot = (q: P, c: string, r = 5) => { const Q = T(q); ctx.shadowColor = c; ctx.shadowBlur = 16; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(Q.x, Q.y, r, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; };
    ctx.lineCap = 'round';

    const farC = 'rgba(90,184,255,0.9)', farL = 'rgba(90,184,255,0.25)';
    const nearC = '#ff5a3c', nearL = 'rgba(255,90,60,0.45)';
    const bodyC = '#ffffff', bodyL = 'rgba(255,255,255,0.28)';
    // far side
    seg(ps.shoulder, ps.farArm.elbow, farL); seg(ps.farArm.elbow, ps.farArm.wrist, farL);
    const fl = ps.far;
    seg(fl.hip, fl.knee, farL); seg(fl.knee, fl.ankle, farL); seg(fl.heel, fl.toe, farL); seg(fl.ankle, fl.heel, farL);
    [ps.farArm.elbow, ps.farArm.wrist, fl.knee, fl.ankle, fl.heel, fl.toe].forEach((q) => dot(q, farC, 4));
    // trunk
    seg(ps.shoulder, { x: 0, y: 0 }, bodyL, 2);
    seg(ps.shoulder, ps.head, bodyL, 2);
    dot(ps.head, bodyC, 7); dot(ps.shoulder, bodyC, 5); dot({ x: 0, y: 0 }, bodyC, 5.5); dot({ x: 0.005, y: -0.14 }, bodyC, 4);
    // near side
    const nl = ps.near;
    seg(nl.hip, nl.knee, nearL, 2.5); seg(nl.knee, nl.ankle, nearL, 2.5); seg(nl.heel, nl.toe, nearL, 2.5); seg(nl.ankle, nl.heel, nearL, 2.5);
    seg(ps.shoulder, ps.nearArm.elbow, bodyL); seg(ps.nearArm.elbow, ps.nearArm.wrist, bodyL);
    [ps.nearArm.elbow, ps.nearArm.wrist].forEach((q) => dot(q, bodyC, 4.5));
    [nl.knee, nl.ankle, nl.heel, nl.toe].forEach((q) => dot(q, nearC, 5.5));
  }

  function frame(t: number) {
    if (!canvas.isConnected) { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); return; }
    const dt = lastT ? Math.min(t - lastT, 50) : 16;
    lastT = t;
    if (playing) {
      p = (p + dt * 0.085 * speed) % 100;
      opts.onPhase?.(p);
    }
    draw();
    raf = requestAnimationFrame(frame);
  }
  const io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf); lastT = 0;
    if (e.isIntersecting) raf = requestAnimationFrame(frame);
  });
  io.observe(canvas);
  draw();

  return {
    get phase() { return p; },
    get playing() { return playing; },
    play() { playing = true; },
    pause() { playing = false; },
    seek(to: number) { p = to; trail.length = 0; prevStance = null; opts.onPhase?.(p); draw(); },
    destroy() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); },
  };
}
