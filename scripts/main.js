(() => {
  // 1. Live IST Clock
  const clockEl = document.getElementById('istClock');
  const updateClock = () => {
    if (!clockEl) return;
    clockEl.textContent = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  };
  updateClock();
  setInterval(updateClock, 1000);

  // 2. Fixed Top Navigation Auto-Hide on Scroll Down
  const topNav = document.getElementById('topNav');
  let lastY = window.scrollY;
  window.addEventListener(
    'scroll',
    () => {
      if (!topNav) return;
      const y = window.scrollY;
      topNav.classList.toggle('top-nav--scrolled', y > 40);
      if (y > 90 && y > lastY) {
        topNav.classList.add('top-nav--hidden');
      } else {
        topNav.classList.remove('top-nav--hidden');
      }
      lastY = y;
    },
    { passive: true }
  );

  // 3. Architectural Grid Overlay Toggle
  const gridToggleBtn = document.getElementById('gridToggleBtn');
  const gridOverlay = document.getElementById('gridOverlay');
  if (gridToggleBtn && gridOverlay) {
    gridToggleBtn.addEventListener('click', () => {
      const active = gridOverlay.hasAttribute('hidden');
      if (active) {
        gridOverlay.removeAttribute('hidden');
        gridToggleBtn.classList.add('grid-toggle-btn--active');
        gridToggleBtn.setAttribute('aria-pressed', 'true');
      } else {
        gridOverlay.setAttribute('hidden', '');
        gridToggleBtn.classList.remove('grid-toggle-btn--active');
        gridToggleBtn.setAttribute('aria-pressed', 'false');
      }
    });
  }

  // 4. Word-by-Word Scroll Reveal on About Headline
  const aboutHeadline = document.getElementById('aboutHeadline');
  if (aboutHeadline) {
    const words = aboutHeadline.textContent.trim().split(/\s+/);
    aboutHeadline.innerHTML = words
      .map(
        (word, idx) =>
          `<span class="reveal-word" style="transition-delay: ${Math.min(
            idx * 28,
            560
          )}ms">${word}${idx < words.length - 1 ? '&nbsp;' : ''}</span>`
      )
      .join('');
  }

  // 5. IntersectionObserver for 3D Card & Headline Reveals
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target;
        if (target.id === 'aboutHeadline') {
          target.classList.add('about-headline--visible');
        } else if (target.classList.contains('work-card')) {
          target.classList.add('work-card--visible');
        } else if (target.classList.contains('phil-card')) {
          target.classList.add('phil-card--visible');
        }
        observer.unobserve(target);
      }
    },
    { threshold: 0.14 }
  );

  if (aboutHeadline) observer.observe(aboutHeadline);
  document.querySelectorAll('.work-card, .phil-card').forEach((el) => observer.observe(el));

  // 5b. Pointer-Interactive Kinetic Typography on Skills Statement
  const skillsEl = document.getElementById('skillsStatement');
  if (skillsEl) {
    const techKeywords = new Set([
      'c++',
      'c',
      'java',
      'python',
      'typescript',
      'web',
      'worker',
      'three.js',
      'webgl2',
      'mediapipe',
      'express',
      'websockets',
      'mongodb',
    ]);

    const rawWords = skillsEl.textContent.trim().split(/\s+/);
    skillsEl.innerHTML = rawWords
      .map((word) => {
        const clean = word.toLowerCase().replace(/[.,;:!?()]/g, '');
        const isTech = techKeywords.has(clean);
        return `<span class="skill-word" data-tech="${isTech ? '1' : '0'}">${word}</span>`;
      })
      .join(' ');

    const wordSpans = Array.from(skillsEl.querySelectorAll('.skill-word'));
    let pointerX = 0;
    let pointerY = 0;
    let rafPending = false;
    let isHovering = false;
    const radius = 190;

    const updateWords = () => {
      rafPending = false;
      if (!isHovering) return;

      for (const span of wordSpans) {
        const rect = span.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const dx = cx - pointerX;
        const dy = cy - pointerY;
        const dist = Math.hypot(dx, dy);

        if (dist < radius) {
          const strength = Math.pow(1 - dist / radius, 1.5);
          const safeDist = Math.max(dist, 1);
          const pushX = (dx / safeDist) * strength * 7;
          const pushY = (dy / safeDist) * strength * 5 - strength * 5;
          const scale = 1 + strength * 0.085;
          const isTech = span.dataset.tech === '1';

          span.style.transform = `translate3d(${pushX.toFixed(2)}px, ${pushY.toFixed(
            2
          )}px, 0) scale(${scale.toFixed(3)})`;
          span.style.opacity = (0.45 + strength * 0.55).toFixed(2);
          if (isTech && strength > 0.22) {
            span.style.color = '#6b8cff';
            span.style.textShadow = `0 0 ${(strength * 22).toFixed(1)}px rgba(0, 25, 255, 0.9)`;
          } else if (strength > 0.65) {
            span.style.color = '#ffffff';
            span.style.textShadow = `0 0 ${(strength * 18).toFixed(1)}px rgba(0, 25, 255, 0.65)`;
          } else {
            span.style.color = '#ffffff';
            span.style.textShadow = 'none';
          }
        } else {
          span.style.transform = 'translate3d(0, 0, 0) scale(1)';
          span.style.opacity = '0.42';
          span.style.color = '#ffffff';
          span.style.textShadow = 'none';
        }
      }
    };

    const resetWords = () => {
      isHovering = false;
      skillsEl.classList.remove('skills-statement--active');
      for (const span of wordSpans) {
        span.style.transform = '';
        span.style.opacity = '';
        span.style.color = '';
        span.style.textShadow = '';
      }
    };

    const triggerAt = (x, y) => {
      isHovering = true;
      skillsEl.classList.add('skills-statement--active');
      pointerX = x;
      pointerY = y;
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateWords);
      }
    };

    skillsEl.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      triggerAt(e.clientX, e.clientY);
    });

    skillsEl.addEventListener('pointerleave', resetWords);

    let touchResetTimer = 0;
    skillsEl.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches[0]) return;
        clearTimeout(touchResetTimer);
        triggerAt(e.touches[0].clientX, e.touches[0].clientY);
      },
      { passive: true }
    );
    skillsEl.addEventListener(
      'touchmove',
      (e) => {
        if (!e.touches[0]) return;
        triggerAt(e.touches[0].clientX, e.touches[0].clientY);
      },
      { passive: true }
    );
    skillsEl.addEventListener(
      'touchend',
      () => {
        clearTimeout(touchResetTimer);
        touchResetTimer = setTimeout(resetWords, 700);
      },
      { passive: true }
    );
  }

  // 6. Animated Grainy Mesh Shader Canvas (WebGL + Canvas2D fallback)
  const canvas = document.getElementById('shaderCanvas');
  if (!canvas) return;

  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  const resize = () => {
    const maxDpr = window.innerWidth <= 809 ? 1.25 : 1.5;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    if (gl) gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  window.addEventListener('resize', resize);

  let bannerInView = true;
  const bannerObs = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        bannerInView = entry.isIntersecting;
      }
    },
    { threshold: 0.01 }
  );
  bannerObs.observe(canvas);

  if (gl) {
    const vsSrc = `
      attribute vec2 a_position;
      void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
    `;
    const fsSrc = `
      precision highp float;
      uniform vec2 u_resolution;
      uniform float u_time;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 1.9 + vec2(1.7, 9.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        float aspect = u_resolution.x / max(u_resolution.y, 1.0);
        vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

        float t = u_time * 0.14;
        vec2 q = vec2(
          fbm(p * 1.4 + vec2(t, -t * 0.6)),
          fbm(p * 1.4 + vec2(-t * 0.5, t * 0.9) + vec2(5.2, 1.3))
        );
        float f = fbm(p * 1.8 + 2.0 * q + vec2(t * 0.4, -t * 0.3));

        vec3 colBlack  = vec3(0.01, 0.01, 0.03);
        vec3 colNavy   = vec3(0.00, 0.01, 0.18);
        vec3 colBlue   = vec3(0.00, 0.10, 1.00);
        vec3 colViolet = vec3(0.47, 0.00, 1.00);
        vec3 colPink   = vec3(0.92, 0.22, 0.55);
        vec3 colOrange = vec3(1.00, 0.51, 0.19);

        vec3 color = colBlack;
        color = mix(color, colNavy, smoothstep(0.15, 0.45, f));
        color = mix(color, colBlue, smoothstep(0.32, 0.62, f + q.x * 0.22));
        color = mix(color, colViolet, smoothstep(0.45, 0.78, q.y * 0.8 + f * 0.35));
        color = mix(color, colPink, smoothstep(0.58, 0.88, f * 0.9 + sin(p.x * 2.0 + t) * 0.12));
        color = mix(color, colOrange, smoothstep(0.68, 0.98, q.x * 0.75 + f * 0.45));

        float vig = smoothstep(1.25, 0.25, length(p * vec2(0.75, 1.05)));
        color *= mix(0.35, 1.0, vig);

        float grain = (hash(gl_FragCoord.xy + fract(u_time * 37.0)) - 0.5) * 0.075;
        color += grain;

        gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
      }
    `;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    const program = gl.createProgram();
    if (program && vs && fs) {
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.useProgram(program);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );

      const posLoc = gl.getAttribLocation(program, 'a_position');
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      const resLoc = gl.getUniformLocation(program, 'u_resolution');
      const timeLoc = gl.getUniformLocation(program, 'u_time');
      const start = performance.now();

      const render = (now) => {
        if (bannerInView && !document.hidden) {
          gl.uniform2f(resLoc, canvas.width, canvas.height);
          gl.uniform1f(timeLoc, (now - start) / 1000);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        }
        requestAnimationFrame(render);
      };
      requestAnimationFrame(render);
      return;
    }
  }

  // Canvas2D fallback
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const render2d = (now) => {
      const t = now * 0.0004;
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#000329';
      ctx.fillRect(0, 0, w, h);

      const grad = ctx.createRadialGradient(
        w * (0.35 + Math.sin(t) * 0.15),
        h * (0.45 + Math.cos(t * 0.8) * 0.15),
        w * 0.05,
        w * 0.4,
        h * 0.5,
        w * 0.7
      );
      grad.addColorStop(0, 'rgba(255, 131, 48, 0.92)');
      grad.addColorStop(0.35, 'rgba(119, 0, 255, 0.75)');
      grad.addColorStop(0.7, 'rgba(0, 25, 255, 0.5)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      requestAnimationFrame(render2d);
    };
    requestAnimationFrame(render2d);
  }
})();
