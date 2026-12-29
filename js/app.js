/* =====================================================================
   Petualangan Gaya & Gerak — Main Application (SPA)
   Views: home | modul | latihan | evaluasi
   ===================================================================== */

const STORAGE_KEY = 'ipas_gaya_gerak_stem_v1';

const defaultState = () => ({
  studentName: '',
  studentClass: 'V-A',
  completedChapters: [], // [1,2,3,4,5]
  gameABest: 0, // percentage
  gameBDone: [], // [1,2,3]
  gameCBest: 0, // percentage
  evalBest: null, // 0..100
  evalHistory: null, // { score, correct, total, elapsedSec, stemStats, review }
  worksheet: [
    { coba: '1', desain: '', jarak: '', catatan: '' },
    { coba: '2', desain: '', jarak: '', catatan: '' },
    { coba: '3', desain: '', jarak: '', catatan: '' }
  ]
});

let state = loadState();
let currentView = 'home';
let currentChapter = 1;
let selectedForceId = 'otot';

// Active mini-game / evaluation sessions
let activeGame = null; // null | 'A' | 'B' | 'C'
let gameSession = null;
let evalSession = null;
let evalTimerHandle = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore storage quota issues */
  }
  updateHeaderStars();
}

function computeStars() {
  let stars = 0;
  stars += state.completedChapters.length; // up to 5
  if (state.gameABest >= 60) stars += 2;
  if (state.gameABest >= 80) stars += 1;
  stars += state.gameBDone.length; // up to 3
  if (state.gameCBest >= 60) stars += 2;
  if (state.gameCBest >= 75) stars += 1;
  if (state.evalBest !== null && state.evalBest >= 70) stars += 3;
  if (state.evalBest !== null && state.evalBest >= 90) stars += 3;
  return stars; // max 20
}

function isBadgeUnlocked(id) {
  switch (id) {
    case 'pembelajar': return state.completedChapters.length >= 5;
    case 'detektif_gaya': return state.gameABest >= 80;
    case 'insinyur_cilik': return state.gameBDone.length >= 3;
    case 'ahli_hitung': return state.gameCBest >= 75;
    case 'lulus_evaluasi': return state.evalBest !== null && state.evalBest >= 70;
    case 'master_stem': return state.evalBest !== null && state.evalBest >= 90;
    default: return false;
  }
}

function updateHeaderStars() {
  const el = document.getElementById('total-stars');
  if (el) el.textContent = String(computeStars());
}

function showToast(msg) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  root.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function showModal(title, bodyHtml, actions) {
  const root = document.getElementById('modal-root');
  root.classList.remove('hidden');
  root.innerHTML = `
    <div class="modal-card">
      <h3>${title}</h3>
      <div style="color:var(--text-muted); font-size:0.95rem;">${bodyHtml}</div>
      <div class="modal-actions"></div>
    </div>
  `;
  const actBox = root.querySelector('.modal-actions');
  actions.forEach(a => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn ${a.cls || 'btn-soft'} btn-sm`;
    btn.textContent = a.label;
    btn.addEventListener('click', () => {
      SoundFX.click();
      root.classList.add('hidden');
      if (a.onClick) a.onClick();
    });
    actBox.appendChild(btn);
  });
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/* ================= NAVIGATION ================= */
function stopEvalTimer() {
  if (evalTimerHandle) {
    clearInterval(evalTimerHandle);
    evalTimerHandle = null;
  }
}

function navigate(view) {
  SoundFX.click();
  if (view !== 'evaluasi') {
    stopEvalTimer();
  }
  currentView = view;
  if (view === 'latihan') activeGame = null;

  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.view === view);
  });

  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function render() {
  const main = document.getElementById('app-main');
  updateHeaderStars();
  if (currentView === 'home') renderHome(main);
  else if (currentView === 'modul') renderModul(main);
  else if (currentView === 'latihan') renderLatihan(main);
  else if (currentView === 'evaluasi') renderEvaluasi(main);
}

/* ================= VIEW 1: BERANDA ================= */
function renderHome(main) {
  const modPct = Math.round((state.completedChapters.length / 5) * 100);
  const latDoneCount = (state.gameABest >= 60 ? 1 : 0) + (state.gameBDone.length >= 3 ? 1 : 0) + (state.gameCBest >= 60 ? 1 : 0);
  const latPct = Math.round((latDoneCount / 3) * 100);
  const evalPct = state.evalBest !== null ? state.evalBest : 0;

  main.innerHTML = `
    <section class="hero">
      <div>
        <span class="hero-tag">🚀 IPAS Kelas V SD • Kurikulum Merdeka (Fase C)</span>
        <h1>Petualangan Gaya &amp; Gerak Berbasis STEM</h1>
        <p>Pelajari rahasia <strong>gaya, gesekan, kecepatan, dan rekayasa alat sederhana</strong> lewat <strong>modul interaktif</strong>, <strong>mini-game &amp; laboratorium mobil mainan</strong>, lalu uji kemampuanmu pada <strong>evaluasi pilihan ganda</strong>!</p>
        <div class="hero-cta-row">
          <button class="btn btn-amber" type="button" id="cta-start-modul">📘 Mulai dari Modul</button>
          <button class="btn btn-soft" type="button" id="cta-go-latihan" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.35);">🎮 Coba Lab &amp; Latihan</button>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <svg viewBox="0 0 340 240" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="24" width="304" height="192" rx="26" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
          <!-- Track -->
          <rect x="34" y="162" width="272" height="16" rx="8" fill="#fef3c7" opacity="0.9"/>
          <!-- Rocket/STEM Car -->
          <g transform="translate(86, 114)">
            <rect x="0" y="16" width="96" height="32" rx="10" fill="#fbbf24"/>
            <path d="M18 16 L32 0 H68 L80 16 Z" fill="#fef08a"/>
            <rect x="36" y="4" width="26" height="11" rx="3" fill="#0284c7"/>
            <circle cx="24" cy="49" r="11" fill="#1e293b"/>
            <circle cx="24" cy="49" r="4.5" fill="#94a3b8"/>
            <circle cx="72" cy="49" r="11" fill="#1e293b"/>
            <circle cx="72" cy="49" r="4.5" fill="#94a3b8"/>
          </g>
          <!-- Force Vector -->
          <line x1="192" y1="138" x2="270" y2="138" stroke="#34d399" stroke-width="7" stroke-linecap="round"/>
          <polygon points="266,125 292,138 266,151" fill="#34d399"/>
          <text x="200" y="118" font-family="Fredoka,sans-serif" font-size="14" fill="#fff">F = Dorong →</text>
          <!-- Floating STEM Chips -->
          <rect x="44" y="42" width="52" height="32" rx="10" fill="#0284c7"/>
          <text x="70" y="64" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="18" fill="#fff">S</text>
          <rect x="108" y="42" width="52" height="32" rx="10" fill="#7c3aed"/>
          <text x="134" y="64" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="18" fill="#fff">T</text>
          <rect x="172" y="42" width="52" height="32" rx="10" fill="#ea580c"/>
          <text x="198" y="64" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="18" fill="#fff">E</text>
          <rect x="236" y="42" width="52" height="32" rx="10" fill="#059669"/>
          <text x="262" y="64" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="18" fill="#fff">M</text>
          <text x="170" y="200" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="800" fill="#e0f2fe">v = s ÷ t   •   F bersih = F dorong − F gesek</text>
        </svg>
      </div>
    </section>

    <section class="card profile-card">
      <div class="profile-inputs">
        <div class="field">
          <label for="inp-name">Nama Lengkap Siswa</label>
          <input id="inp-name" type="text" placeholder="Contoh: Raka Pratama" value="${escapeHtml(state.studentName)}" />
        </div>
        <div class="field" style="min-width:120px;">
          <label for="inp-class">Kelas</label>
          <select id="inp-class">
            ${['V-A', 'V-B', 'V-C', 'V-D', 'Kelas 5'].map(c => `<option value="${c}" ${state.studentClass === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
      </div>
      <div style="display:flex;gap:0.5rem;align-items:center;">
        <button class="btn btn-primary btn-sm" id="btn-save-profile" type="button">💾 Simpan Identitas</button>
        <button class="btn btn-soft btn-sm" id="btn-reset-all" type="button" title="Reset progres lokal">↺ Reset</button>
      </div>
    </section>

    <div class="section-head">
      <div>
        <h2>Alur Belajar 3 Tahap</h2>
        <p>Ikuti urutan dari Modul → Latihan → Evaluasi agar kamu makin siap dan paham konsepnya!</p>
      </div>
    </div>

    <section class="journey-grid">
      <article class="journey-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div class="journey-step-badge step-1">1</div>
          <span class="pill ${modPct === 100 ? 'pill-green' : 'pill-blue'}">${state.completedChapters.length}/5 Bab</span>
        </div>
        <h3>Modul &amp; Bahan Ajar</h3>
        <p>5 bab interaktif lengkap dengan ilustrasi, kartu jenis gaya, simulasi dorong-tarik, gaya gesek, kecepatan, dan proyek mini STEM.</p>
        <div class="progress-bar"><div class="progress-fill" style="width:${modPct}%"></div></div>
        <div class="journey-meta"><span>Progres: ${modPct}%</span><span>Langkah 1</span></div>
        <button class="btn btn-primary" type="button" data-go="modul">${state.completedChapters.length > 0 ? 'Lanjutkan Modul →' : 'Buka Modul →'}</button>
      </article>

      <article class="journey-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div class="journey-step-badge step-2">2</div>
          <span class="pill ${latDoneCount === 3 ? 'pill-green' : 'pill-amber'}">${latDoneCount}/3 Arena</span>
        </div>
        <h3>Latihan &amp; Lab Game</h3>
        <p>3 arena seru: <strong>Sortir &amp; Tebak Gaya</strong>, <strong>Lab Rekayasa Mobil Mainan</strong>, dan <strong>Hitung Cepat Kecepatan</strong>.</p>
        <div class="progress-bar"><div class="progress-fill" style="width:${latPct}%"></div></div>
        <div class="journey-meta"><span>Misi Tuntas: ${latDoneCount}/3</span><span>Langkah 2</span></div>
        <button class="btn btn-teal" type="button" data-go="latihan">Mainkan Latihan →</button>
      </article>

      <article class="journey-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div class="journey-step-badge step-3">3</div>
          <span class="pill ${state.evalBest !== null && state.evalBest >= 70 ? 'pill-green' : 'pill-amber'}">${state.evalBest !== null ? `Nilai Terbaik: ${state.evalBest}` : '20 Soal PG'}</span>
        </div>
        <h3>Evaluasi Pilihan Ganda</h3>
        <p>20 soal pilihan ganda (A–D) lengkap dengan analisis skor per pilar <strong>STEM</strong>, pembahasan tiap soal, dan piagam digital siap cetak.</p>
        <div class="progress-bar"><div class="progress-fill" style="width:${evalPct}%"></div></div>
        <div class="journey-meta"><span>KKTP: ≥ 70</span><span>Langkah 3</span></div>
        <button class="btn btn-amber" type="button" data-go="evaluasi">Mulai Evaluasi →</button>
      </article>
    </section>

    <div class="section-head">
      <div>
        <h2>Pendekatan STEM dalam Materi Ini</h2>
        <p>Empat pilar yang menyatu untuk memecahkan masalah nyata di sekitar kita.</p>
      </div>
    </div>

    <section class="stem-grid">
      <div class="stem-card S">
        <div class="stem-letter">S</div>
        <h4>Science (Sains)</h4>
        <p>Memahami konsep gaya, jenis gaya, gaya gesek, gravitasi, magnet, serta pengaruhnya pada gerak benda.</p>
      </div>
      <div class="stem-card T">
        <div class="stem-letter">T</div>
        <h4>Technology (Teknologi)</h4>
        <p>Mengenal pemanfaatan gaya pada alat sehari-hari: rem sepeda, pelumas, katrol, shockbreaker, dan kereta Maglev.</p>
      </div>
      <div class="stem-card E">
        <div class="stem-letter">E</div>
        <h4>Engineering (Rekayasa)</h4>
        <p>Merancang dan menguji prototipe mobil mainan melalui langkah <em>Engineering Design Process</em> (EDP).</p>
      </div>
      <div class="stem-card M">
        <div class="stem-letter">M</div>
        <h4>Mathematics (Matematika)</h4>
        <p>Menghitung kecepatan (<code>v = s ÷ t</code>), jarak, waktu, dan resultan gaya dalam satuan Newton.</p>
      </div>
    </section>

    <section class="card">
      <div class="section-head" style="margin-top:0;">
        <div>
          <h2>🏅 Koleksi Lencana Pencapaian</h2>
          <p>Kumpulkan semua 6 lencana dengan menyelesaikan modul, mini-game, dan evaluasi!</p>
        </div>
        <span class="pill pill-amber">⭐ ${computeStars()} / 20 Bintang</span>
      </div>
      <div class="badges-row">
        ${BADGES_DATA.map(b => {
          const ok = isBadgeUnlocked(b.id);
          return `
            <div class="badge-item ${ok ? 'unlocked' : ''}">
              <span class="badge-icon">${b.icon}</span>
              <div>
                <strong>${b.name} ${ok ? '✓' : ''}</strong>
                <small>${b.desc}</small>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;

  main.querySelector('#cta-start-modul').addEventListener('click', () => navigate('modul'));
  main.querySelector('#cta-go-latihan').addEventListener('click', () => navigate('latihan'));
  main.querySelectorAll('[data-go]').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.go));
  });

  main.querySelector('#btn-save-profile').addEventListener('click', () => {
    SoundFX.correct();
    state.studentName = main.querySelector('#inp-name').value.trim();
    state.studentClass = main.querySelector('#inp-class').value;
    saveState();
    showToast(`Identitas tersimpan: ${state.studentName || 'Siswa'} (${state.studentClass})`);
  });

  main.querySelector('#btn-reset-all').addEventListener('click', () => {
    showModal(
      'Reset Semua Progres?',
      'Nama, progres modul, bintang, dan nilai evaluasi yang tersimpan di browser ini akan dikosongkan.',
      [
        { label: 'Batal', cls: 'btn-soft' },
        {
          label: 'Ya, Reset',
          cls: 'btn-danger',
          onClick: () => {
            state = defaultState();
            saveState();
            render();
            showToast('Progres berhasil direset.');
          }
        }
      ]
    );
  });
}

/* ================= VIEW 2: MODUL & BAHAN AJAR ================= */
const CHAPTER_META = [
  { num: 1, title: 'Mengenal Gaya & Pengaruhnya' },
  { num: 2, title: 'Jenis-Jenis Gaya & Gesekan' },
  { num: 3, title: 'Gerak, Jarak, Waktu & Kecepatan' },
  { num: 4, title: 'Pesawat Sederhana & Rekayasa' },
  { num: 5, title: 'Rangkuman & Proyek Mini STEM' }
];

function markChapterDone(num) {
  if (!state.completedChapters.includes(num)) {
    state.completedChapters.push(num);
    saveState();
    SoundFX.correct();
    showToast(`🎉 Bab ${num} selesai! +1 Bintang`);
  }
}

function renderModul(main) {
  const isDone = state.completedChapters.includes(currentChapter);

  main.innerHTML = `
    <div class="section-head" style="margin-top:0;">
      <div>
        <h2>📘 Modul &amp; Bahan Ajar IPAS Kelas V</h2>
        <p>Pelajari 5 bab secara berurutan dan coba simulasi interaktif di setiap bab!</p>
      </div>
      <span class="pill ${state.completedChapters.length === 5 ? 'pill-green' : 'pill-blue'}">${state.completedChapters.length} / 5 Bab Selesai</span>
    </div>

    <div class="module-layout">
      <aside class="chapter-sidebar">
        ${CHAPTER_META.map(ch => {
          const done = state.completedChapters.includes(ch.num);
          return `
            <button type="button" class="chapter-btn ${currentChapter === ch.num ? 'active' : ''}" data-ch="${ch.num}">
              <span class="ch-num">${ch.num}</span>
              <span>${ch.title}</span>
              <span class="ch-done">${done ? '✅' : ''}</span>
            </button>
          `;
        }).join('')}
      </aside>

      <article class="card lesson-card" id="lesson-content"></article>
    </div>
  `;

  main.querySelectorAll('.chapter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      SoundFX.click();
      currentChapter = Number(btn.dataset.ch);
      renderModul(main);
    });
  });

  const content = main.querySelector('#lesson-content');
  if (currentChapter === 1) renderChapter1(content, isDone);
  else if (currentChapter === 2) renderChapter2(content, isDone);
  else if (currentChapter === 3) renderChapter3(content, isDone);
  else if (currentChapter === 4) renderChapter4(content, isDone);
  else renderChapter5(content, isDone);

  // Bind common bottom nav
  const prevBtn = content.querySelector('#btn-ch-prev');
  const nextBtn = content.querySelector('#btn-ch-next');
  const doneBtn = content.querySelector('#btn-ch-done');
  if (prevBtn) prevBtn.addEventListener('click', () => { SoundFX.click(); currentChapter--; renderModul(main); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  if (doneBtn) doneBtn.addEventListener('click', () => { markChapterDone(currentChapter); renderModul(main); });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    markChapterDone(currentChapter);
    if (currentChapter < 5) {
      currentChapter++;
      renderModul(main);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('latihan');
    }
  });
}

function lessonFooterHtml(chNum, isDone) {
  return `
    <div class="lesson-nav-row">
      <button type="button" class="btn btn-soft btn-sm" id="btn-ch-prev" ${chNum === 1 ? 'disabled' : ''}>← Bab Sebelumnya</button>
      <button type="button" class="btn ${isDone ? 'btn-soft' : 'btn-teal'} btn-sm" id="btn-ch-done">${isDone ? '✅ Bab Sudah Selesai' : '✓ Tandai Selesai (+1 ⭐)'}</button>
      <button type="button" class="btn btn-primary btn-sm" id="btn-ch-next">${chNum < 5 ? 'Selesai &amp; Bab Berikutnya →' : 'Lanjut ke Latihan Game →'}</button>
    </div>
  `;
}

function renderChapter1(el, isDone) {
  el.innerHTML = `
    <div class="lesson-header">
      <div>
        <span class="pill pill-S">Bab 1 • Science &amp; Math Dasar</span>
        <h2>Mengenal Gaya dan Pengaruhnya pada Benda</h2>
      </div>
    </div>

    <div class="lesson-block">
      <p>Setiap hari kita sebenarnya melakukan <strong>gaya</strong>: saat membuka pintu kelas, mendorong meja, menarik tas, atau menendang bola di lapangan. Dalam ilmu sains, <strong>gaya adalah tarikan atau dorongan yang bekerja pada suatu benda</strong>.</p>
      <div class="callout">
        <strong>📏 Tahukah Kamu?</strong> Besar gaya diukur menggunakan alat bernama <strong>dinamometer (neraca pegas)</strong> dengan satuan <strong>Newton (N)</strong>. Nama ini diambil dari ilmuwan terkenal <em>Sir Isaac Newton</em>!
      </div>
    </div>

    <div class="lesson-block">
      <h3>5 Pengaruh Gaya terhadap Benda</h3>
      <div class="info-table-wrap">
        <table class="info-table">
          <thead>
            <tr><th>No</th><th>Pengaruh Gaya</th><th>Contoh dalam Kehidupan Sehari-hari</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td><strong>Benda diam menjadi bergerak</strong></td><td>Menendang bola diam di titik penalti, mendorong gerobak.</td></tr>
            <tr><td>2</td><td><strong>Benda bergerak menjadi diam</strong></td><td>Mengerem sepeda yang sedang melaju, menangkap bola kasti.</td></tr>
            <tr><td>3</td><td><strong>Mengubah arah gerak benda</strong></td><td>Kiper menepis bola ke samping, memukul bola bulu tangkis.</td></tr>
            <tr><td>4</td><td><strong>Mengubah kecepatan benda</strong></td><td>Mengayuh sepeda lebih cepat saat berada di jalan lurus.</td></tr>
            <tr><td>5</td><td><strong>Mengubah bentuk benda</strong></td><td>Menekan plastisin menjadi pipih, meremas botol plastik kosong.</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div id="sim-ch1"></div>

    <div class="lesson-block">
      <h3>🔗 Koneksi STEM</h3>
      <div class="stem-box-grid">
        <div class="stem-mini S"><strong>S — Science</strong>Gaya digambarkan dengan panah (vektor) yang punya besar (Newton) dan arah.</div>
        <div class="stem-mini M"><strong>M — Mathematics</strong>Dua gaya searah dijumlahkan (<code>F₁ + F₂</code>), berlawanan arah dikurangkan (<code>F₁ − F₂</code>).</div>
      </div>
    </div>
    ${lessonFooterHtml(1, isDone)}
  `;
  Simulations.mountPushSim(el.querySelector('#sim-ch1'));
}

function renderChapter2(el, isDone) {
  const activeForce = FORCE_TYPES.find(f => f.id === selectedForceId) || FORCE_TYPES[0];
  el.innerHTML = `
    <div class="lesson-header">
      <div>
        <span class="pill pill-S">Bab 2 • Science &amp; Technology</span>
        <h2>Jenis-Jenis Gaya dan Rahasia Gaya Gesek</h2>
      </div>
    </div>

    <div class="lesson-block">
      <p>Ada <strong>6 jenis gaya</strong> utama yang perlu kita kenali di kelas V SD. <strong>Klik salah satu kartu</strong> di bawah ini untuk mempelajari penjelasan lengkap dan koneksi STEM-nya!</p>
      <div class="force-grid">
        ${FORCE_TYPES.map(f => `
          <button type="button" class="force-card ${f.id === selectedForceId ? 'selected' : ''}" data-force="${f.id}">
            <div class="force-card-head"><span class="force-card-icon">${f.icon}</span><span>${f.name}</span></div>
            <p>${f.short}</p>
          </button>
        `).join('')}
      </div>
      <div class="force-detail-box" id="force-detail">
        <h4>${activeForce.icon} ${activeForce.name}</h4>
        <p>${activeForce.detail}</p>
        <p><strong>Manfaat / Dampak:</strong> ${activeForce.benefits}</p>
        <p style="margin:0;"><strong>🔗 Koneksi STEM:</strong> ${activeForce.stem}</p>
      </div>
    </div>

    <div id="sim-ch2"></div>

    <div class="lesson-block">
      <h3>Cara Memperbesar &amp; Memperkecil Gaya Gesek</h3>
      <div class="info-table-wrap">
        <table class="info-table">
          <thead>
            <tr><th>Memperbesar Gaya Gesek (Agar Tidak Licin)</th><th>Memperkecil Gaya Gesek (Agar Lebih Lancar)</th></tr>
          </thead>
          <tbody>
            <tr><td>Membuat alur/ulir pada ban motor dan mobil</td><td>Memberi oli (pelumas) pada rantai sepeda &amp; mesin</td></tr>
            <tr><td>Memasang pul/gerigi pada sepatu bola</td><td>Memasang roda berporos atau bantalan peluru (<em>bearing</em>)</td></tr>
            <tr><td>Memasang karet keset di lantai kamar mandi</td><td>Menghaluskan permukaan papan seluncur atau meja</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    ${lessonFooterHtml(2, isDone)}
  `;

  el.querySelectorAll('[data-force]').forEach(btn => {
    btn.addEventListener('click', () => {
      SoundFX.click();
      selectedForceId = btn.dataset.force;
      renderChapter2(el, isDone);
      // re-attach nav buttons because innerHTML replaced
      const parent = document.getElementById('app-main');
      const prevBtn = el.querySelector('#btn-ch-prev');
      const nextBtn = el.querySelector('#btn-ch-next');
      const doneBtn = el.querySelector('#btn-ch-done');
      if (prevBtn) prevBtn.addEventListener('click', () => { SoundFX.click(); currentChapter--; renderModul(parent); window.scrollTo({ top: 0, behavior: 'smooth' }); });
      if (doneBtn) doneBtn.addEventListener('click', () => { markChapterDone(currentChapter); renderModul(parent); });
      if (nextBtn) nextBtn.addEventListener('click', () => { markChapterDone(currentChapter); currentChapter++; renderModul(parent); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    });
  });

  Simulations.mountFrictionSim(el.querySelector('#sim-ch2'));
}

function renderChapter3(el, isDone) {
  el.innerHTML = `
    <div class="lesson-header">
      <div>
        <span class="pill pill-M">Bab 3 • Mathematics dalam STEM</span>
        <h2>Gerak, Jarak, Waktu, dan Kecepatan</h2>
      </div>
    </div>

    <div class="lesson-block">
      <p>Suatu benda dikatakan <strong>bergerak</strong> jika kedudukannya (posisinya) berubah terhadap suatu titik acuan. Untuk mengukur seberapa cepat suatu benda berpindah, kita menggunakan perhitungan <strong>kecepatan</strong>.</p>
      <div class="formula-row">
        <svg viewBox="0 0 180 150" width="180" height="150" xmlns="http://www.w3.org/2000/svg" aria-label="Segitiga Rumus Jarak Kecepatan Waktu">
          <polygon points="90,10 16,138 164,138" fill="#d1fae5" stroke="#059669" stroke-width="5" stroke-linejoin="round"/>
          <line x1="53" y1="74" x2="127" y2="74" stroke="#059669" stroke-width="4"/>
          <line x1="90" y1="74" x2="90" y2="138" stroke="#059669" stroke-width="4"/>
          <text x="90" y="60" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="28" fill="#065f46">S</text>
          <text x="64" y="118" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="26" fill="#065f46">V</text>
          <text x="116" y="118" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="26" fill="#065f46">T</text>
          <text x="90" y="116" text-anchor="middle" font-size="16" font-weight="800" fill="#047857">×</text>
        </svg>
        <div>
          <h4 style="color:#065f46;">Segitiga Rumus Praktis S – V – T</h4>
          <ul style="margin:0.35rem 0 0; padding-left:1.25rem; font-size:0.95rem;">
            <li><strong>S = Jarak</strong> (meter atau km) → <code>s = v × t</code></li>
            <li><strong>V = Kecepatan</strong> (m/s atau km/jam) → <code>v = s ÷ t</code></li>
            <li><strong>T = Waktu</strong> (detik/s atau jam) → <code>t = s ÷ v</code></li>
          </ul>
          <p style="margin:0.5rem 0 0; font-size:0.88rem; color:#047857;"><strong>Tips:</strong> Tutup huruf yang ingin dicari pada segitiga untuk langsung melihat rumusnya!</p>
        </div>
      </div>
    </div>

    <div id="sim-ch3"></div>

    <div class="lesson-block">
      <h3>Contoh Soal Mudah</h3>
      <div class="callout tip">
        <strong>Contoh 1 (Kecepatan):</strong> Dika berlari sejauh <code>60 m</code> dalam waktu <code>12 detik</code>. Kecepatan Dika adalah <code>v = 60 ÷ 12 = 5 m/s</code>.<br/>
        <strong>Contoh 2 (Jarak):</strong> Sepeda bergerak <code>4 m/s</code> selama <code>8 detik</code>. Jaraknya adalah <code>s = 4 × 8 = 32 meter</code>.<br/>
        <strong>Contoh 3 (Waktu):</strong> Kelereng meluncur <code>30 m</code> dengan kecepatan <code>5 m/s</code>. Waktunya adalah <code>t = 30 ÷ 5 = 6 detik</code>.
      </div>
    </div>
    ${lessonFooterHtml(3, isDone)}
  `;
  Simulations.mountSpeedSim(el.querySelector('#sim-ch3'));
}

function renderChapter4(el, isDone) {
  el.innerHTML = `
    <div class="lesson-header">
      <div>
        <span class="pill pill-E">Bab 4 • Technology &amp; Engineering</span>
        <h2>Pesawat Sederhana dan Proses Rekayasa (EDP)</h2>
      </div>
    </div>

    <div class="lesson-block">
      <p>Manusia menciptakan <strong>pesawat sederhana</strong> (alat mekanis sederhana) agar pekerjaan yang membutuhkan gaya besar menjadi jauh lebih mudah, ringan, dan hemat tenaga.</p>
      <div class="force-grid" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr));">
        ${SIMPLE_MACHINES.map(m => `
          <div class="force-card" style="cursor:default;">
            <div class="force-card-head"><span class="force-card-icon">${m.icon}</span><span>${m.name}</span></div>
            <p style="margin-bottom:0.45rem;">${m.desc}</p>
            <p style="font-size:0.82rem;color:var(--text);"><strong>Contoh:</strong> ${m.examples}</p>
            <p style="font-size:0.82rem;color:var(--teal);margin-top:0.35rem;"><strong>Manfaat:</strong> ${m.use}</p>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="lesson-block">
      <h3>🛠️ Proses Rekayasa Teknik (Engineering Design Process)</h3>
      <p>Dalam pembelajaran berbasis <strong>STEM</strong>, kita tidak hanya menghafal teori, tetapi juga berpikir seperti seorang <strong>insinyur</strong> melalui 5 langkah berikut:</p>
      <div class="edp-steps">
        <div class="edp-step"><div class="edp-num">1</div><strong>Tanya</strong><small>Apa masalah yang ingin dipecahkan?</small></div>
        <div class="edp-step"><div class="edp-num">2</div><strong>Bayangkan</strong><small>Cari ide solusi dari konsep gaya &amp; gerak.</small></div>
        <div class="edp-step"><div class="edp-num">3</div><strong>Rancang</strong><small>Gambar sketsa dan pilih bahan terbaik.</small></div>
        <div class="edp-step"><div class="edp-num">4</div><strong>Buat</strong><small>Rakit prototipe sesuai rancangan.</small></div>
        <div class="edp-step"><div class="edp-num">5</div><strong>Uji &amp; Perbaiki</strong><small>Catat hasil uji, lalu sempurnakan!</small></div>
      </div>
      <div class="callout warn">
        <strong>Coba Nanti di Menu Latihan!</strong> Di arena <em>Lab Rekayasa Mobil Mainan</em>, kamu akan langsung mempraktikkan langkah <strong>Rancang → Uji → Perbaiki</strong> untuk mencapai garis target!
      </div>
    </div>
    ${lessonFooterHtml(4, isDone)}
  `;
}

function renderChapter5(el, isDone) {
  el.innerHTML = `
    <div class="lesson-header">
      <div>
        <span class="pill pill-amber">Bab 5 • Rangkuman &amp; Proyek STEM</span>
        <h2>Rangkuman Materi &amp; Proyek Mini Mobil Bertenaga Angin</h2>
      </div>
    </div>

    <div class="lesson-block">
      <h3>📌 Rangkuman Cepat untuk Persiapan Evaluasi</h3>
      <ul style="padding-left:1.25rem;">
        <li><strong>Gaya</strong> = tarikan atau dorongan (diukur dengan <em>dinamometer</em>, satuan <em>Newton</em>).</li>
        <li>Gaya dapat menggerakkan benda diam, menghentikan benda bergerak, mengubah arah, mengubah kecepatan, dan mengubah bentuk.</li>
        <li><strong>Gaya gesek</strong> berlawanan arah gerak benda. Permukaan kasar → gesek besar; permukaan licin → gesek kecil.</li>
        <li><strong>Gaya gravitasi</strong> menarik benda ke pusat bumi. <strong>Magnet</strong>: kutub senama tolak-menolak, berlawanan tarik-menarik.</li>
        <li><strong>Rumus gerak:</strong> <code>v = s ÷ t</code>, <code>s = v × t</code>, <code>t = s ÷ v</code>.</li>
        <li><strong>Resultan gaya:</strong> searah dijumlahkan (<code>F₁ + F₂</code>), berlawanan arah dikurangkan (<code>F₁ − F₂</code>).</li>
        <li><strong>4 Pesawat sederhana:</strong> Tuas/Pengungkit, Bidang Miring, Katrol, dan Roda Berporos.</li>
      </ul>
    </div>

    <div class="lesson-block worksheet-box">
      <h3 style="color:#9a3412;">🚗 Proyek Mini Kelas / Rumah: Mobil Layar Bertenaga Angin</h3>
      <p><strong>Alat &amp; Bahan Sederhana:</strong> Botol plastik bekas (bodi), 4 tutup botol (roda), 2 sedotan + tusuk sate (poros), kertas karton (layar angin), selotip, dan kipas angin kecil / tiupan.</p>
      <p style="font-size:0.88rem;"><strong>Tantangan:</strong> Bagaimana cara membuat mobil melaju paling jauh? Catat hasil 3 kali uji cobamu di tabel pengamatan digital di bawah ini (tersimpan otomatis!):</p>
      <div class="info-table-wrap">
        <table class="info-table">
          <thead>
            <tr><th style="width:90px;">Uji Coba</th><th>Perubahan Desain (Ukuran layar / roda)</th><th style="width:120px;">Jarak (cm)</th><th>Catatan Perbaikan</th></tr>
          </thead>
          <tbody>
            ${state.worksheet.map((row, idx) => `
              <tr>
                <td><strong>Ke-${row.coba}</strong></td>
                <td><input class="worksheet-input" data-ws="${idx}" data-field="desain" value="${escapeHtml(row.desain)}" placeholder="Mis. layar kecil, botol ringan"/></td>
                <td><input class="worksheet-input" data-ws="${idx}" data-field="jarak" value="${escapeHtml(row.jarak)}" placeholder="Mis. 85 cm"/></td>
                <td><input class="worksheet-input" data-ws="${idx}" data-field="catatan" value="${escapeHtml(row.catatan)}" placeholder="Mis. perbesar layar"/></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
    ${lessonFooterHtml(5, isDone)}
  `;

  el.querySelectorAll('[data-ws]').forEach(inp => {
    inp.addEventListener('change', () => {
      const idx = Number(inp.dataset.ws);
      const field = inp.dataset.field;
      state.worksheet[idx][field] = inp.value;
      saveState();
      showToast('Catatan pengamatan tersimpan!');
    });
  });
}

/* ================= VIEW 3: LATIHAN & MINI-GAME ================= */
function renderLatihan(main) {
  if (activeGame === 'A') { renderGameA(main); return; }
  if (activeGame === 'B') { renderGameB(main); return; }
  if (activeGame === 'C') { renderGameC(main); return; }

  main.innerHTML = `
    <div class="section-head" style="margin-top:0;">
      <div>
        <h2>🎮 Latihan Soal &amp; Lab Mini-Game STEM</h2>
        <p>Pilih arena bermain untuk melatih pemahamanmu sebelum mengerjakan Evaluasi Akhir!</p>
      </div>
    </div>

    <section class="game-hub-grid">
      <article class="game-card">
        <div class="game-icon" style="background:var(--stem-s-bg);">🕵️</div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="pill pill-S">S • Science</span>
          <span class="pill ${state.gameABest >= 80 ? 'pill-green' : 'pill-amber'}">Terbaik: ${state.gameABest}%</span>
        </div>
        <h3>Sortir &amp; Tebak Gaya</h3>
        <p>10 skenario bergambar sehari-hari! Tebak jenis gaya, pengaruh gaya, dan pesawat sederhana yang bekerja dengan umpan balik langsung.</p>
        <button class="btn btn-primary" type="button" id="start-game-a">▶️ Mainkan (10 Soal)</button>
      </article>

      <article class="game-card">
        <div class="game-icon" style="background:var(--stem-e-bg);">🛠️</div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="pill pill-E">E &amp; T • Rekayasa</span>
          <span class="pill ${state.gameBDone.length >= 3 ? 'pill-green' : 'pill-amber'}">Misi: ${state.gameBDone.length}/3</span>
        </div>
        <h3>Lab Rekayasa Mobil Mainan</h3>
        <p>Jadilah insinyur cilik! Atur kekuatan dorong, jenis roda (gesekan), dan beban muatan agar mobilmu berhenti tepat di zona target.</p>
        <button class="btn btn-amber" type="button" id="start-game-b">🚗 Masuk Lab (3 Misi)</button>
      </article>

      <article class="game-card">
        <div class="game-icon" style="background:var(--stem-m-bg);">📐</div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="pill pill-M">M • Matematika</span>
          <span class="pill ${state.gameCBest >= 75 ? 'pill-green' : 'pill-amber'}">Terbaik: ${state.gameCBest}%</span>
        </div>
        <h3>Hitung Cepat Kecepatan</h3>
        <p>8 tantangan menghitung kecepatan (<code>v=s/t</code>), jarak, waktu, dan resultan gaya lengkap dengan petunjuk rumus!</p>
        <button class="btn btn-teal" type="button" id="start-game-c">⚡ Mulai Hitung (8 Soal)</button>
      </article>
    </section>

    <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
      <div>
        <h3 style="margin:0;">Sudah percaya diri dari latihan?</h3>
        <p style="margin:0;color:var(--text-muted);font-size:0.92rem;">Saatnya uji kemampuanmu pada 20 soal Evaluasi Pilihan Ganda untuk meraih Piagam Digital!</p>
      </div>
      <button class="btn btn-primary" type="button" id="latihan-to-eval">📝 Lanjut ke Evaluasi →</button>
    </div>
  `;

  main.querySelector('#start-game-a').addEventListener('click', () => {
    SoundFX.click();
    activeGame = 'A';
    gameSession = { idx: 0, correct: 0, streak: 0, picked: null, questions: shuffleArray(GAME_A_QUESTIONS) };
    renderLatihan(main);
  });
  main.querySelector('#start-game-b').addEventListener('click', () => {
    SoundFX.click();
    activeGame = 'B';
    gameSession = { missionIdx: 0, push: 15, wheel: 'sedang', load: 'ringan', lastResult: null };
    renderLatihan(main);
  });
  main.querySelector('#start-game-c').addEventListener('click', () => {
    SoundFX.click();
    activeGame = 'C';
    gameSession = { idx: 0, correct: 0, streak: 0, picked: null, questions: shuffleArray(GAME_C_QUESTIONS) };
    renderLatihan(main);
  });
  main.querySelector('#latihan-to-eval').addEventListener('click', () => navigate('evaluasi'));
}

/* --- Game A & Game C shared quiz renderer --- */
function renderQuizGame(main, type) {
  const qs = gameSession.questions;
  const total = qs.length;

  if (gameSession.idx >= total) {
    const pct = Math.round((gameSession.correct / total) * 100);
    if (type === 'A' && pct > state.gameABest) { state.gameABest = pct; saveState(); }
    if (type === 'C' && pct > state.gameCBest) { state.gameCBest = pct; saveState(); }
    SoundFX.complete();

    main.innerHTML = `
      <div class="quiz-box card result-hero">
        <h2>${pct >= 75 ? '🎉 Hebat Sekali!' : '💪 Bagus, Terus Berlatih!'}</h2>
        <p>${type === 'A' ? 'Game Sortir & Tebak Gaya' : 'Game Hitung Cepat Kecepatan'} Selesai</p>
        <div class="score-circle ${pct >= 75 ? 'pass' : 'retry'}">
          <div><strong>${pct}%</strong><small>${gameSession.correct}/${total} Benar</small></div>
        </div>
        <div style="display:flex;gap:0.65rem;justify-content:center;flex-wrap:wrap;margin-top:1rem;">
          <button class="btn btn-primary" type="button" id="qgame-retry">↺ Main Lagi</button>
          <button class="btn btn-soft" type="button" id="qgame-back">← Daftar Latihan</button>
          <button class="btn btn-amber" type="button" id="qgame-eval">📝 Lanjut Evaluasi</button>
        </div>
      </div>
    `;
    main.querySelector('#qgame-retry').addEventListener('click', () => {
      gameSession = { idx: 0, correct: 0, streak: 0, picked: null, questions: shuffleArray(type === 'A' ? GAME_A_QUESTIONS : GAME_C_QUESTIONS) };
      renderQuizGame(main, type);
    });
    main.querySelector('#qgame-back').addEventListener('click', () => { activeGame = null; renderLatihan(main); });
    main.querySelector('#qgame-eval').addEventListener('click', () => navigate('evaluasi'));
    return;
  }

  const item = qs[gameSession.idx];
  const letters = ['A', 'B', 'C', 'D'];
  const answered = gameSession.picked !== null;
  const pctBar = Math.round((gameSession.idx / total) * 100);

  main.innerHTML = `
    <div class="quiz-box card">
      <div class="quiz-topbar">
        <button class="btn btn-soft btn-sm" type="button" id="qgame-exit">← Kembali</button>
        <div style="display:flex;gap:0.5rem;align-items:center;">
          <span class="pill pill-blue">Soal ${gameSession.idx + 1} / ${total}</span>
          <span class="pill pill-amber">🔥 Kombo: ${gameSession.streak}</span>
          <span class="pill pill-green">✅ ${gameSession.correct}</span>
        </div>
      </div>
      <div class="progress-bar" style="margin-bottom:1rem;"><div class="progress-fill" style="width:${pctBar}%"></div></div>
      ${item.scene ? `<div class="quiz-illustration">${makeSceneSVG(item.scene)}</div>` : ''}
      ${item.hint ? `<div class="callout tip" style="margin-top:0;font-size:0.88rem;"><strong>💡 Petunjuk:</strong> ${item.hint}</div>` : ''}
      <div class="quiz-question">${item.q}</div>
      <div class="options-grid">
        ${item.options.map((opt, idx) => {
          let cls = '';
          if (answered) {
            if (idx === item.answer) cls = 'correct';
            else if (idx === gameSession.picked) cls = 'wrong';
          }
          return `
            <button type="button" class="option-btn ${cls}" data-opt="${idx}" ${answered ? 'disabled' : ''}>
              <span class="opt-letter">${letters[idx]}</span>
              <span>${opt}</span>
            </button>
          `;
        }).join('')}
      </div>
      ${answered ? `
        <div class="feedback-banner ${gameSession.picked === item.answer ? 'ok' : 'bad'}">
          ${gameSession.picked === item.answer ? '✅ Tepat Sekali!' : `❌ Kurang tepat. Jawaban benar: <strong>${letters[item.answer]}</strong>.`}
          <div style="font-weight:600;margin-top:0.25rem;">${item.exp}</div>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:1rem;">
          <button type="button" class="btn btn-primary" id="qgame-next">${gameSession.idx + 1 < total ? 'Soal Berikutnya →' : 'Lihat Hasil →'}</button>
        </div>
      ` : ''}
    </div>
  `;

  main.querySelector('#qgame-exit').addEventListener('click', () => { SoundFX.click(); activeGame = null; renderLatihan(main); });
  main.querySelectorAll('[data-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.opt);
      gameSession.picked = idx;
      if (idx === item.answer) {
        gameSession.correct++;
        gameSession.streak++;
        SoundFX.correct();
      } else {
        gameSession.streak = 0;
        SoundFX.wrong();
      }
      renderQuizGame(main, type);
    });
  });
  const nextBtn = main.querySelector('#qgame-next');
  if (nextBtn) nextBtn.addEventListener('click', () => {
    SoundFX.click();
    gameSession.idx++;
    gameSession.picked = null;
    renderQuizGame(main, type);
  });
}

function renderGameA(main) { renderQuizGame(main, 'A'); }
function renderGameC(main) { renderQuizGame(main, 'C'); }

/* --- Game B: Lab Rekayasa Mobil Mainan (STEM Engineering) --- */
function renderGameB(main) {
  const mission = ENGINEERING_MISSIONS[gameSession.missionIdx];
  const wheelFriction = { halus: 2, sedang: 5, kasar: 8 };
  const loadMult = { ringan: 1.0, sedang: 1.25, berat: 1.5 };

  // Enforce locked mission constraints
  if (mission.requireLoad) gameSession.load = mission.requireLoad;
  if (mission.requirePush) gameSession.push = mission.requirePush;

  const fric = Math.round(wheelFriction[gameSession.wheel] * loadMult[gameSession.load]);
  const net = Math.max(0, gameSession.push - fric);
  const targetMinPx = 30 + (mission.minDist / mission.trackMax) * 510;
  const targetMaxPx = 30 + (mission.maxDist / mission.trackMax) * 510;
  const missionCleared = state.gameBDone.includes(mission.id);

  main.innerHTML = `
    <div class="quiz-box card" style="max-width:920px;">
      <div class="quiz-topbar">
        <button class="btn btn-soft btn-sm" type="button" id="lab-exit">← Daftar Latihan</button>
        <div class="choice-pills">
          ${ENGINEERING_MISSIONS.map((m, i) => `
            <button type="button" class="choice-pill ${i === gameSession.missionIdx ? 'active' : ''}" data-mission="${i}">
              Misi ${m.id} ${state.gameBDone.includes(m.id) ? '✅' : ''}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="callout warn" style="margin-top:0;">
        <strong>🛠️ ${mission.title}</strong> — ${mission.goalText}
        <div style="font-size:0.84rem;margin-top:0.2rem;"><em>Petunjuk:</em> ${mission.hint}</div>
      </div>

      <div class="sim-stage">
        <svg viewBox="0 0 600 165" xmlns="http://www.w3.org/2000/svg">
          <rect width="600" height="165" fill="#f0f9ff"/>
          <!-- Target Zone -->
          <rect x="${targetMinPx}" y="42" width="${targetMaxPx - targetMinPx}" height="78" fill="#86efac" opacity="0.55" stroke="#16a34a" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="${(targetMinPx + targetMaxPx) / 2}" y="35" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">ZONA TARGET (${mission.minDist}–${mission.maxDist} m)</text>
          <!-- Road -->
          <rect x="0" y="120" width="600" height="45" fill="#94a3b8"/>
          ${[0, 4, 8, 12, 16, 20, 24].map(m => {
            const x = 30 + (m / mission.trackMax) * 510;
            return `<line x1="${x}" y1="115" x2="${x}" y2="126" stroke="#fff" stroke-width="2"/>
                    <text x="${x}" y="143" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${m}m</text>`;
          }).join('')}
          <!-- Toy Car -->
          <g id="lab-car" transform="translate(30, 78)">
            <rect x="-18" y="12" width="54" height="22" rx="7" fill="#ea580c"/>
            <path d="M-8 12 L2 0 H22 L30 12 Z" fill="#fbbf24"/>
            <circle cx="-5" cy="36" r="8" fill="#1e293b"/>
            <circle cx="23" cy="36" r="8" fill="#1e293b"/>
            ${gameSession.load === 'berat' ? `<rect x="-14" y="-8" width="20" height="14" rx="2" fill="#475569"/>` : gameSession.load === 'sedang' ? `<rect x="-12" y="-2" width="14" height="10" rx="2" fill="#64748b"/>` : ''}
          </g>
        </svg>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.9rem;margin-bottom:0.9rem;">
        <div class="stat-chip" style="text-align:left;">
          <small style="margin-bottom:0.35rem;">1. Gaya Dorong Pegas (N)</small>
          <div class="choice-pills">
            ${[10, 15, 20].map(p => `
              <button type="button" class="choice-pill ${gameSession.push === p ? 'active' : ''}" data-push="${p}" ${mission.requirePush && mission.requirePush !== p ? 'disabled style="opacity:0.4;"' : ''}>${p} N</button>
            `).join('')}
          </div>
        </div>
        <div class="stat-chip" style="text-align:left;">
          <small style="margin-bottom:0.35rem;">2. Jenis Roda (Gaya Gesek)</small>
          <div class="choice-pills">
            ${[
              { k: 'halus', l: 'Halus (2N)' },
              { k: 'sedang', l: 'Sedang (5N)' },
              { k: 'kasar', l: 'Kasar (8N)' }
            ].map(w => `
              <button type="button" class="choice-pill ${gameSession.wheel === w.k ? 'active' : ''}" data-wheel="${w.k}">${w.l}</button>
            `).join('')}
          </div>
        </div>
        <div class="stat-chip" style="text-align:left;">
          <small style="margin-bottom:0.35rem;">3. Beban Muatan</small>
          <div class="choice-pills">
            ${[
              { k: 'ringan', l: 'Ringan' },
              { k: 'sedang', l: 'Sedang' },
              { k: 'berat', l: 'Berat' }
            ].map(l => `
              <button type="button" class="choice-pill ${gameSession.load === l.k ? 'active' : ''}" data-load="${l.k}" ${mission.requireLoad && mission.requireLoad !== l.k ? 'disabled style="opacity:0.4;"' : ''}>${l.l}</button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="sim-stats" style="margin-bottom:0.9rem;">
        <div class="stat-chip"><small>F Dorong</small><strong>${gameSession.push} N</strong></div>
        <div class="stat-chip"><small>F Gesek Total</small><strong>${fric} N</strong></div>
        <div class="stat-chip"><small>F Bersih (Dorong − Gesek)</small><strong>${net} N</strong></div>
        <div class="stat-chip"><small>Status Misi</small><strong id="lab-status-text">${missionCleared ? '✅ Tuntas' : '⏳ Belum'}</strong></div>
      </div>

      <div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;" id="lab-btn-row">
        <button type="button" class="btn btn-amber" id="btn-lab-test">🚀 Uji Coba Mobil!</button>
        ${missionCleared && gameSession.missionIdx < 2 ? `<button type="button" class="btn btn-primary" id="btn-lab-next">Misi Berikutnya →</button>` : ''}
      </div>

      <div id="lab-feedback"></div>
    </div>
  `;

  main.querySelector('#lab-exit').addEventListener('click', () => { SoundFX.click(); activeGame = null; renderLatihan(main); });
  main.querySelectorAll('[data-mission]').forEach(btn => btn.addEventListener('click', () => {
    SoundFX.click();
    gameSession.missionIdx = Number(btn.dataset.mission);
    renderGameB(main);
  }));
  main.querySelectorAll('[data-push]').forEach(btn => btn.addEventListener('click', () => {
    SoundFX.click();
    gameSession.push = Number(btn.dataset.push);
    renderGameB(main);
  }));
  main.querySelectorAll('[data-wheel]').forEach(btn => btn.addEventListener('click', () => {
    SoundFX.click();
    gameSession.wheel = btn.dataset.wheel;
    renderGameB(main);
  }));
  main.querySelectorAll('[data-load]').forEach(btn => btn.addEventListener('click', () => {
    SoundFX.click();
    gameSession.load = btn.dataset.load;
    renderGameB(main);
  }));

  const nextBtn = main.querySelector('#btn-lab-next');
  if (nextBtn) nextBtn.addEventListener('click', () => {
    SoundFX.click();
    gameSession.missionIdx++;
    renderGameB(main);
  });

  main.querySelector('#btn-lab-test').addEventListener('click', () => {
    SoundFX.launch();
    const dist = Math.max(0, Math.round(net * 1.4));
    const endPx = Math.min(545, 30 + (dist / mission.trackMax) * 510);
    const car = main.querySelector('#lab-car');
    const fb = main.querySelector('#lab-feedback');
    const start = performance.now();

    function animate(now) {
      const t = Math.min(1, (now - start) / 950);
      const ease = 1 - Math.pow(1 - t, 3);
      car.setAttribute('transform', `translate(${30 + (endPx - 30) * ease}, 78)`);
      if (t < 1) requestAnimationFrame(animate);
      else {
        const win = dist >= mission.minDist && dist <= mission.maxDist;
        if (win) {
          SoundFX.complete();
          if (!state.gameBDone.includes(mission.id)) {
            state.gameBDone.push(mission.id);
            saveState();
            showToast(`🛠️ Misi ${mission.id} Tuntas! +1 Bintang`);
            if (state.gameBDone.length === 3) {
              showToast('🏅 Lencana Insinyur Cilik STEM terbuka!');
            }
          }
          const stEl = main.querySelector('#lab-status-text');
          if (stEl) stEl.textContent = '✅ Tuntas';
          const mBtn = main.querySelector(`[data-mission="${gameSession.missionIdx}"]`);
          if (mBtn && !mBtn.textContent.includes('✅')) mBtn.textContent = `Misi ${mission.id} ✅`;
          if (gameSession.missionIdx < 2 && !main.querySelector('#btn-lab-next')) {
            const nb = document.createElement('button');
            nb.type = 'button';
            nb.className = 'btn btn-primary';
            nb.id = 'btn-lab-next';
            nb.textContent = 'Misi Berikutnya →';
            nb.addEventListener('click', () => {
              SoundFX.click();
              gameSession.missionIdx++;
              renderGameB(main);
            });
            main.querySelector('#lab-btn-row').appendChild(nb);
          }
          fb.innerHTML = `<div class="feedback-banner ok">🎉 Berhasil! Mobil berhenti di jarak <strong>${dist} m</strong> (masuk zona target ${mission.minDist}–${mission.maxDist} m). Rancanganmu hebat!</div>`;
        } else {
          SoundFX.wrong();
          const tip = dist < mission.minDist
            ? 'Jarak terlalu pendek! Coba perbesar gaya dorong atau perkecil gaya gesek roda/beban.'
            : 'Jarak terlalu jauh! Coba kurangi gaya dorong atau perbesar gaya gesek roda/beban.';
          fb.innerHTML = `<div class="feedback-banner bad">📏 Hasil uji coba: <strong>${dist} m</strong> (di luar zona ${mission.minDist}–${mission.maxDist} m). ${tip}</div>`;
        }
      }
    }
    requestAnimationFrame(animate);
  });
}

/* ================= VIEW 4: EVALUASI PILIHAN GANDA ================= */
function renderEvaluasi(main) {
  if (!evalSession) {
    if (state.evalHistory && !evalSession) {
      renderEvalLandingOrResult(main, true);
      return;
    }
    renderEvalLandingOrResult(main, false);
    return;
  }

  if (evalSession.finished) {
    renderEvalResult(main);
    return;
  }

  const qObj = evalSession.questions[evalSession.idx];
  const letters = ['A', 'B', 'C', 'D'];
  const answeredCount = Object.keys(evalSession.answers).length;
  const isFlagged = evalSession.flagged.includes(qObj.id);
  const picked = evalSession.answers[qObj.id];

  main.innerHTML = `
    <div class="eval-layout">
      <div class="card">
        <div class="quiz-topbar">
          <div style="display:flex;gap:0.45rem;align-items:center;flex-wrap:wrap;">
            <span class="pill pill-blue">Soal ${evalSession.idx + 1} / ${evalSession.questions.length}</span>
            <span class="pill pill-${qObj.stem}">${qObj.stem} • ${qObj.topic}</span>
            <span class="pill pill-amber">${qObj.level}</span>
          </div>
          <span class="pill pill-blue" id="eval-timer">⏱️ ${formatTime(evalSession.elapsed)}</span>
        </div>

        <div class="progress-bar" style="margin-bottom:1rem;">
          <div class="progress-fill" style="width:${Math.round((answeredCount / evalSession.questions.length) * 100)}%"></div>
        </div>

        <div class="quiz-question">${qObj.q}</div>

        <div class="options-grid">
          ${qObj.options.map((opt, i) => `
            <button type="button" class="option-btn ${picked === i ? 'selected' : ''}" data-eopt="${i}">
              <span class="opt-letter">${letters[i]}</span>
              <span>${opt}</span>
            </button>
          `).join('')}
        </div>

        <div class="lesson-nav-row">
          <button type="button" class="btn btn-soft btn-sm" id="eval-prev" ${evalSession.idx === 0 ? 'disabled' : ''}>← Sebelumnya</button>
          <button type="button" class="btn ${isFlagged ? 'btn-amber' : 'btn-soft'} btn-sm" id="eval-flag">${isFlagged ? '🚩 Ditandai Ragu' : '🏳️ Ragu-ragu'}</button>
          ${evalSession.idx < evalSession.questions.length - 1
            ? `<button type="button" class="btn btn-primary btn-sm" id="eval-next">Berikutnya →</button>`
            : `<button type="button" class="btn btn-teal btn-sm" id="eval-submit-inline">✅ Kumpulkan Jawaban</button>`}
        </div>
      </div>

      <aside class="card">
        <h4 style="margin-bottom:0.25rem;">Navigasi Soal</h4>
        <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:0.5rem;">Terjawab: <strong>${answeredCount}/${evalSession.questions.length}</strong></p>
        <div class="q-grid">
          ${evalSession.questions.map((q, i) => {
            const cls = [
              'q-num-btn',
              i === evalSession.idx ? 'current' : '',
              evalSession.flagged.includes(q.id) ? 'flagged' : (evalSession.answers[q.id] !== undefined ? 'answered' : '')
            ].join(' ');
            return `<button type="button" class="${cls}" data-ejump="${i}">${i + 1}</button>`;
          }).join('')}
        </div>
        <div class="legend-row">
          <div><span class="legend-dot" style="background:var(--green-soft);border:1px solid #86efac;"></span>Sudah dijawab</div>
          <div><span class="legend-dot" style="background:var(--amber-soft);border:1px solid #fcd34d;"></span>Ditandai ragu-ragu</div>
          <div><span class="legend-dot" style="background:var(--surface-soft);border:1px solid var(--border);"></span>Belum dijawab</div>
        </div>
        <button type="button" class="btn btn-teal" style="width:100%;" id="eval-submit-side">✅ Selesai &amp; Kumpulkan</button>
      </aside>
    </div>
  `;

  main.querySelectorAll('[data-eopt]').forEach(btn => btn.addEventListener('click', () => {
    SoundFX.click();
    evalSession.answers[qObj.id] = Number(btn.dataset.eopt);
    renderEvaluasi(main);
  }));
  main.querySelector('#eval-prev').addEventListener('click', () => { SoundFX.click(); evalSession.idx--; renderEvaluasi(main); });
  const nextBtn = main.querySelector('#eval-next');
  if (nextBtn) nextBtn.addEventListener('click', () => { SoundFX.click(); evalSession.idx++; renderEvaluasi(main); });
  main.querySelector('#eval-flag').addEventListener('click', () => {
    SoundFX.click();
    if (evalSession.flagged.includes(qObj.id)) evalSession.flagged = evalSession.flagged.filter(x => x !== qObj.id);
    else evalSession.flagged.push(qObj.id);
    renderEvaluasi(main);
  });
  main.querySelectorAll('[data-ejump]').forEach(btn => btn.addEventListener('click', () => {
    SoundFX.click();
    evalSession.idx = Number(btn.dataset.ejump);
    renderEvaluasi(main);
  }));
  const submitHandler = () => confirmSubmitEval(main);
  const subInline = main.querySelector('#eval-submit-inline');
  if (subInline) subInline.addEventListener('click', submitHandler);
  main.querySelector('#eval-submit-side').addEventListener('click', submitHandler);
}

function renderEvalLandingOrResult(main, hasHistory) {
  if (hasHistory && evalSession === null && state.evalHistory) {
    // Show landing with option to view previous result
  }
  main.innerHTML = `
    <div class="quiz-box card" style="max-width:740px;">
      <div style="text-align:center;margin-bottom:1.25rem;">
        <span class="pill pill-amber">Tahap 3 • Evaluasi Akhir Pilihan Ganda</span>
        <h2 style="margin-top:0.5rem;font-size:1.75rem;">Uji Pemahaman: Gaya &amp; Gerak (STEM)</h2>
        <p style="color:var(--text-muted);">Jawablah <strong>20 soal pilihan ganda (A–D)</strong> dengan teliti. Setelah selesai, kamu langsung mendapatkan nilai, analisis per pilar STEM, pembahasan lengkap, dan piagam penghargaan!</p>
      </div>

      <div class="sim-stats" style="margin-bottom:1.2rem;">
        <div class="stat-chip"><small>Jumlah Soal</small><strong>20 PG</strong></div>
        <div class="stat-chip"><small>Batas Tuntas (KKTP)</small><strong>≥ 70</strong></div>
        <div class="stat-chip"><small>Cakupan Pilar</small><strong>S • T • E • M</strong></div>
        <div class="stat-chip"><small>Nilai Terbaikmu</small><strong>${state.evalBest !== null ? state.evalBest : '-'}</strong></div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;margin-bottom:1.1rem;">
        <div class="field">
          <label for="ev-name">Nama Siswa (untuk Piagam)</label>
          <input id="ev-name" type="text" value="${escapeHtml(state.studentName)}" placeholder="Masukkan nama lengkap"/>
        </div>
        <div class="field">
          <label for="ev-class">Kelas</label>
          <select id="ev-class">
            ${['V-A', 'V-B', 'V-C', 'V-D', 'Kelas 5'].map(c => `<option value="${c}" ${state.studentClass === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
      </div>

      <label style="display:flex;align-items:center;gap:0.5rem;font-weight:700;font-size:0.9rem;margin-bottom:1.2rem;cursor:pointer;">
        <input id="ev-shuffle" type="checkbox" style="width:18px;height:18px;accent-color:var(--primary);" />
        Acak urutan soal agar lebih menantang
      </label>

      <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-amber" type="button" id="btn-start-eval">🚀 Mulai Evaluasi (20 Soal)</button>
        ${hasHistory ? `<button class="btn btn-soft" type="button" id="btn-view-last-eval">📊 Lihat Hasil Terakhir</button>` : ''}
        <button class="btn btn-soft" type="button" id="btn-eval-back-modul">📘 Ulangi Modul Dulu</button>
      </div>
    </div>
  `;

  main.querySelector('#btn-start-eval').addEventListener('click', () => {
    SoundFX.launch();
    state.studentName = main.querySelector('#ev-name').value.trim();
    state.studentClass = main.querySelector('#ev-class').value;
    saveState();
    const doShuffle = main.querySelector('#ev-shuffle').checked;
    evalSession = {
      questions: doShuffle ? shuffleArray(EVALUATION_QUESTIONS) : [...EVALUATION_QUESTIONS],
      idx: 0,
      answers: {},
      flagged: [],
      elapsed: 0,
      finished: false
    };
    stopEvalTimer();
    evalTimerHandle = setInterval(() => {
      if (!evalSession || evalSession.finished) return;
      evalSession.elapsed++;
      const tEl = document.getElementById('eval-timer');
      if (tEl) tEl.textContent = `⏱️ ${formatTime(evalSession.elapsed)}`;
    }, 1000);
    renderEvaluasi(main);
  });

  const lastBtn = main.querySelector('#btn-view-last-eval');
  if (lastBtn) lastBtn.addEventListener('click', () => {
    SoundFX.click();
    evalSession = { finished: true, ...state.evalHistory };
    renderEvalResult(main);
  });
  main.querySelector('#btn-eval-back-modul').addEventListener('click', () => navigate('modul'));
}

function confirmSubmitEval(main) {
  const total = evalSession.questions.length;
  const answered = Object.keys(evalSession.answers).length;
  const unanswered = total - answered;
  const msg = unanswered > 0
    ? `Masih ada <strong>${unanswered} soal</strong> yang belum dijawab. Yakin ingin mengumpulkan sekarang?`
    : 'Semua 20 soal sudah dijawab! Siap melihat nilai dan pembahasan?';

  showModal('Kumpulkan Evaluasi?', msg, [
    { label: 'Kembali Cek', cls: 'btn-soft' },
    {
      label: 'Ya, Kumpulkan',
      cls: 'btn-teal',
      onClick: () => finalizeEval(main)
    }
  ]);
}

function finalizeEval(main) {
  stopEvalTimer();
  const qs = evalSession.questions;
  let correct = 0;
  const stemStats = { S: { c: 0, t: 0 }, T: { c: 0, t: 0 }, E: { c: 0, t: 0 }, M: { c: 0, t: 0 } };
  const review = qs.map(q => {
    const picked = evalSession.answers[q.id];
    const ok = picked === q.answer;
    if (ok) correct++;
    stemStats[q.stem].t++;
    if (ok) stemStats[q.stem].c++;
    return { q, picked, ok };
  });

  const score = Math.round((correct / qs.length) * 100);
  if (state.evalBest === null || score > state.evalBest) state.evalBest = score;
  const summary = { score, correct, total: qs.length, elapsedSec: evalSession.elapsed, stemStats, review };
  state.evalHistory = summary;
  saveState();
  evalSession = { finished: true, ...summary };
  SoundFX.complete();
  renderEvalResult(main);
}

function renderEvalResult(main) {
  const r = evalSession;
  const pass = r.score >= 70;
  const predikat = r.score >= 90 ? 'Sangat Baik (Istimewa)' : r.score >= 80 ? 'Baik' : r.score >= 70 ? 'Cukup (Tuntas)' : 'Perlu Bimbingan';
  const letters = ['A', 'B', 'C', 'D'];
  const stemNames = { S: 'Science (Sains)', T: 'Technology (Teknologi)', E: 'Engineering (Rekayasa)', M: 'Mathematics (Matematika)' };
  const todayStr = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const displayName = state.studentName || 'Peserta Didik Hebat';

  main.innerHTML = `
    <section class="result-hero no-print">
      <span class="pill ${pass ? 'pill-green' : 'pill-amber'}">${pass ? '🏆 TUNTAS (KKTP ≥ 70)' : '💪 BELUM TUNTAS — AYO COBA LAGI'}</span>
      <h2 style="margin-top:0.5rem;">Hasil Evaluasi Gaya &amp; Gerak (STEM)</h2>
      <div class="score-circle ${pass ? 'pass' : 'retry'}">
        <div><strong>${r.score}</strong><small>${r.correct}/${r.total} Benar</small></div>
      </div>
      <p style="font-weight:800;margin-bottom:0.25rem;">Predikat: ${predikat}</p>
      <p style="color:var(--text-muted);font-size:0.9rem;">Durasi pengerjaan: ${formatTime(r.elapsedSec || 0)}</p>
      <div style="display:flex;gap:0.65rem;justify-content:center;flex-wrap:wrap;margin-top:1rem;">
        <button class="btn btn-primary" type="button" id="res-print">🖨️ Cetak Piagam (PDF)</button>
        <button class="btn btn-amber" type="button" id="res-retry">↺ Ulangi Evaluasi</button>
        <button class="btn btn-soft" type="button" id="res-home">🏠 Beranda</button>
      </div>
    </section>

    <section class="card no-print" style="margin-bottom:1.25rem;">
      <h3>📊 Analisis Penguasaan per Pilar STEM</h3>
      <div class="stem-bars">
        ${['S', 'T', 'E', 'M'].map(k => {
          const st = r.stemStats[k];
          const pct = st.t ? Math.round((st.c / st.t) * 100) : 0;
          return `
            <div class="stem-bar-row">
              <div class="stem-bar-head"><span>${k} — ${stemNames[k]}</span><span>${st.c}/${st.t} (${pct}%)</span></div>
              <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <!-- Printable Certificate -->
    <section class="certificate" id="certificate-area">
      <div style="font-size:2.4rem;">🏅</div>
      <h2>PIAGAM PENGHARGAAN</h2>
      <p style="color:var(--text-muted);font-weight:700;margin-bottom:0.2rem;">Petualangan Gaya &amp; Gerak • IPAS Kelas V SD (Berbasis STEM)</p>
      <p style="margin-top:1rem;">Diberikan dengan bangga kepada:</p>
      <div class="cert-name">${escapeHtml(displayName)}</div>
      <p style="font-weight:700;color:var(--text-muted);">Kelas ${escapeHtml(state.studentClass)}</p>
      <p style="max-width:560px;margin:0.75rem auto;">Telah menyelesaikan seluruh rangkaian <strong>Evaluasi Akhir Materi Gaya dan Gerak Berbasis STEM</strong> dengan perolehan nilai <strong>${r.score}</strong> (${predikat}).</p>
      <div class="cert-sign-row">
        <div>
          <p>${todayStr}</p>
          <div class="cert-sign-line"></div>
          <strong>Orang Tua / Wali</strong>
        </div>
        <div>
          <p>Mengetahui,</p>
          <div class="cert-sign-line"></div>
          <strong>Guru Kelas V</strong>
        </div>
      </div>
    </section>

    <section class="card no-print" style="margin-top:1.25rem;">
      <h3>📝 Pembahasan Lengkap Setiap Soal</h3>
      <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:1rem;">Pelajari kembali nomor yang masih kurang tepat agar pemahamanmu makin mantap!</p>
      ${r.review.map((item, idx) => `
        <div class="review-item ${item.ok ? 'ok' : 'bad'}">
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.35rem;">
            <span class="pill ${item.ok ? 'pill-green' : 'pill-red'}">${item.ok ? '✅ Benar' : '❌ Kurang Tepat'}</span>
            <span class="pill pill-${item.q.stem}">${item.q.stem} • ${item.q.topic}</span>
          </div>
          <p style="font-weight:800;margin-bottom:0.35rem;">${idx + 1}. ${item.q.q}</p>
          <p style="font-size:0.88rem;margin-bottom:0.2rem;">Jawabanmu: <strong>${item.picked !== undefined ? `${letters[item.picked]}. ${item.q.options[item.picked]}` : '(Tidak dijawab)'}</strong></p>
          <p style="font-size:0.88rem;margin-bottom:0.25rem;color:#166534;">Kunci Jawaban: <strong>${letters[item.q.answer]}. ${item.q.options[item.q.answer]}</strong></p>
          <p style="font-size:0.86rem;color:var(--text-muted);margin:0;"><em>Pembahasan:</em> ${item.q.exp}</p>
        </div>
      `).join('')}
    </section>
  `;

  main.querySelector('#res-print').addEventListener('click', () => window.print());
  main.querySelector('#res-retry').addEventListener('click', () => {
    SoundFX.click();
    evalSession = null;
    renderEvaluasi(main);
  });
  main.querySelector('#res-home').addEventListener('click', () => navigate('home'));
}

/* ================= INIT ================= */
function initApp() {
  const soundBtn = document.getElementById('btn-sound');
  soundBtn.textContent = SoundFX.isMuted() ? '🔇' : '🔊';
  soundBtn.addEventListener('click', () => {
    const muted = SoundFX.toggle();
    soundBtn.textContent = muted ? '🔇' : '🔊';
    showToast(muted ? 'Suara efek dimatikan' : 'Suara efek diaktifkan');
  });

  document.getElementById('btn-home-brand').addEventListener('click', () => navigate('home'));
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => navigate(tab.dataset.view));
  });

  render();
}

document.addEventListener('DOMContentLoaded', initApp);
