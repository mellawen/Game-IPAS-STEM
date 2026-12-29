/* =====================================================================
   Interactive SVG Mini-Simulations for Modules & Engineering Lab
   ===================================================================== */

const Simulations = (() => {
  /* ------------------------------------------------------------------
     1. SIMULASI BAB 1: Dorong & Tarik Kotak (Vektor Gaya)
     ------------------------------------------------------------------ */
  function mountPushSim(container) {
    let pushForce = 10; // -20 .. +20 (negatif = tarik ke kiri)
    let boxX = 240;
    const frictionMag = 4;

    container.innerHTML = `
      <div class="sim-panel">
        <div class="sim-title">
          <h4>🔬 Simulasi Interaktif: Dorong &amp; Tarik Kotak</h4>
          <span class="pill pill-S">S • Gaya &amp; Vektor</span>
        </div>
        <div class="sim-stage">
          <svg id="push-svg" viewBox="0 0 600 175" xmlns="http://www.w3.org/2000/svg">
            <rect width="600" height="175" fill="#f0f9ff"/>
            <rect x="0" y="130" width="600" height="45" fill="#cbd5e1"/>
            <line x1="0" y1="130" x2="600" y2="130" stroke="#64748b" stroke-width="3"/>
            <g id="push-box-group" transform="translate(240, 74)">
              <rect width="64" height="56" rx="8" fill="#2563eb" stroke="#1e3a8a" stroke-width="3"/>
              <text x="32" y="34" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="14" fill="#fff">Kotak</text>
            </g>
            <g id="push-arrow-group"></g>
            <g id="friction-arrow-group"></g>
            <text id="push-status-txt" x="300" y="28" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#1e3a8a"></text>
          </svg>
        </div>
        <div class="sim-controls">
          <div class="control-group">
            <label for="push-slider">Arah &amp; Besar Gaya: <strong id="push-val">+10 N (Dorong Kanan)</strong></label>
            <input id="push-slider" type="range" min="-20" max="20" step="2" value="10" />
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="btn-push-apply">▶️ Terapkan Gaya</button>
          <button type="button" class="btn btn-soft btn-sm" id="btn-push-reset">↺ Reset</button>
        </div>
        <div class="sim-stats">
          <div class="stat-chip"><small>Gaya Diberikan</small><strong id="stat-f-app">10 N</strong></div>
          <div class="stat-chip"><small>Gaya Gesek Lantai</small><strong id="stat-f-fric">4 N</strong></div>
          <div class="stat-chip"><small>Resultan Gaya</small><strong id="stat-f-net">6 N →</strong></div>
        </div>
      </div>
    `;

    const slider = container.querySelector('#push-slider');
    const valLbl = container.querySelector('#push-val');
    const boxGroup = container.querySelector('#push-box-group');
    const arrowGroup = container.querySelector('#push-arrow-group');
    const fricGroup = container.querySelector('#friction-arrow-group');
    const statusTxt = container.querySelector('#push-status-txt');
    const statApp = container.querySelector('#stat-f-app');
    const statFric = container.querySelector('#stat-f-fric');
    const statNet = container.querySelector('#stat-f-net');

    let animId = null;

    function updateVisual() {
      const f = Number(slider.value);
      pushForce = f;
      const absF = Math.abs(f);
      let fric = 0;
      let net = 0;
      if (absF > 0) {
        fric = Math.min(absF, frictionMag);
        net = absF > frictionMag ? (f > 0 ? f - frictionMag : f + frictionMag) : 0;
      }

      valLbl.textContent = f === 0 ? '0 N (Diam)' : f > 0 ? `+${f} N (Ke Kanan)` : `${f} N (Ke Kiri)`;
      statApp.textContent = `${absF} N`;
      statFric.textContent = `${fric} N`;
      statNet.textContent = net === 0 ? '0 N (Seimbang)' : `${Math.abs(net)} N ${net > 0 ? '→' : '←'}`;

      if (net === 0 && absF === 0) {
        statusTxt.textContent = 'Tidak ada gaya — Kotak tetap diam.';
      } else if (net === 0) {
        statusTxt.textContent = 'Gaya terlalu kecil untuk mengalahkan gaya gesek!';
      } else {
        statusTxt.textContent = `Kotak bergerak ke ${net > 0 ? 'kanan' : 'kiri'} dengan resultan ${Math.abs(net)} N!`;
      }

      boxGroup.setAttribute('transform', `translate(${boxX}, 74)`);

      // Force arrow
      if (f !== 0) {
        const len = Math.max(24, absF * 4.2);
        const cx = f > 0 ? boxX + 66 : boxX - 2;
        const ex = f > 0 ? cx + len : cx - len;
        const head = f > 0
          ? `${ex},${96} ${ex + 12},${102} ${ex},${108}`
          : `${ex},${96} ${ex - 12},${102} ${ex},${108}`;
        arrowGroup.innerHTML = `
          <line x1="${cx}" y1="102" x2="${ex}" y2="102" stroke="#ea580c" stroke-width="6" stroke-linecap="round"/>
          <polygon points="${head}" fill="#ea580c"/>
        `;
      } else {
        arrowGroup.innerHTML = '';
      }

      // Friction arrow
      if (fric > 0) {
        const flen = fric * 6 + 10;
        const fDir = f > 0 ? -1 : 1;
        const fx1 = fDir > 0 ? boxX + 64 : boxX;
        const fx2 = fx1 + fDir * flen;
        const fhead = fDir > 0
          ? `${fx2},120 ${fx2 + 9},125 ${fx2},130`
          : `${fx2},120 ${fx2 - 9},125 ${fx2},130`;
        fricGroup.innerHTML = `
          <line x1="${fx1}" y1="125" x2="${fx2}" y2="125" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
          <polygon points="${fhead}" fill="#dc2626"/>
        `;
      } else {
        fricGroup.innerHTML = '';
      }
    }

    slider.addEventListener('input', updateVisual);

    container.querySelector('#btn-push-apply').addEventListener('click', () => {
      SoundFX.launch();
      if (animId) cancelAnimationFrame(animId);
      const f = Number(slider.value);
      const absF = Math.abs(f);
      if (absF <= frictionMag) {
        updateVisual();
        return;
      }
      const net = f > 0 ? f - frictionMag : f + frictionMag;
      const targetX = Math.max(40, Math.min(495, boxX + net * 11));
      const startX = boxX;
      const start = performance.now();
      const duration = 650;

      function step(now) {
        const t = Math.min(1, (now - start) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        boxX = startX + (targetX - startX) * ease;
        updateVisual();
        if (t < 1) animId = requestAnimationFrame(step);
      }
      animId = requestAnimationFrame(step);
    });

    container.querySelector('#btn-push-reset').addEventListener('click', () => {
      SoundFX.click();
      if (animId) cancelAnimationFrame(animId);
      boxX = 240;
      slider.value = 10;
      updateVisual();
    });

    updateVisual();
  }

  /* ------------------------------------------------------------------
     2. SIMULASI BAB 2: Gaya Gesek pada 3 Permukaan
     ------------------------------------------------------------------ */
  function mountFrictionSim(container) {
    const surfaces = {
      es: { label: 'Es Licin', color: '#bae6fd', friction: 2, dist: 21, time: 2.8, note: 'Gesekan sangat kecil → mobil meluncur jauh!' },
      kayu: { label: 'Lantai Kayu', color: '#fde68a', friction: 5, dist: 14, time: 2.0, note: 'Gesekan sedang → jarak tempuh menengah.' },
      karpet: { label: 'Karpet Kasar', color: '#fecaca', friction: 9, dist: 7, time: 1.2, note: 'Gesekan besar → mobil cepat berhenti.' }
    };
    let activeKey = 'es';

    container.innerHTML = `
      <div class="sim-panel">
        <div class="sim-title">
          <h4>🧪 Simulasi Interaktif: Pengaruh Permukaan terhadap Gaya Gesek</h4>
          <span class="pill pill-S">S • Eksperimen Gesek</span>
        </div>
        <div class="choice-pills" style="margin-bottom:0.75rem;">
          <button type="button" class="choice-pill active" data-surf="es">🧊 Es Licin</button>
          <button type="button" class="choice-pill" data-surf="kayu">🪵 Lantai Kayu</button>
          <button type="button" class="choice-pill" data-surf="karpet">🧶 Karpet Kasar</button>
        </div>
        <div class="sim-stage">
          <svg viewBox="0 0 600 145" xmlns="http://www.w3.org/2000/svg">
            <rect width="600" height="145" fill="#f8fafc"/>
            <rect id="fric-floor" x="0" y="102" width="600" height="43" fill="#bae6fd"/>
            <line x1="55" y1="92" x2="55" y2="108" stroke="#1e3a8a" stroke-width="3"/>
            <text x="55" y="125" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">0 m</text>
            <text x="300" y="125" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">12 m</text>
            <text x="545" y="125" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">24 m</text>
            <g id="fric-car" transform="translate(30, 62)">
              <rect x="0" y="12" width="52" height="20" rx="6" fill="#0d9488"/>
              <path d="M10 12 L18 2 H38 L44 12 Z" fill="#14b8a6"/>
              <circle cx="13" cy="34" r="7" fill="#1e293b"/>
              <circle cx="39" cy="34" r="7" fill="#1e293b"/>
            </g>
            <text id="fric-msg" x="300" y="28" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#0f766e">Klik "Luncurkan Mobil" untuk membandingkan!</text>
          </svg>
        </div>
        <div class="sim-controls">
          <button type="button" class="btn btn-teal btn-sm" id="btn-fric-launch">🚗 Luncurkan Mobil (Dorong 12 N)</button>
          <div class="sim-stats" style="margin:0; flex:1;">
            <div class="stat-chip"><small>Gaya Gesek</small><strong id="fsim-val">2 N</strong></div>
            <div class="stat-chip"><small>Jarak Tempuh</small><strong id="fsim-dist">-</strong></div>
          </div>
        </div>
      </div>
    `;

    const floor = container.querySelector('#fric-floor');
    const car = container.querySelector('#fric-car');
    const msg = container.querySelector('#fric-msg');
    const valEl = container.querySelector('#fsim-val');
    const distEl = container.querySelector('#fsim-dist');
    let anim = null;

    container.querySelectorAll('[data-surf]').forEach(btn => {
      btn.addEventListener('click', () => {
        SoundFX.click();
        container.querySelectorAll('[data-surf]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeKey = btn.dataset.surf;
        const s = surfaces[activeKey];
        floor.setAttribute('fill', s.color);
        valEl.textContent = `${s.friction} N`;
        distEl.textContent = '-';
        car.setAttribute('transform', 'translate(30, 62)');
        msg.textContent = `Permukaan: ${s.label}. Siap diluncurkan!`;
      });
    });

    container.querySelector('#btn-fric-launch').addEventListener('click', () => {
      SoundFX.launch();
      if (anim) cancelAnimationFrame(anim);
      const s = surfaces[activeKey];
      const maxPx = 30 + (s.dist / 24) * 485;
      const start = performance.now();
      const duration = s.time * 520;
      distEl.textContent = `${s.dist} m`;
      msg.textContent = s.note;

      function step(now) {
        const t = Math.min(1, (now - start) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        const x = 30 + (maxPx - 30) * ease;
        car.setAttribute('transform', `translate(${x}, 62)`);
        if (t < 1) anim = requestAnimationFrame(step);
      }
      anim = requestAnimationFrame(step);
    });
  }

  /* ------------------------------------------------------------------
     3. SIMULASI BAB 3: Kalkulator & Lintasan Kecepatan (v = s / t)
     ------------------------------------------------------------------ */
  function mountSpeedSim(container) {
    container.innerHTML = `
      <div class="sim-panel">
        <div class="sim-title">
          <h4>📐 Simulasi Interaktif: Jarak, Waktu, &amp; Kecepatan</h4>
          <span class="pill pill-M">M • v = s ÷ t</span>
        </div>
        <div class="sim-stage">
          <svg viewBox="0 0 600 130" xmlns="http://www.w3.org/2000/svg">
            <rect width="600" height="130" fill="#ecfdf5"/>
            <rect x="0" y="92" width="600" height="38" fill="#86efac"/>
            <line x1="40" y1="92" x2="560" y2="92" stroke="#166534" stroke-width="3" stroke-dasharray="10 8"/>
            <rect x="548" y="42" width="8" height="50" fill="#dc2626"/>
            <polygon points="556,42 582,52 556,62" fill="#dc2626"/>
            <g id="speed-runner" transform="translate(30, 50)">
              <circle cx="20" cy="12" r="9" fill="#f59e0b"/>
              <rect x="12" y="21" width="16" height="18" rx="5" fill="#1d4ed8"/>
              <text x="20" y="-4" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46" id="runner-v">5 m/s</text>
            </g>
            <text id="speed-formula-txt" x="300" y="24" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#065f46">v = 60 m ÷ 12 s = 5 m/s</text>
          </svg>
        </div>
        <div class="sim-controls">
          <div class="control-group">
            <label for="s-slider">Jarak (s): <strong id="s-val">60 m</strong></label>
            <input id="s-slider" type="range" min="20" max="120" step="10" value="60" />
          </div>
          <div class="control-group">
            <label for="t-slider">Waktu (t): <strong id="t-val">12 detik</strong></label>
            <input id="t-slider" type="range" min="4" max="20" step="2" value="12" />
          </div>
          <button type="button" class="btn btn-teal btn-sm" id="btn-speed-run">🏃 Mulai Lari!</button>
        </div>
        <div class="sim-stats">
          <div class="stat-chip"><small>Jarak (s)</small><strong id="stat-s">60 m</strong></div>
          <div class="stat-chip"><small>Waktu (t)</small><strong id="stat-t">12 s</strong></div>
          <div class="stat-chip"><small>Kecepatan (v = s ÷ t)</small><strong id="stat-v">5.0 m/s</strong></div>
        </div>
      </div>
    `;

    const sSlider = container.querySelector('#s-slider');
    const tSlider = container.querySelector('#t-slider');
    const runner = container.querySelector('#speed-runner');
    const runnerV = container.querySelector('#runner-v');
    const formulaTxt = container.querySelector('#speed-formula-txt');
    let anim = null;

    function updateReadout() {
      const s = Number(sSlider.value);
      const t = Number(tSlider.value);
      const v = (s / t).toFixed(1).replace(/\.0$/, '');
      container.querySelector('#s-val').textContent = `${s} m`;
      container.querySelector('#t-val').textContent = `${t} detik`;
      container.querySelector('#stat-s').textContent = `${s} m`;
      container.querySelector('#stat-t').textContent = `${t} s`;
      container.querySelector('#stat-v').textContent = `${v} m/s`;
      runnerV.textContent = `${v} m/s`;
      formulaTxt.textContent = `v = ${s} m ÷ ${t} s = ${v} m/s`;
    }

    sSlider.addEventListener('input', updateReadout);
    tSlider.addEventListener('input', updateReadout);

    container.querySelector('#btn-speed-run').addEventListener('click', () => {
      SoundFX.launch();
      if (anim) cancelAnimationFrame(anim);
      const t = Number(tSlider.value);
      const duration = Math.max(700, t * 140);
      const start = performance.now();

      function step(now) {
        const p = Math.min(1, (now - start) / duration);
        const x = 30 + p * 490;
        runner.setAttribute('transform', `translate(${x}, 50)`);
        if (p < 1) anim = requestAnimationFrame(step);
      }
      anim = requestAnimationFrame(step);
    });

    updateReadout();
  }

  return { mountPushSim, mountFrictionSim, mountSpeedSim };
})();
