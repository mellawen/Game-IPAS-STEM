/* =====================================================================
   Konten Pembelajaran IPAS Kelas V — Gaya dan Gerak (Pendekatan STEM)
   Kurikulum Merdeka (Fase C)
   ===================================================================== */

const BADGES_DATA = [
  { id: 'pembelajar', icon: '📘', name: 'Penjelajah Modul', desc: 'Selesaikan semua 5 bab bahan ajar' },
  { id: 'detektif_gaya', icon: '🕵️', name: 'Detektif Gaya', desc: 'Skor ≥ 80% di Game Sortir Gaya' },
  { id: 'insinyur_cilik', icon: '🛠️', name: 'Insinyur Cilik STEM', desc: 'Selesaikan 3 misi Lab Mobil Mainan' },
  { id: 'ahli_hitung', icon: '📐', name: 'Ahli Hitung Gerak', desc: 'Skor ≥ 75% di Hitung Cepat Kecepatan' },
  { id: 'lulus_evaluasi', icon: '🏆', name: 'Juara Gaya & Gerak', desc: 'Nilai Evaluasi Akhir ≥ 70' },
  { id: 'master_stem', icon: '🌟', name: 'Bintang Master STEM', desc: 'Nilai Evaluasi Akhir ≥ 90' }
];

const FORCE_TYPES = [
  {
    id: 'otot',
    name: 'Gaya Otot',
    icon: '💪',
    short: 'Gaya yang berasal dari tenaga otot manusia atau hewan.',
    detail: 'Gaya otot muncul saat kita mendorong meja, menendang bola, mengangkat tas, atau saat kuda menarik delman.',
    benefits: 'Membantu kita beraktivitas, berolahraga, dan memindahkan benda sehari-hari.',
    stem: 'Pada sepeda, gaya otot kaki mengayuh pedal lalu diteruskan oleh rantai (Teknologi) ke roda agar sepeda bergerak.'
  },
  {
    id: 'gesek',
    name: 'Gaya Gesek',
    icon: '🛑',
    short: 'Gaya yang muncul saat dua permukaan benda saling bersentuhan.',
    detail: 'Gaya gesek selalu bekerja berlawanan arah dengan arah gerak benda. Permukaan kasar menghasilkan gaya gesek lebih besar daripada permukaan licin.',
    benefits: 'Manfaat: membuat kita tidak terpeleset, rem sepeda dapat berhenti, dan ban motor mencengkeram jalan. Kerugian: membuat sol sepatu dan ban cepat aus serta menghambat laju benda.',
    stem: 'Insinyur merancang alur (ulir) ban untuk memperbesar gesekan di jalan basah, sedangkan pelumas oli digunakan untuk memperkecil gesekan pada rantai dan mesin.'
  },
  {
    id: 'gravitasi',
    name: 'Gaya Gravitasi',
    icon: '🍎',
    short: 'Gaya tarik bumi terhadap semua benda yang memiliki massa.',
    detail: 'Gaya gravitasi menarik benda ke arah pusat bumi sehingga buah jatuh ke tanah, air mengalir ke tempat lebih rendah, dan kita tidak melayang di udara.',
    benefits: 'Menjaga semua benda tetap berada di permukaan bumi dan memungkinkan atlet melompat lalu kembali mendarat dengan aman.',
    stem: 'Insinyur kedirgantaraan harus menghitung besar gaya gravitasi saat merancang pesawat terbang dan parasut agar mendarat dengan selamat.'
  },
  {
    id: 'magnet',
    name: 'Gaya Magnet',
    icon: '🧲',
    short: 'Gaya tarik atau tolak yang dihasilkan oleh benda magnet.',
    detail: 'Magnet dapat menarik benda logam tertentu seperti besi, baja, dan nikel. Kutub senama (U–U atau S–S) tolak-menolak, sedangkan kutub berlawanan (U–S) tarik-menarik.',
    benefits: 'Digunakan pada kompas penunjuk arah, pintu kulkas, bel listrik, hingga kereta maglev berkecepatan tinggi.',
    stem: 'Kereta Maglev memanfaatkan gaya tolak-menolak magnet untuk melayang di atas rel sehingga gaya gesek menjadi hampir nol!'
  },
  {
    id: 'pegas',
    name: 'Gaya Pegas',
    icon: '🌀',
    short: 'Gaya yang timbul dari benda elastis yang diregangkan atau ditekan.',
    detail: 'Saat karet, per, atau busur panah ditarik lalu dilepas, benda itu kembali ke bentuk semula sambil memberikan dorongan atau tarikan.',
    benefits: 'Digunakan pada ketapel, pulpen cetak, kasur pegas (springbed), dan suspensi (shockbreaker) motor/mobil.',
    stem: 'Insinyur memasang peredam kejut (pegas) pada kendaraan agar guncangan di jalan berlubang dapat diredam sehingga penumpang nyaman.'
  },
  {
    id: 'listrik',
    name: 'Gaya Listrik',
    icon: '⚡',
    short: 'Gaya yang timbul dari muatan listrik pada suatu benda.',
    detail: 'Contoh gaya listrik statis: penggaris plastik yang digosokkan ke rambut kering dapat menarik potongan kertas kecil.',
    benefits: 'Konsep muatan listrik menjadi dasar kerja alat elektronik modern seperti kipas angin, blender, dan mesin penyaring debu.',
    stem: 'Pada kipas angin, energi listrik diubah menjadi gerak putar baling-baling untuk mendorong udara.'
  }
];

const SIMPLE_MACHINES = [
  {
    name: 'Tuas / Pengungkit',
    icon: '⚖️',
    desc: 'Batang yang bertumpu pada satu titik untuk mengangkat atau menjepit beban dengan gaya lebih kecil.',
    examples: 'Gunting, jungkat-jungkit, gerobak dorong, pembuka tutup botol, pinset.',
    use: 'Memperbesar gaya dorong/angkat atau memudahkan pekerjaan.'
  },
  {
    name: 'Bidang Miring',
    icon: '📐',
    desc: 'Permukaan datar yang dipasang miring untuk memindahkan benda ke tempat lebih tinggi.',
    examples: 'Tangga, papan miring untuk kursi roda, perosotan, jalan berkelok di pegunungan, pisau, sekrup.',
    use: 'Mengurangi gaya yang dibutuhkan untuk menaikkan beban berat.'
  },
  {
    name: 'Katrol',
    icon: '🎡',
    desc: 'Roda beralur yang dilalui tali atau rantai untuk menarik beban.',
    examples: 'Timba air sumur, tiang bendera, alat derek (crane) bangunan.',
    use: 'Mengubah arah tarikan atau meringankan beban berat.'
  },
  {
    name: 'Roda Berporos',
    icon: '🛞',
    desc: 'Roda yang berputar pada poros (as) sehingga benda berat mudah digeser.',
    examples: 'Roda sepeda/mobil, gerobak, kursi roda, setir mobil, gagang pintu.',
    use: 'Memperkecil gaya gesek saat memindahkan benda.'
  }
];

/* SVG Illustration Helper for quiz & scenes */
function makeSceneSVG(kind) {
  const wrap = (inner, bg = '#eef6ff') =>
    `<svg viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect width="360" height="180" fill="${bg}"/>
      ${inner}
    </svg>`;

  switch (kind) {
    case 'kick_ball':
      return wrap(`
        <rect x="0" y="138" width="360" height="42" fill="#86efac"/>
        <circle cx="95" cy="70" r="18" fill="#fed7aa"/>
        <path d="M95 88 L95 120 L75 144 M95 120 L125 132" stroke="#1d4ed8" stroke-width="10" stroke-linecap="round"/>
        <path d="M95 96 L72 108 M95 96 L120 100" stroke="#1d4ed8" stroke-width="8" stroke-linecap="round"/>
        <circle cx="152" cy="128" r="16" fill="#fff" stroke="#1e293b" stroke-width="3"/>
        <polygon points="152,118 160,124 157,134 147,134 144,124" fill="#1e293b"/>
        <path d="M182 126 H270" stroke="#ea580c" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 6"/>
        <polygon points="270,114 294,126 270,138" fill="#ea580c"/>
        <text x="195" y="108" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#c2410c">Gaya Dorong →</text>
      `, '#e0f2fe');
    case 'brake_bike':
      return wrap(`
        <rect x="0" y="140" width="360" height="40" fill="#94a3b8"/>
        <line x1="0" y1="160" x2="360" y2="160" stroke="#f8fafc" stroke-width="4" stroke-dasharray="22 18"/>
        <circle cx="120" cy="116" r="28" fill="none" stroke="#1e293b" stroke-width="7"/>
        <circle cx="220" cy="116" r="28" fill="none" stroke="#1e293b" stroke-width="7"/>
        <path d="M120 116 L158 76 L205 76 L220 116 L160 116 Z" fill="none" stroke="#2563eb" stroke-width="6" stroke-linejoin="round"/>
        <path d="M158 76 L152 62 M205 76 L200 60 L216 58" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
        <path d="M225 144 L175 144" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>
        <polygon points="175,135 158,144 175,153" fill="#dc2626"/>
        <text x="72" y="42" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#b91c1c">← Gaya Gesek Rem (Berhenti)</text>
      `, '#f1f5f9');
    case 'falling_apple':
      return wrap(`
        <rect x="0" y="142" width="360" height="38" fill="#4ade80"/>
        <rect x="75" y="62" width="28" height="86" rx="6" fill="#92400e"/>
        <circle cx="90" cy="54" r="44" fill="#16a34a"/>
        <circle cx="122" cy="58" r="30" fill="#22c55e"/>
        <circle cx="185" cy="70" r="14" fill="#ef4444"/>
        <path d="M185 56 Q190 46 196 52" stroke="#166534" stroke-width="3" fill="none"/>
        <path d="M185 90 V126" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
        <polygon points="175,122 185,138 195,122" fill="#0284c7"/>
        <text x="208" y="108" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#0369a1">Gaya Gravitasi ↓</text>
      `, '#e0f2fe');
    case 'magnet_nails':
      return wrap(`
        <path d="M70 50 H130 C165 50 165 130 130 130 H70" fill="none" stroke="#dc2626" stroke-width="26" stroke-linecap="butt"/>
        <rect x="52" y="37" width="34" height="26" fill="#2563eb"/>
        <rect x="52" y="117" width="34" height="26" fill="#dc2626"/>
        <text x="64" y="55" font-family="Nunito,sans-serif" font-size="15" font-weight="800" fill="#fff">U</text>
        <text x="64" y="135" font-family="Nunito,sans-serif" font-size="15" font-weight="800" fill="#fff">S</text>
        <path d="M180 78 L250 68" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
        <path d="M184 95 L262 95" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
        <path d="M180 112 L248 122" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
        <path d="M276 95 H315" stroke="#7c3aed" stroke-width="4" stroke-dasharray="6 4"/>
        <text x="190" y="42" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">Paku tertarik ke magnet</text>
      `, '#fef9c3');
    case 'slingshot':
      return wrap(`
        <path d="M130 160 V105 L95 55 M130 105 L165 55" stroke="#92400e" stroke-width="14" stroke-linecap="round" fill="none"/>
        <path d="M98 60 L205 92 L162 60" stroke="#f59e0b" stroke-width="6" fill="none" stroke-linejoin="round"/>
        <circle cx="205" cy="92" r="13" fill="#475569"/>
        <path d="M225 92 H285" stroke="#0f766e" stroke-width="5" stroke-linecap="round"/>
        <polygon points="282,82 302,92 282,102" fill="#0f766e"/>
        <text x="200" y="64" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#0f766e">Karet meregang →</text>
      `, '#ecfdf5');
    case 'clay':
      return wrap(`
        <rect x="0" y="138" width="360" height="42" fill="#fde68a"/>
        <ellipse cx="180" cy="116" rx="68" ry="26" fill="#fb7185"/>
        <ellipse cx="180" cy="108" rx="46" ry="18" fill="#fda4af"/>
        <path d="M150 40 V88 M210 40 V88" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/>
        <polygon points="140,84 150,100 160,84" fill="#2563eb"/>
        <polygon points="200,84 210,100 220,84" fill="#2563eb"/>
        <text x="112" y="28" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#1d4ed8">Plastisin ditekan jadi pipih</text>
      `, '#fff1f2');
    case 'static_comb':
      return wrap(`
        <rect x="65" y="45" width="210" height="22" rx="6" fill="#7c3aed"/>
        <path d="M80 67 V82 M96 67 V82 M112 67 V82 M128 67 V82 M144 67 V82 M160 67 V82 M176 67 V82 M192 67 V82 M208 67 V82 M224 67 V82 M240 67 V82" stroke="#7c3aed" stroke-width="5"/>
        <rect x="115" y="122" width="18" height="14" rx="2" fill="#fff" stroke="#64748b" stroke-width="2" transform="rotate(-12 124 129)"/>
        <rect x="165" y="110" width="18" height="14" rx="2" fill="#fff" stroke="#64748b" stroke-width="2" transform="rotate(14 174 117)"/>
        <rect x="218" y="126" width="18" height="14" rx="2" fill="#fff" stroke="#64748b" stroke-width="2" transform="rotate(-8 227 133)"/>
        <path d="M124 116 V92 M174 104 V88 M227 118 V92" stroke="#d97706" stroke-width="3" stroke-dasharray="4 4"/>
        <text x="72" y="30" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#5b21b6">Sisir plastik menarik potongan kertas</text>
      `, '#f5f3ff');
    case 'pulley':
      return wrap(`
        <line x1="60" y1="30" x2="300" y2="30" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
        <line x1="180" y1="30" x2="180" y2="62" stroke="#475569" stroke-width="6"/>
        <circle cx="180" cy="68" r="22" fill="#e2e8f0" stroke="#1e293b" stroke-width="5"/>
        <circle cx="180" cy="68" r="6" fill="#ea580c"/>
        <path d="M158 68 V138 M202 68 V126" stroke="#92400e" stroke-width="4"/>
        <rect x="138" y="126" width="40" height="32" rx="6" fill="#0284c7"/>
        <text x="148" y="147" font-family="Nunito,sans-serif" font-size="12" font-weight="800" fill="#fff">Air</text>
        <path d="M222 100 V135" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>
        <polygon points="212,132 222,148 232,132" fill="#dc2626"/>
        <text x="236" y="122" font-family="Nunito,sans-serif" font-size="13" font-weight="800" fill="#b91c1c">Tarik ke bawah</text>
      `, '#e0f2fe');
    case 'ramp':
      return wrap(`
        <rect x="0" y="145" width="360" height="35" fill="#cbd5e1"/>
        <polygon points="75,145 275,145 275,65" fill="#f59e0b" opacity="0.88"/>
        <rect x="275" y="65" width="60" height="80" fill="#64748b"/>
        <rect x="145" y="90" width="36" height="30" rx="5" fill="#2563eb" transform="rotate(-21.8 163 105)"/>
        <path d="M115 124 L235 76" stroke="#0f766e" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 5"/>
        <polygon points="228,69 246,72 236,87" fill="#0f766e"/>
        <text x="55" y="45" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#0f766e">Mendorong peti lewat papan miring</text>
      `, '#fef3c7');
    case 'ice_skating':
    default:
      return wrap(`
        <rect x="0" y="132" width="360" height="48" fill="#bae6fd"/>
        <line x1="20" y1="150" x2="110" y2="150" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
        <line x1="200" y1="162" x2="310" y2="162" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
        <rect x="135" y="98" width="68" height="34" rx="10" fill="#0284c7"/>
        <circle cx="152" cy="134" r="6" fill="#e2e8f0"/>
        <circle cx="188" cy="134" r="6" fill="#e2e8f0"/>
        <path d="M212 115 H290" stroke="#059669" stroke-width="5" stroke-linecap="round"/>
        <polygon points="286,105 306,115 286,125" fill="#059669"/>
        <text x="72" y="55" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#0369a1">Meluncur jauh di atas es yang licin</text>
      `, '#e0f2fe');
  }
}

/* ================= LATIHAN GAME A: SORTIR & TEBAK GAYA ================= */
const GAME_A_QUESTIONS = [
  {
    scene: 'kick_ball',
    q: 'Raka menendang bola yang awalnya diam di lapangan hingga melaju kencang. Gaya apa yang digunakan Raka dan apa pengaruhnya?',
    options: [
      'Gaya otot — membuat benda diam menjadi bergerak',
      'Gaya magnet — mengubah bentuk bola',
      'Gaya gravitasi — menghentikan bola',
      'Gaya listrik — membelokkan arah bola'
    ],
    answer: 0,
    exp: 'Tendangan kaki menggunakan gaya otot. Bola yang semula diam lalu melaju menunjukkan gaya membuat benda diam menjadi bergerak.'
  },
  {
    scene: 'brake_bike',
    q: 'Siti menekan tuas rem sepedanya saat melewati persimpangan sehingga sepeda berhenti. Peristiwa ini memanfaatkan...',
    options: [
      'Gaya pegas',
      'Gaya gesek',
      'Gaya magnet',
      'Gaya listrik'
    ],
    answer: 1,
    exp: 'Kampas rem bergesekan dengan pelek/cakram roda menimbulkan gaya gesek yang berlawanan arah gerak sehingga sepeda melambat dan berhenti.'
  },
  {
    scene: 'falling_apple',
    q: 'Buah mangga yang sudah matang jatuh dari pohonnya lurus ke arah tanah. Hal ini disebabkan oleh...',
    options: [
      'Gaya dorong udara',
      'Gaya magnet bumi',
      'Gaya gravitasi bumi',
      'Gaya otot cabang'
    ],
    answer: 2,
    exp: 'Gaya gravitasi bumi selalu menarik benda bermassa ke arah pusat bumi (ke bawah).'
  },
  {
    scene: 'magnet_nails',
    q: 'Paku-paku besi di meja bergerak mendekat dan menempel pada magnet berbentuk huruf U. Ini adalah contoh...',
    options: [
      'Gaya listrik statis',
      'Gaya otot',
      'Gaya pegas',
      'Gaya magnet'
    ],
    answer: 3,
    exp: 'Benda dari besi, baja, atau nikel dapat ditarik oleh magnet melalui gaya magnet tanpa harus bersentuhan lebih dulu.'
  },
  {
    scene: 'slingshot',
    q: 'Saat bermain ketapel, karet ditarik ke belakang lalu dilepaskan sehingga batu melesat jauh. Gaya yang melontarkan batu adalah...',
    options: [
      'Gaya pegas',
      'Gaya gesek',
      'Gaya gravitasi',
      'Gaya listrik'
    ],
    answer: 0,
    exp: 'Karet ketapel bersifat elastis. Ketika diregangkan dan dilepas, karet kembali ke bentuk semula menggunakan gaya pegas.'
  },
  {
    scene: 'clay',
    q: 'Dina menekan adonan plastisin dengan telapak tangan hingga berubah dari bulat menjadi pipih. Pengaruh gaya yang tampak adalah...',
    options: [
      'Mengubah arah gerak benda',
      'Mengubah bentuk benda',
      'Membuat benda bergerak lebih cepat',
      'Menghentikan benda bergerak'
    ],
    answer: 1,
    exp: 'Tekanan tangan pada plastisin merupakan gaya yang mengubah bentuk benda.'
  },
  {
    scene: 'static_comb',
    q: 'Setelah digosokkan ke rambut kering, sisir plastik dapat menarik potongan kertas kecil. Gaya yang bekerja adalah...',
    options: [
      'Gaya magnet',
      'Gaya gravitasi',
      'Gaya listrik statis',
      'Gaya otot'
    ],
    answer: 2,
    exp: 'Gosokan pada rambut kering menimbulkan muatan listrik statis pada sisir plastik sehingga mampu menarik kertas kecil.'
  },
  {
    scene: 'ice_skating',
    q: 'Sebuah balok meluncur lebih jauh di atas permukaan es dibanding di atas karpet kasar. Mengapa?',
    options: [
      'Gaya gravitasi di atas es hilang',
      'Gaya gesek di atas es lebih besar',
      'Gaya gesek di atas es sangat kecil',
      'Es memiliki gaya magnet'
    ],
    answer: 2,
    exp: 'Permukaan es sangat licin sehingga gaya geseknya kecil. Akibatnya benda dapat meluncur lebih jauh!'
  },
  {
    scene: 'pulley',
    q: 'Alat yang digunakan untuk menimba air sumur agar arah tarikan menjadi ke bawah dan lebih mudah adalah...',
    options: [
      'Katrol',
      'Pegas',
      'Magnet',
      'Neraca'
    ],
    answer: 0,
    exp: 'Katrol adalah pesawat sederhana berupa roda beralur dengan tali yang memudahkan mengangkat beban seperti ember air.'
  },
  {
    scene: 'ramp',
    q: 'Untuk menaikkan peti berat ke atas truk, pekerja memasang papan panjang yang dimiringkan. Papan ini adalah penerapan...',
    options: [
      'Roda berporos',
      'Gaya magnet',
      'Tuas pengungkit',
      'Bidang miring'
    ],
    answer: 3,
    exp: 'Bidang miring memperkecil gaya yang diperlukan untuk mengangkat benda berat ke tempat lebih tinggi.'
  }
];

/* ================= LATIHAN GAME B: MISI REKAYASA MOBIL (STEM) ================= */
const ENGINEERING_MISSIONS = [
  {
    id: 1,
    title: 'Misi 1: Capai Garis Tengah',
    goalText: 'Rancang mobil agar berhenti tepat di zona target 12 m – 16 m.',
    minDist: 12,
    maxDist: 16,
    trackMax: 24,
    hint: 'Gunakan dorongan sedang atau roda halus agar jaraknya tidak terlalu pendek atau terlalu jauh!'
  },
  {
    id: 2,
    title: 'Misi 2: Pengiriman Paket Berat',
    goalText: 'Pilih muatan BERAT dan tetap capai zona target 14 m – 18 m!',
    requireLoad: 'berat',
    minDist: 14,
    maxDist: 18,
    trackMax: 24,
    hint: 'Muatan berat meningkatkan gaya gesek. Coba dorongan besar dan roda halus!'
  },
  {
    id: 3,
    title: 'Misi 3: Uji Coba Presisi Tinggi',
    goalText: 'Dengan dorongan kecil (10 N), atur roda & beban agar mencapai zona 8 m – 12 m.',
    requirePush: 10,
    minDist: 8,
    maxDist: 12,
    trackMax: 24,
    hint: 'Kalau dorongan terbatas kecil, perkecil gaya gesek dengan roda halus dan beban ringan!'
  }
];

/* ================= LATIHAN GAME C: HITUNG CEPAT KECEPATAN & RESULTAN ================= */
const GAME_C_QUESTIONS = [
  {
    stem: 'M',
    q: 'Budi bersepeda menempuh jarak 60 meter dalam waktu 12 detik. Berapa kecepatan sepeda Budi?',
    hint: 'Gunakan rumus: v = s ÷ t',
    options: ['4 m/s', '5 m/s', '6 m/s', '8 m/s'],
    answer: 1,
    exp: 'v = s ÷ t = 60 m ÷ 12 s = 5 m/s.'
  },
  {
    stem: 'M',
    q: 'Sebuah mobil mainan bergerak dengan kecepatan 4 m/s selama 6 detik. Berapa jarak yang ditempuh mobil tersebut?',
    hint: 'Gunakan rumus: s = v × t',
    options: ['10 meter', '18 meter', '24 meter', '30 meter'],
    answer: 2,
    exp: 's = v × t = 4 m/s × 6 s = 24 meter.'
  },
  {
    stem: 'M',
    q: 'Lani berlari sejauh 100 meter dengan kecepatan tetap 5 m/s. Berapa waktu yang diperlukan Lani?',
    hint: 'Gunakan rumus: t = s ÷ v',
    options: ['15 detik', '20 detik', '25 detik', '50 detik'],
    answer: 1,
    exp: 't = s ÷ v = 100 m ÷ 5 m/s = 20 detik.'
  },
  {
    stem: 'M',
    q: 'Dua anak mendorong meja ke arah kanan dengan gaya masing-masing 15 N dan 20 N. Berapa resultan gaya pada meja?',
    hint: 'Gaya searah dijumlahkan: F = F₁ + F₂',
    options: ['5 N ke kanan', '20 N ke kiri', '35 N ke kanan', '35 N ke kiri'],
    answer: 2,
    exp: 'Karena searah (ke kanan), F = 15 N + 20 N = 35 N ke kanan.'
  },
  {
    stem: 'M',
    q: 'Dalam tarik tambang, Tim A menarik ke kiri dengan gaya 60 N, sedangkan Tim B menarik ke kanan dengan gaya 45 N. Berapa resultan gaya dan ke mana arahnya?',
    hint: 'Gaya berlawanan arah dikurangkan: F besar − F kecil',
    options: ['15 N ke kiri', '15 N ke kanan', '105 N ke kiri', '105 N ke kanan'],
    answer: 0,
    exp: 'F = 60 N − 45 N = 15 N. Arahnya mengikuti gaya yang lebih besar, yaitu ke kiri (Tim A menang).'
  },
  {
    stem: 'M',
    q: 'Jarak rumah Edo ke sekolah adalah 900 meter. Jika Edo berjalan kaki selama 15 menit, berapa kecepatan berjalan Edo dalam meter/menit?',
    hint: 'v = s ÷ t (dalam satuan meter/menit)',
    options: ['45 m/menit', '50 m/menit', '60 m/menit', '90 m/menit'],
    answer: 2,
    exp: 'v = 900 m ÷ 15 menit = 60 meter/menit.'
  },
  {
    stem: 'M',
    q: 'Gaya dorong sebuah mobil mainan adalah 18 N ke depan, sementara gaya gesek lintasan adalah 6 N ke belakang. Berapa gaya bersih (resultan) yang memajukan mobil?',
    hint: 'F bersih = F dorong − F gesek',
    options: ['12 N ke depan', '12 N ke belakang', '24 N ke depan', '6 N ke belakang'],
    answer: 0,
    exp: 'F bersih = 18 N − 6 N = 12 N ke depan.'
  },
  {
    stem: 'M',
    q: 'Kereta mainan bergerak sejauh 40 meter dalam 8 detik. Jika kecepatannya sama, berapa jarak yang ditempuh dalam 10 detik?',
    hint: 'Cari kecepatan dulu (v = 40 ÷ 8), lalu kalikan 10 detik.',
    options: ['45 meter', '48 meter', '50 meter', '60 meter'],
    answer: 2,
    exp: 'Kecepatan v = 40 ÷ 8 = 5 m/s. Dalam 10 detik: s = 5 × 10 = 50 meter.'
  }
];

/* ================= EVALUASI AKHIR: 20 SOAL PILIHAN GANDA ================= */
/* Distribusi kunci: 5 A (0), 5 B (1), 5 C (2), 5 D (3)
   Distribusi STEM: 6 S, 4 T, 5 E, 5 M */
const EVALUATION_QUESTIONS = [
  {
    id: 1, stem: 'S', level: 'C1', topic: 'Konsep Gaya',
    q: 'Dalam ilmu sains, pengertian gaya yang paling tepat adalah...',
    options: [
      'Tarikan atau dorongan yang dapat memengaruhi keadaan benda',
      'Energi panas yang muncul akibat benda dibakar',
      'Berat suatu benda ketika diukur dengan penggaris',
      'Perubahan wujud benda dari cair menjadi gas'
    ],
    answer: 0, // A
    exp: 'Gaya adalah tarikan atau dorongan yang bekerja pada suatu benda dan dapat memengaruhi gerak atau bentuk benda tersebut.'
  },
  {
    id: 2, stem: 'S', level: 'C1', topic: 'Satuan & Alat Ukur Gaya',
    q: 'Alat yang digunakan untuk mengukur besar gaya dan satuan gaya dalam sistem internasional adalah...',
    options: [
      'Termometer dan Celsius',
      'Dinamometer dan Newton',
      'Penggaris dan sentimeter',
      'Stopwatch dan detik'
    ],
    answer: 1, // B
    exp: 'Besar gaya diukur menggunakan dinamometer (neraca pegas) dan dinyatakan dalam satuan Newton (N).'
  },
  {
    id: 3, stem: 'S', level: 'C2', topic: 'Pengaruh Gaya',
    q: 'Penjaga gawang menepis bola yang melaju kencang ke arah gawang sehingga bola memantul ke samping. Peristiwa ini menunjukkan gaya dapat...',
    options: [
      'Membuat benda bergerak menjadi panas',
      'Mengubah wujud benda menjadi cair',
      'Mengubah arah gerak benda',
      'Menghilangkan massa benda'
    ],
    answer: 2, // C
    exp: 'Ketika bola ditepis, lintasan bola berbelok ke samping. Ini bukti gaya dapat mengubah arah gerak benda.'
  },
  {
    id: 4, stem: 'S', level: 'C2', topic: 'Gaya Gravitasi',
    q: 'Air sungai selalu mengalir dari daerah pegunungan menuju ke laut. Peristiwa tersebut dipengaruhi oleh...',
    options: [
      'Gaya magnet bumi',
      'Gaya pegas air',
      'Gaya listrik statis',
      'Gaya gravitasi bumi'
    ],
    answer: 3, // D
    exp: 'Gaya gravitasi menarik air ke arah pusat bumi sehingga air selalu mengalir dari tempat tinggi ke tempat yang lebih rendah.'
  },
  {
    id: 5, stem: 'S', level: 'C2', topic: 'Gaya Gesek',
    q: 'Pernyataan berikut yang benar tentang sifat gaya gesek adalah...',
    options: [
      'Selalu bekerja berlawanan arah dengan arah gerak benda',
      'Selalu membuat benda bergerak makin cepat',
      'Hanya muncul di permukaan benda yang sangat licin',
      'Tidak dipengaruhi oleh kekasaran permukaan benda'
    ],
    answer: 0, // A
    exp: 'Gaya gesek selalu menahan/berlawanan arah dengan gerak benda. Makin kasar permukaan, makin besar gaya geseknya.'
  },
  {
    id: 6, stem: 'E', level: 'C3', topic: 'Rekayasa Gaya Gesek',
    q: 'Mengapa ban sepeda motor dan sepatu olahraga dibuat memiliki alur (motif gerigi) pada bagian bawahnya?',
    options: [
      'Agar terlihat lebih berat dan sulit dipakai',
      'Untuk memperbesar gaya gesek supaya tidak tergelincir',
      'Untuk menghilangkan gaya gravitasi di jalan raya',
      'Agar gaya gesek menjadi nol saat hujan turun'
    ],
    answer: 1, // B
    exp: 'Alur ban dan sol sepatu memperkasar permukaan sentuh untuk memperbesar gaya gesek sehingga mencengkeram jalan dan mencegah terpeleset.'
  },
  {
    id: 7, stem: 'T', level: 'C2', topic: 'Teknologi Memperkecil Gesek',
    q: 'Pemberian oli (pelumas) pada rantai sepeda bertujuan untuk...',
    options: [
      'Menambah beban sepeda agar stabil',
      'Memperkuat gaya magnet pada roda',
      'Memperkecil gaya gesek agar kayuhan lebih ringan',
      'Mengubah energi gerak menjadi bunyi'
    ],
    answer: 2, // C
    exp: 'Oli melicinkan permukaan rantai dan gir sehingga gaya gesek berkurang, rantai tidak cepat aus, dan sepeda lebih ringan dikayuh.'
  },
  {
    id: 8, stem: 'S', level: 'C2', topic: 'Gaya Magnet',
    q: 'Jika kutub Utara (U) dua buah magnet batang saling didekatkan, maka yang terjadi adalah...',
    options: [
      'Kedua magnet langsung meleleh',
      'Kedua magnet saling menarik kuat',
      'Magnet kehilangan sifat kemagnetannya',
      'Kedua magnet saling tolak-menolak'
    ],
    answer: 3, // D
    exp: 'Kutub magnet yang senama (U–U atau S–S) akan tolak-menolak, sedangkan kutub berlawanan (U–S) tarik-menarik.'
  },
  {
    id: 9, stem: 'T', level: 'C2', topic: 'Teknologi Gaya Pegas',
    q: 'Peralatan sehari-hari berikut yang memanfaatkan kerja gaya pegas adalah...',
    options: [
      'Suspensi (shockbreaker) motor dan pulpen tekan',
      'Kompas penunjuk arah dan kulkas',
      'Sendok kayu dan ember plastik',
      'Cermin datar dan penggaris besi'
    ],
    answer: 0, // A
    exp: 'Shockbreaker motor dan pulpen tekan menggunakan per (benda elastis) yang memanfaatkan gaya pegas.'
  },
  {
    id: 10, stem: 'T', level: 'C2', topic: 'Teknologi Pesawat Sederhana',
    q: 'Alat berikut yang termasuk contoh pesawat sederhana jenis katrol adalah...',
    options: [
      'Gunting pemotong kertas',
      'Roda bertali pada tiang bendera',
      'Papan perosotan di taman bermain',
      'Obeng dan sekrup pada meja'
    ],
    answer: 1, // B
    exp: 'Tiang bendera dan timba sumur menggunakan katrol (roda beralur dengan tali) untuk memudahkan menaikkan benda.'
  },
  {
    id: 11, stem: 'E', level: 'C3', topic: 'Aplikasi Bidang Miring',
    q: 'Seorang perancang bangunan membuat jalur landai miring di pintu masuk sekolah bagi pengguna kursi roda. Prinsip STEM yang diterapkan adalah...',
    options: [
      'Gaya magnet untuk menarik kursi roda',
      'Tuas untuk melipat kursi roda',
      'Bidang miring untuk memperkecil gaya dorong saat naik',
      'Gaya listrik untuk menghentikan roda'
    ],
    answer: 2, // C
    exp: 'Jalur landai adalah bidang miring. Semakin landai bidangnya, semakin kecil gaya dorong yang dibutuhkan untuk naik.'
  },
  {
    id: 12, stem: 'E', level: 'C2', topic: 'Rekayasa Tuas & Roda',
    q: 'Gerobak dorong satu roda sangat membantu pekerja mengangkut pasir karena menggabungkan dua prinsip sederhana, yaitu...',
    options: [
      'Katrol dan magnet',
      'Pegas dan listrik statis',
      'Bidang miring dan termometer',
      'Tuas (pengungkit) dan roda berporos'
    ],
    answer: 3, // D
    exp: 'Pegangan panjang gerobak bekerja sebagai tuas, sedangkan roda di depan bekerja sebagai roda berporos untuk memperkecil gesekan.'
  },
  {
    id: 13, stem: 'M', level: 'C3', topic: 'Menghitung Kecepatan',
    q: 'Sebuah sepeda menempuh jarak 80 meter dalam waktu 16 detik. Berapa kecepatan sepeda tersebut?',
    options: [
      '5 m/s',
      '6 m/s',
      '8 m/s',
      '10 m/s'
    ],
    answer: 0, // A
    exp: 'Kecepatan (v) = Jarak (s) ÷ Waktu (t) = 80 m ÷ 16 s = 5 m/s.'
  },
  {
    id: 14, stem: 'M', level: 'C3', topic: 'Menghitung Jarak',
    q: 'Mobil mainan bertenaga karet melaju dengan kecepatan 3 m/s selama 9 detik. Jarak total yang ditempuh mobil mainan adalah...',
    options: [
      '12 meter',
      '27 meter',
      '30 meter',
      '36 meter'
    ],
    answer: 1, // B
    exp: 'Jarak (s) = Kecepatan (v) × Waktu (t) = 3 m/s × 9 s = 27 meter.'
  },
  {
    id: 15, stem: 'M', level: 'C3', topic: 'Menghitung Waktu',
    q: 'Seekor kura-kura mainan bergerak lurus sejauh 48 cm dengan kecepatan 4 cm/detik. Berapa detik waktu yang dibutuhkan?',
    options: [
      '8 detik',
      '10 detik',
      '12 detik',
      '16 detik'
    ],
    answer: 2, // C
    exp: 'Waktu (t) = Jarak (s) ÷ Kecepatan (v) = 48 cm ÷ 4 cm/detik = 12 detik.'
  },
  {
    id: 16, stem: 'M', level: 'C3', topic: 'Resultan Gaya Searah',
    q: 'Andi mendorong lemari ke kanan dengan gaya 25 N dan Bima membantu mendorong ke kanan dengan gaya 30 N. Resultan gaya pada lemari adalah...',
    options: [
      '5 N ke kanan',
      '5 N ke kiri',
      '55 N ke kiri',
      '55 N ke kanan'
    ],
    answer: 3, // D
    exp: 'Dua gaya yang searah dijumlahkan: F = 25 N + 30 N = 55 N ke kanan.'
  },
  {
    id: 17, stem: 'M', level: 'C3', topic: 'Resultan Gaya Berlawanan',
    q: 'Sebuah mobil mainan didorong ke depan dengan gaya 22 N, sementara lantai memberi gaya gesek 7 N ke belakang. Gaya bersih yang menggerakkan mobil adalah...',
    options: [
      '15 N ke depan',
      '15 N ke belakang',
      '29 N ke depan',
      '29 N ke belakang'
    ],
    answer: 0, // A
    exp: 'Gaya berlawanan arah dikurangkan: F bersih = 22 N − 7 N = 15 N ke depan.'
  },
  {
    id: 18, stem: 'E', level: 'C2', topic: 'Engineering Design Process (EDP)',
    q: 'Dalam pendekatan STEM, setelah siswa menguji coba prototipe mobil mainan dan ternyata lajunya masih terlalu lambat, langkah berikutnya yang tepat adalah...',
    options: [
      'Membuang seluruh bahan tanpa mencatat hasil uji',
      'Menganalisis penyebabnya lalu memperbaiki rancangan mobil',
      'Menyalin hasil pengujian dari kelompok lain',
      'Berhenti belajar tanpa mencoba kembali'
    ],
    answer: 1, // B
    exp: 'Tahap penting dalam Engineering Design Process (EDP) adalah menguji, mengevaluasi kelemahan, lalu memperbaiki rancangan (improve).'
  },
  {
    id: 19, stem: 'T', level: 'C3', topic: 'Teknologi Transportasi Modern',
    q: 'Kereta cepat Maglev dapat melaju sangat kencang dan halus karena memanfaatkan gaya tolak magnet agar kereta sedikit melayang di atas rel. Tujuan rekayasa ini adalah...',
    options: [
      'Memperbesar gaya gesek antara roda dan rel',
      'Menghilangkan kebutuhan listrik pada kereta',
      'Memperkecil gaya gesek sehingga laju sangat cepat dan efisien',
      'Menambah berat kereta saat berbelok'
    ],
    answer: 2, // C
    exp: 'Dengan melayang di atas rel menggunakan gaya magnet, gesekan antara kereta dan rel menjadi sangat kecil sehingga kereta melaju sangat cepat.'
  },
  {
    id: 20, stem: 'E', level: 'C4', topic: 'HOTS Analisis STEM',
    q: 'Kelompok Kelas V ingin merancang mobil bertenaga angin agar melaju paling jauh di lantai kelas. Kombinasi desain terbaik berdasarkan konsep Gaya dan Gerak adalah...',
    options: [
      'Bodi sangat berat, roda kasar, dan tanpa layar',
      'Bodi berat, roda persegi, dan layar sangat kecil',
      'Bodi ringan, roda dilem mati, dan layar dilipat',
      'Bodi ringan, roda halus berporos lancar, dan layar cukup lebar'
    ],
    answer: 3, // D
    exp: 'Bodi ringan mengurangi hambatan/inersia, roda halus berporos memperkecil gaya gesek, dan layar lebar menangkap lebih banyak gaya dorong angin!'
  }
];
