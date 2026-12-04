import { useCallback, useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"

type IconName =
  | "home"
  | "book"
  | "cube"
  | "ar"
  | "trophy"
  | "chart"
  | "bell"
  | "play"
  | "lock"
  | "check"
  | "arrow"
  | "clock"
  | "star"
  | "close"
  | "scan"
  | "back"
  | "bulb"
  | "target"

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    home: (
      <>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V21h14V9.5M9 21v-7h6v7" />
      </>
    ),
    book: (
      <>
        <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H12v18H7.5A3.5 3.5 0 0 0 4 23V5.5Z" />
        <path d="M20 5.5A3.5 3.5 0 0 0 16.5 2H12v18h4.5A3.5 3.5 0 0 1 20 23V5.5Z" />
      </>
    ),
    cube: (
      <>
        <path d="m12 2 9 5-9 5-9-5 9-5Z" />
        <path d="m3 7 9 5v10L3 17V7Zm18 0-9 5v10l9-5V7Z" />
      </>
    ),
    ar: (
      <>
        <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
        <path d="m12 7 4 2.2v4.6L12 16l-4-2.2V9.2L12 7Z" />
        <path d="m8 9.2 4 2.3 4-2.3M12 11.5V16" />
      </>
    ),
    trophy: (
      <>
        <path d="M8 3h8v5a4 4 0 0 1-8 0V3Z" />
        <path d="M8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 12v5m-4 4h8m-6-4h4" />
      </>
    ),
    chart: (
      <>
        <path d="M4 20V10m6 10V4m6 16v-7m5 7H2" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />
      </>
    ),
    play: <path d="m9 7 8 5-8 5V7Z" />,
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    arrow: (
      <>
        <path d="M5 12h14m-5-5 5 5-5 5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    star: (
      <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    scan: (
      <>
        <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    back: (
      <>
        <path d="M19 12H5m5 5-5-5 5-5" />
      </>
    ),
    bulb: (
      <>
        <path d="M9 18h6m-5 3h4M8.4 14.5A6 6 0 1 1 15.6 14.5c-.9.7-1.6 1.4-1.6 2.5h-4c0-1.1-.7-1.8-1.6-2.5Z" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
  }
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

function Button({
  children,
  className = "",
  onClick,
  ariaLabel,
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
  ariaLabel?: string
}) {
  return (
    <button aria-label={ariaLabel} className={className} onClick={onClick}>
      {children}
    </button>
  )
}

function NumberInput({
  value,
  step = ".1",
  onValueChange,
  ariaLabel,
}: {
  value: number
  step?: string
  onValueChange: (value: string) => void
  ariaLabel?: string
}) {
  const [draft, setDraft] = useState(String(value))

  useEffect(() => {
    setDraft(String(value))
  }, [value])

  return (
    <input
      type="number"
      inputMode="decimal"
      enterKeyHint="done"
      autoComplete="off"
      step={step}
      value={draft}
      aria-label={ariaLabel}
      onChange={(event) => {
        setDraft(event.target.value)
        if (
          event.target.value !== "" &&
          event.target.value !== "-" &&
          Number.isFinite(Number(event.target.value))
        ) {
          onValueChange(event.target.value)
        }
      }}
      onBlur={() => setDraft(String(value))}
    />
  )
}

const levels = [
  {
    id: 1,
    title: "Mengenal Fungsi Kuadrat",
    subtitle: "Konsep dasar & bentuk umum",
    score: 95,
    status: "done",
    xp: 100,
  },
  {
    id: 2,
    title: "Grafik & Parabola",
    subtitle: "Visualisasi bentuk grafik",
    score: 78,
    status: "active",
    xp: 150,
  },
  {
    id: 3,
    title: "Titik Puncak",
    subtitle: "Menentukan vertex parabola",
    score: 0,
    status: "locked",
    xp: 200,
  },
  {
    id: 4,
    title: "Akar Persamaan",
    subtitle: "Diskriminan & solusi",
    score: 0,
    status: "locked",
    xp: 250,
  },
  {
    id: 5,
    title: "Misi Akhir",
    subtitle: "Tantangan dunia nyata",
    score: 0,
    status: "locked",
    xp: 400,
  },
]

const leaders = [
  { rank: 1, name: "Nadia P.", score: 2860, initials: "NP", color: "purple" },
  { rank: 2, name: "Raka A.", score: 2740, initials: "RA", color: "orange" },
  { rank: 3, name: "Salsa M.", score: 2680, initials: "SM", color: "blue" },
  { rank: 4, name: "Kamu", score: 2420, initials: "AD", color: "lime" },
  { rank: 5, name: "Bima K.", score: 2310, initials: "BK", color: "pink" },
]

const lessonSections = [
  { id: "pengantar", label: "Pengantar" },
  { id: "konsep", label: "Bentuk Grafik" },
  { id: "rumus", label: "Rumus Penting" },
  { id: "contoh", label: "Contoh Soal" },
  { id: "cek", label: "Cek Pemahaman" },
]

type AppView =
  | "Beranda"
  | "Materi Belajar"
  | "Visualisasi 3D"
  | "Papan Peringkat"

const STORAGE_KEY = "parabola-lab:v1"
const XP_PER_LESSON = 30
const XP_PER_AR_ACTIVITY = 20
const XP_PER_QUIZ = 10
const TOTAL_XP_TARGET = 1900
const DEFAULT_XP = 680
const DEFAULT_STREAK = 7

type Progress = {
  xp: number
  streak: number
  lastVisit: string
}

function todayKey() {
  const now = new Date()
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-")
}

function daysBetween(from: string, to: string) {
  const toUtc = (value: string) => {
    const [year, month, day] = value.split("-").map(Number)
    return Date.UTC(year, month - 1, day)
  }
  return Math.round((toUtc(to) - toUtc(from)) / 86_400_000)
}

// Baca progres dari localStorage. Data yang rusak atau tidak lengkap
// selalu jatuh kembali ke nilai awal, bukan membuat aplikasi blank.
function readProgress(): Progress {
  const today = todayKey()
  const fallback: Progress = {
    xp: DEFAULT_XP,
    streak: DEFAULT_STREAK,
    lastVisit: today,
  }

  let parsed: Partial<Progress> | null = null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    parsed = JSON.parse(raw) as Partial<Progress>
  } catch {
    return fallback
  }
  if (!parsed || typeof parsed !== "object") return fallback

  const xp =
    typeof parsed.xp === "number" && Number.isFinite(parsed.xp) && parsed.xp >= 0
      ? Math.floor(parsed.xp)
      : fallback.xp
  const storedStreak =
    typeof parsed.streak === "number" &&
    Number.isFinite(parsed.streak) &&
    parsed.streak >= 0
      ? Math.floor(parsed.streak)
      : fallback.streak
  const lastVisit =
    typeof parsed.lastVisit === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(parsed.lastVisit)
      ? parsed.lastVisit
      : fallback.lastVisit

  // Streak bertambah kalau kunjungan terakhir kemarin,
  // dan kembali ke 1 kalau sudah lewat lebih dari sehari.
  const gap = daysBetween(lastVisit, today)
  const streak = gap === 1 ? storedStreak + 1 : gap > 1 ? 1 : storedStreak

  return { xp, streak, lastVisit: today }
}

function parseRoute(hash: string): { view: AppView; level?: number } {
  const [segment, levelPart] = hash.replace(/^#\/?/, "").split("/")
  if (segment === "materi") {
    const level = Number(levelPart)
    return {
      view: "Materi Belajar",
      level: Number.isInteger(level) && level >= 1 && level <= 5 ? level : 2,
    }
  }
  if (segment === "lab") return { view: "Visualisasi 3D" }
  if (segment === "peringkat") return { view: "Papan Peringkat" }
  return { view: "Beranda" }
}

function routeHash(view: AppView, level: number) {
  if (view === "Materi Belajar") return `#/materi/${level}`
  if (view === "Visualisasi 3D") return "#/lab"
  if (view === "Papan Peringkat") return "#/peringkat"
  return "#/beranda"
}

function LessonDetail({
  level,
  onBack,
  onComplete,
  onOpenAR,
  onQuizCorrect,
}: {
  level: number
  onBack: () => void
  onComplete: (message: string) => void
  onOpenAR: () => void
  onQuizCorrect: () => void
}) {
  const [activeSection, setActiveSection] = useState("pengantar")
  const [answer, setAnswer] = useState("")
  const quizRewarded = useRef(false)
  const goToSection = (id: string) => {
    setActiveSection(id)
    document
      .querySelector(`.lesson-section-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section className="lesson-page">
      <div className="lesson-breadcrumb">
        <Button className="back-button" onClick={onBack}>
          <Icon name="back" size={17} /> Kembali ke perjalanan belajar
        </Button>
        <span>
          Level {level} <b>/</b> Materi 2 dari 3
        </span>
      </div>

      <div className="lesson-hero">
        <div className="lesson-hero-copy">
          <span className="course-tag">
            <Icon name="book" size={15} /> LEVEL {level} · MATERI INTI
          </span>
          <div className="lesson-title">
            {level === 1
              ? "Memahami Bentuk Umum Fungsi Kuadrat"
              : "Membaca Bentuk dan Arah Parabola"}
          </div>
          <p>
            {level === 1
              ? "Kenali komponen fungsi kuadrat dan pahami peran setiap koefisien sebelum mulai menggambar grafiknya."
              : "Pelajari bagaimana nilai koefisien mengubah arah, lebar, dan posisi sebuah grafik parabola."}
          </p>
          <div className="lesson-meta">
            <span>
              <Icon name="clock" size={15} /> 12 menit
            </span>
            <span>
              <Icon name="book" size={15} /> 5 bagian
            </span>
            <span>
              <Icon name="star" size={15} /> +30 XP
            </span>
          </div>
        </div>
        <div
          className="lesson-hero-graph"
          aria-label="Grafik parabola pada bidang koordinat"
        >
          <div className="lesson-grid" />
          <svg viewBox="0 0 320 190" fill="none">
            <path className="lesson-axis" d="M22 142h276M160 14v164" />
            <path
              className="lesson-curve-glow"
              d="M53 30c32 16 47 115 107 116 60-1 75-100 107-116"
            />
            <path
              className="lesson-curve"
              d="M53 30c32 16 47 115 107 116 60-1 75-100 107-116"
            />
            <circle className="lesson-point" cx="160" cy="146" r="5" />
          </svg>
          <span className="graph-note">a &gt; 0</span>
        </div>
      </div>

      <div className="lesson-progress">
        <div>
          <span>Progres materi</span>
          <strong>40%</strong>
        </div>
        <div className="lesson-progress-track">
          <span />
        </div>
        <small>2 dari 5 bagian telah dipelajari</small>
      </div>

      <div className="lesson-layout">
        <aside className="lesson-toc">
          <span className="mini-label">DAFTAR ISI</span>
          <div>
            {lessonSections.map((section, index) => (
              <Button
                key={section.id}
                className={activeSection === section.id ? "active" : ""}
                onClick={() => goToSection(section.id)}
              >
                <i>{index + 1}</i>
                <span>{section.label}</span>
                {index === 0 && <Icon name="check" size={15} />}
              </Button>
            ))}
          </div>
          <div className="toc-tip">
            <Icon name="bulb" size={18} />
            <span>
              <strong>Tips belajar</strong>
              <small>Catat perubahan grafik saat nilai a berubah.</small>
            </span>
          </div>
        </aside>

        <article className="lesson-article">
          <section className="lesson-block lesson-section-pengantar">
            <span className="lesson-number">01</span>
            <div>
              <span className="mini-label">PENGANTAR</span>
              <div className="article-title">Apa itu parabola?</div>
              <p>
                Parabola adalah kurva berbentuk U yang menjadi grafik dari
                fungsi kuadrat. Setiap fungsi kuadrat dapat ditulis dalam bentuk
                umum berikut.
              </p>
              <div className="formula-card">
                <span>f(x) =</span>
                <strong>ax² + bx + c</strong>
                <small>dengan a ≠ 0</small>
              </div>
              <p>
                Nilai <b>a</b>, <b>b</b>, dan <b>c</b> disebut koefisien.
                Ketiganya bekerja bersama untuk menentukan bentuk dan posisi
                parabola.
              </p>
              <div className="insight-card">
                <Icon name="bulb" size={22} />
                <span>
                  <strong>Ingat ini</strong>
                  <small>
                    Jika tidak ada suku x², fungsi tersebut bukan fungsi
                    kuadrat.
                  </small>
                </span>
              </div>
            </div>
          </section>

          <section className="lesson-block lesson-section-konsep">
            <span className="lesson-number">02</span>
            <div>
              <span className="mini-label">BENTUK GRAFIK</span>
              <div className="article-title">Koefisien a menentukan arah</div>
              <p>
                Tanda pada koefisien <b>a</b> menentukan apakah parabola terbuka
                ke atas atau ke bawah.
              </p>
              <div className="concept-grid">
                <div className="concept-card">
                  <div className="mini-graph up">
                    <span />
                    <svg viewBox="0 0 120 70">
                      <path d="M15 10c15 8 20 49 45 50 25-1 30-42 45-50" />
                    </svg>
                  </div>
                  <strong>a &gt; 0</strong>
                  <small>Terbuka ke atas</small>
                  <p>Memiliki titik minimum.</p>
                </div>
                <div className="concept-card">
                  <div className="mini-graph down">
                    <span />
                    <svg viewBox="0 0 120 70">
                      <path d="M15 60c15-8 20-49 45-50 25 1 30 42 45 50" />
                    </svg>
                  </div>
                  <strong>a &lt; 0</strong>
                  <small>Terbuka ke bawah</small>
                  <p>Memiliki titik maksimum.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="lesson-block lesson-section-rumus">
            <span className="lesson-number">03</span>
            <div>
              <span className="mini-label">RUMUS PENTING</span>
              <div className="article-title">Lebar dan sumbu simetri</div>
              <p>
                Semakin besar nilai mutlak <b>a</b>, semakin ramping
                parabolanya. Sumbu simetri dapat ditemukan dengan rumus:
              </p>
              <div className="formula-card centered">
                <strong>x = −b / 2a</strong>
                <small>
                  Garis vertikal yang membagi parabola menjadi dua bagian sama.
                </small>
              </div>
            </div>
          </section>

          <section className="lesson-ar-card">
            <div className="lesson-ar-preview">
              <div className="ar-preview-grid" />
              <svg viewBox="0 0 280 165" fill="none" aria-hidden="true">
                <ellipse
                  cx="140"
                  cy="137"
                  rx="94"
                  ry="18"
                  className="ar-floor"
                />
                <path
                  className="ar-curve-glow"
                  d="M55 37c32 15 37 95 85 98 48-3 53-83 85-98"
                />
                <path
                  className="ar-curve-line"
                  d="M55 37c32 15 37 95 85 98 48-3 53-83 85-98"
                />
                <path className="ar-guide" d="M140 24v118M41 136h198" />
                <circle cx="140" cy="135" r="5" className="ar-vertex" />
              </svg>
              <span className="ar-live-badge">
                <i /> PREVIEW AR
              </span>
              <span className="ar-surface-label">Permukaan terdeteksi</span>
            </div>
            <div className="lesson-ar-content">
              <span className="mini-label">
                AKTIVITAS AR TERPANDU · 5 MENIT
              </span>
              <div className="article-title">Buktikan pengaruh koefisien a</div>
              <p>
                Ikuti instruksi langkah demi langkah untuk membandingkan dua
                parabola dan menemukan sendiri hubungan antara nilai a dan arah
                buka grafik.
              </p>
              <div className="ar-guided-steps">
                <span>
                  <i>1</i>
                  <b>Pindai meja</b>
                </span>
                <em />
                <span>
                  <i>2</i>
                  <b>Ubah nilai a</b>
                </span>
                <em />
                <span>
                  <i>3</i>
                  <b>Jawab refleksi</b>
                </span>
              </div>
              <Button className="lesson-ar-button" onClick={onOpenAR}>
                <Icon name="ar" size={18} /> Mulai Panduan AR{" "}
                <Icon name="arrow" size={16} />
              </Button>
              <small className="ar-device-note">
                Selesaikan seluruh langkah untuk memperoleh 20 XP.
              </small>
            </div>
          </section>

          <section className="lesson-block lesson-section-contoh">
            <span className="lesson-number">04</span>
            <div>
              <span className="mini-label">CONTOH SOAL</span>
              <div className="article-title">Baca grafik dari persamaannya</div>
              <div className="example-question">
                <span>Diketahui</span>
                <strong>f(x) = 2x² − 4x − 6</strong>
                <p>Tentukan arah buka dan sumbu simetrinya.</p>
              </div>
              <div className="solution-steps">
                <div>
                  <i>1</i>
                  <span>
                    <strong>Identifikasi koefisien</strong>
                    <small>a = 2, b = −4, dan c = −6.</small>
                  </span>
                </div>
                <div>
                  <i>2</i>
                  <span>
                    <strong>Tentukan arah buka</strong>
                    <small>Karena a positif, parabola terbuka ke atas.</small>
                  </span>
                </div>
                <div>
                  <i>3</i>
                  <span>
                    <strong>Hitung sumbu simetri</strong>
                    <small>x = −(−4) / 2(2) = 1.</small>
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="lesson-block lesson-section-cek">
            <span className="lesson-number">05</span>
            <div>
              <span className="mini-label">CEK PEMAHAMAN</span>
              <div className="article-title">
                Coba jawab tanpa melihat catatan
              </div>
              <div className="quiz-card">
                <div className="quiz-head">
                  <span>
                    <Icon name="target" size={18} /> PERTANYAAN CEPAT
                  </span>
                  <b>10 XP</b>
                </div>
                <p>Bagaimana bentuk grafik f(x) = −3x² + 2x + 1?</p>
                <div className="quiz-options">
                  {[
                    "Terbuka ke atas dan melebar",
                    "Terbuka ke bawah dan meramping",
                    "Garis lurus menurun",
                  ].map((option, index) => (
                    <Button
                      key={option}
                      className={`${answer === option ? "selected" : ""} ${
                        answer && index === 1 ? "correct" : ""
                      }`}
                      onClick={() => {
                        setAnswer(option)
                        if (index === 1 && !quizRewarded.current) {
                          quizRewarded.current = true
                          onQuizCorrect()
                        }
                      }}
                    >
                      <i>{String.fromCharCode(65 + index)}</i>
                      <span>{option}</span>
                      {answer && index === 1 && <Icon name="check" size={17} />}
                    </Button>
                  ))}
                </div>
                {answer && (
                  <div
                    className={
                      answer === "Terbuka ke bawah dan meramping"
                        ? "quiz-feedback correct"
                        : "quiz-feedback"
                    }
                  >
                    <Icon
                      name={
                        answer === "Terbuka ke bawah dan meramping"
                          ? "check"
                          : "bulb"
                      }
                      size={18}
                    />
                    <span>
                      <strong>
                        {answer === "Terbuka ke bawah dan meramping"
                          ? "Tepat sekali! +10 XP"
                          : "Belum tepat."}
                      </strong>
                      <small>
                        Nilai a negatif membuat grafik terbuka ke bawah,
                        sedangkan |a| = 3 membuatnya lebih ramping.
                      </small>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </section>

          <div className="lesson-complete">
            <div>
              <span className="mini-label">SELANJUTNYA</span>
              <strong>Eksplorasi Parabola di Lab 3D</strong>
              <small>Terapkan konsep yang baru kamu pelajari.</small>
            </div>
            <Button
              className="primary-button"
              onClick={() =>
                onComplete(
                  "Materi selesai! Kamu mendapatkan 30 XP dan siap masuk ke eksplorasi 3D.",
                )
              }
            >
              Tandai Selesai <Icon name="arrow" size={17} />
            </Button>
          </div>
        </article>
      </div>
    </section>
  )
}

function OverallLeaderboard({
  onResetProgress,
}: {
  onResetProgress: () => void
}) {
  const [boardType, setBoardType] = useState<"overall" | "level">("overall")
  const [rankingLevel, setRankingLevel] = useState(2)
  const levelScores: Record<number, number[]> = {
    1: [98, 96, 94, 92, 89],
    2: [96, 94, 91, 88, 85],
    3: [95, 92, 90, 86, 82],
    4: [93, 91, 87, 84, 80],
    5: [97, 93, 89, 85, 81],
  }
  const displayedLeaders = leaders.map((person, index) => ({
    ...person,
    score:
      boardType === "overall" ? person.score : levelScores[rankingLevel][index],
  }))
  const podium = [displayedLeaders[1], displayedLeaders[0], displayedLeaders[2]]
  const scoreUnit = boardType === "overall" ? "poin" : "skor"

  return (
    <section className="ranking-page">
      <div className="ranking-hero">
        <div>
          <span className="ranking-kicker">
            <Icon name="trophy" size={16} /> PAPAN PERINGKAT
          </span>
          <div className="ranking-title">
            {boardType === "overall"
              ? "Top 5 Parabola Masters"
              : `Top 5 Level ${rankingLevel}`}
          </div>
          <p>
            {boardType === "overall"
              ? "Peringkat dihitung dari total skor seluruh level dan misi yang sudah diselesaikan."
              : `Peringkat berdasarkan skor terbaik pada materi Level ${rankingLevel}.`}
          </p>
        </div>
        <div className="ranking-season">
          <span>Musim belajar</span>
          <strong>Semester Genap</strong>
        </div>
      </div>

      <div className="ranking-switcher">
        <Button
          className={boardType === "overall" ? "active" : ""}
          onClick={() => setBoardType("overall")}
        >
          <Icon name="trophy" size={16} /> Keseluruhan
        </Button>
        <Button
          className={boardType === "level" ? "active" : ""}
          onClick={() => setBoardType("level")}
        >
          <Icon name="chart" size={16} /> Per Level
        </Button>
      </div>

      {boardType === "level" && (
        <div className="ranking-levels">
          <span>Pilih level</span>
          <div>
            {[1, 2, 3, 4, 5].map((level) => (
              <Button
                key={level}
                className={rankingLevel === level ? "active" : ""}
                onClick={() => setRankingLevel(level)}
              >
                Level {level}
              </Button>
            ))}
          </div>
        </div>
      )}

      <div className="podium">
        {podium.map((person) => (
          <div
            className={`podium-person place-${person.rank}`}
            key={person.name}
          >
            {person.rank === 1 && (
              <span className="crown">
                <Icon name="star" size={17} />
              </span>
            )}
            <span className={`podium-avatar ${person.color}`}>
              {person.initials}
            </span>
            <strong>{person.name}</strong>
            <small>
              {person.score.toLocaleString("id-ID")} {scoreUnit}
            </small>
            <div className="podium-block">
              <span>{person.rank}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="overall-board">
        <div className="overall-head">
          <div>
            <span className="mini-label">PERINGKAT 1–5</span>
            <div className="overall-title">
              {boardType === "overall"
                ? "Skor keseluruhan"
                : `Skor Level ${rankingLevel}`}
            </div>
          </div>
          <span className="updated">
            <Icon name="clock" size={14} /> Diperbarui hari ini
          </span>
        </div>
        <div className="leader-list overall-list">
          {displayedLeaders.map((person) => (
            <div
              className={`leader-row ${person.name === "Kamu" ? "you" : ""}`}
              key={person.name}
            >
              <span className={`rank rank-${person.rank}`}>{person.rank}</span>
              <span className={`leader-avatar ${person.color}`}>
                {person.initials}
              </span>
              <span className="leader-name">
                <strong>
                  {person.name}
                  {person.name === "Kamu" && <i>ANDA</i>}
                </strong>
                <small>
                  {person.name === "Kamu"
                    ? "Posisimu saat ini"
                    : `${18 - person.rank} misi selesai`}
                </small>
              </span>
              <span className="leader-score">
                <strong>{person.score.toLocaleString("id-ID")}</strong>
                <small>
                  {boardType === "overall"
                    ? "total poin"
                    : `skor level ${rankingLevel}`}
                </small>
              </span>
            </div>
          ))}
        </div>
        <div className="leader-foot">
          <Icon name="trophy" size={18} /> Kamu berada di posisi 4{" "}
          {boardType === "overall"
            ? "secara keseluruhan"
            : `pada Level ${rankingLevel}`}
          .
        </div>
      </div>

      <div className="progress-reset-row">
        <Button className="progress-reset" onClick={onResetProgress}>
          Reset progres demo
        </Button>
      </div>
    </section>
  )
}

function disposeThreeObject(object: THREE.Object3D) {
  object.traverse((child) => {
    const renderable = child as THREE.Mesh
    renderable.geometry?.dispose()
    if (Array.isArray(renderable.material))
      renderable.material.forEach((material) => material.dispose())
    else renderable.material?.dispose()
  })
}

function ParabolaScene({
  a,
  b,
  c,
  rotateMode,
  onToggleRotate,
}: {
  a: number
  b: number
  c: number
  rotateMode: boolean
  onToggleRotate: () => void
}) {
  const canvasHost = useRef<HTMLDivElement>(null)
  const graphGroup = useRef<THREE.Group | null>(null)
  const resetCamera = useRef<() => void>(() => undefined)

  useEffect(() => {
    const host = canvasHost.current
    if (!host) return

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x102b22, 0.025)
    const camera = new THREE.PerspectiveCamera(
      45,
      host.clientWidth / host.clientHeight,
      0.1,
      100,
    )
    camera.position.set(6, 5, 14)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    host.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.075
    controls.enablePan = true
    controls.minDistance = 8
    controls.maxDistance = 24
    controls.minPolarAngle = 0.28
    controls.maxPolarAngle = Math.PI - 0.35
    controls.target.set(0, 0, 0)
    controls.update()
    resetCamera.current = () => {
      camera.position.set(6, 5, 14)
      controls.target.set(0, 0, 0)
      controls.update()
    }

    scene.add(new THREE.AmbientLight(0xcde3d8, 1.25))
    const keyLight = new THREE.DirectionalLight(0xe9ffd2, 2.4)
    keyLight.position.set(4, 8, 8)
    keyLight.castShadow = true
    scene.add(keyLight)
    const violetLight = new THREE.PointLight(0x7658ff, 18, 20)
    violetLight.position.set(-4, 3, 4)
    scene.add(violetLight)

    const coordinateGrid = new THREE.GridHelper(12, 24, 0x6d897d, 0x29483c)
    coordinateGrid.rotation.x = Math.PI / 2
    coordinateGrid.position.set(0, 1, -1.25)
    scene.add(coordinateGrid)
    const floorGrid = new THREE.GridHelper(18, 30, 0x78926f, 0x29483c)
    floorGrid.position.set(0, -5, 1)
    scene.add(floorGrid)

    const axesGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-6, 0, 0),
      new THREE.Vector3(6, 0, 0),
      new THREE.Vector3(0, -5, 0),
      new THREE.Vector3(0, 8, 0),
      new THREE.Vector3(0, 0, -3),
      new THREE.Vector3(0, 0, 3),
    ])
    scene.add(
      new THREE.LineSegments(
        axesGeometry,
        new THREE.LineBasicMaterial({
          color: 0xc7d7d0,
          transparent: true,
          opacity: 0.72,
        }),
      ),
    )
    scene.add(
      new THREE.ArrowHelper(
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(5.55, 0, 0),
        0.45,
        0xc9f458,
        0.18,
        0.12,
      ),
      new THREE.ArrowHelper(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(0, 7.55, 0),
        0.45,
        0xc9f458,
        0.18,
        0.12,
      ),
      new THREE.ArrowHelper(
        new THREE.Vector3(0, 0, 1),
        new THREE.Vector3(0, 0, 2.55),
        0.45,
        0x7658ff,
        0.18,
        0.12,
      ),
    )

    const group = new THREE.Group()
    graphGroup.current = group
    scene.add(group)

    const resizeObserver = new ResizeObserver(() => {
      if (!host.clientWidth || !host.clientHeight) return
      camera.aspect = host.clientWidth / host.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(host.clientWidth, host.clientHeight)
    })
    resizeObserver.observe(host)

    let animationFrame = 0
    const render = () => {
      controls.update()
      renderer.render(scene, camera)
      animationFrame = requestAnimationFrame(render)
    }
    render()

    return () => {
      cancelAnimationFrame(animationFrame)
      resizeObserver.disconnect()
      controls.dispose()
      resetCamera.current = () => undefined
      disposeThreeObject(scene)
      renderer.dispose()
      renderer.domElement.remove()
      graphGroup.current = null
    }
  }, [])

  useEffect(() => {
    const canvas = canvasHost.current?.querySelector("canvas")
    if (!canvas) return
    // OrbitControls memasang `touch-action: none` inline; timpa agar
    // halaman tetap bisa di-scroll saat mode putar nonaktif.
    canvas.style.touchAction = rotateMode ? "none" : "pan-y"
  }, [rotateMode])

  useEffect(() => {
    const group = graphGroup.current
    if (!group) return
    disposeThreeObject(group)
    group.clear()

    const points = Array.from({ length: 241 }, (_, index) => {
      const x = -5 + index / 24
      return new THREE.Vector3(x, a * x * x + b * x + c, 0)
    }).filter((point) => point.y >= -5 && point.y <= 8)

    if (points.length > 2) {
      const curve = new THREE.CatmullRomCurve3(points)
      group.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(
            curve,
            Math.max(100, points.length * 2),
            0.15,
            10,
            false,
          ),
          new THREE.MeshBasicMaterial({
            color: 0x7658ff,
            transparent: true,
            opacity: 0.38,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          }),
        ),
      )
      const parabola = new THREE.Mesh(
        new THREE.TubeGeometry(
          curve,
          Math.max(100, points.length * 2),
          0.055,
          10,
          false,
        ),
        new THREE.MeshStandardMaterial({
          color: 0xc9f458,
          emissive: 0x52651f,
          emissiveIntensity: 1.1,
          roughness: 0.34,
          metalness: 0.08,
        }),
      )
      parabola.castShadow = true
      group.add(parabola)

      const xMin = points[0].x
      const xMax = points[points.length - 1].x
      const xSegments = 100
      const zSegments = 12
      const vertices: number[] = []
      const indices: number[] = []
      for (let xIndex = 0; xIndex <= xSegments; xIndex += 1) {
        const x = THREE.MathUtils.lerp(xMin, xMax, xIndex / xSegments)
        const y = a * x * x + b * x + c
        for (let zIndex = 0; zIndex <= zSegments; zIndex += 1) {
          vertices.push(
            x,
            y,
            THREE.MathUtils.lerp(-1.05, 1.05, zIndex / zSegments),
          )
        }
      }
      for (let xIndex = 0; xIndex < xSegments; xIndex += 1) {
        for (let zIndex = 0; zIndex < zSegments; zIndex += 1) {
          const row = zSegments + 1
          const current = xIndex * row + zIndex
          const next = current + row
          indices.push(current, next, current + 1, next, next + 1, current + 1)
        }
      }
      const surfaceGeometry = new THREE.BufferGeometry()
      surfaceGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(vertices, 3),
      )
      surfaceGeometry.setIndex(indices)
      surfaceGeometry.computeVertexNormals()
      group.add(
        new THREE.Mesh(
          surfaceGeometry,
          new THREE.MeshPhysicalMaterial({
            color: 0x7658ff,
            transparent: true,
            opacity: 0.15,
            roughness: 0.42,
            metalness: 0.12,
            side: THREE.DoubleSide,
            depthWrite: false,
          }),
        ),
      )
      ;[-1.05, 1.05].forEach((z) => {
        group.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(
              points.map((point) => new THREE.Vector3(point.x, point.y, z)),
            ),
            new THREE.LineBasicMaterial({
              color: 0x9b87ff,
              transparent: true,
              opacity: 0.42,
            }),
          ),
        )
      })
    }

    const vertexX = -b / (2 * a)
    const vertexY = a * vertexX * vertexX + b * vertexX + c
    if (Math.abs(vertexX) <= 5 && vertexY >= -5 && vertexY <= 8) {
      const symmetryLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(vertexX, -5, -0.02),
          new THREE.Vector3(vertexX, 8, -0.02),
        ]),
        new THREE.LineDashedMaterial({
          color: 0xc6baff,
          transparent: true,
          opacity: 0.48,
          dashSize: 0.18,
          gapSize: 0.13,
        }),
      )
      symmetryLine.computeLineDistances()
      group.add(symmetryLine)
      const vertex = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 24, 24),
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          emissive: 0xc9f458,
          emissiveIntensity: 0.7,
        }),
      )
      vertex.position.set(vertexX, vertexY, 0.08)
      vertex.castShadow = true
      group.add(vertex)
    }

    const discriminant = b * b - 4 * a * c
    if (discriminant >= 0) {
      ;[
        (-b - Math.sqrt(discriminant)) / (2 * a),
        (-b + Math.sqrt(discriminant)) / (2 * a),
      ]
        .filter(
          (root, index, values) =>
            Math.abs(root) <= 5 &&
            (index === 0 || Math.abs(root - values[0]) > 0.01),
        )
        .forEach((root) => {
          const marker = new THREE.Mesh(
            new THREE.SphereGeometry(0.115, 20, 20),
            new THREE.MeshStandardMaterial({
              color: 0x102b22,
              emissive: 0xc9f458,
              emissiveIntensity: 0.75,
            }),
          )
          marker.position.set(root, 0, 0.08)
          group.add(marker)
        })
    }
  }, [a, b, c])

  return (
    <>
      <div
        ref={canvasHost}
        className={`three-canvas-host${rotateMode ? " rotate-mode" : ""}`}
        aria-label="Grafik parabola 3D interaktif dengan kontrol orbit"
      />
      <div className="stage-actions">
        <button
          className="stage-action"
          aria-pressed={rotateMode}
          aria-label={
            rotateMode ? "Matikan mode putar" : "Aktifkan mode putar"
          }
          onClick={onToggleRotate}
        >
          <Icon name="cube" size={14} />
          {rotateMode ? "Putar aktif" : "Mode putar"}
        </button>
        <button
          className="stage-action"
          onClick={() => resetCamera.current()}
          aria-label="Kembalikan posisi kamera"
        >
          <Icon name="target" size={14} /> Reset kamera
        </button>
      </div>
    </>
  )
}

function Visualization3D({ onOpenAR }: { onOpenAR: () => void }) {
  const [a, setA] = useState(1)
  const [b, setB] = useState(0)
  const [c, setC] = useState(-2)
  const [rotateMode, setRotateMode] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  )

  const vertexX = -b / (2 * a)
  const vertexY = a * vertexX * vertexX + b * vertexX + c
  const discriminant = b * b - 4 * a * c
  const direction = a > 0 ? "ke atas" : "ke bawah"
  const setPreset = (nextA: number, nextB: number, nextC: number) => {
    setA(nextA)
    setB(nextB)
    setC(nextC)
  }
  const updateCoefficient = (
    coefficient: "a" | "b" | "c",
    rawValue: string,
  ) => {
    const nextValue = Number(rawValue)
    if (!Number.isFinite(nextValue)) return
    if (coefficient === "a") setA(nextValue === 0 ? 0.1 : nextValue)
    if (coefficient === "b") setB(nextValue)
    if (coefficient === "c") setC(nextValue)
  }
  const updateVertex = (axis: "x" | "y", rawValue: string) => {
    const nextValue = Number(rawValue)
    if (!Number.isFinite(nextValue)) return
    const nextX = axis === "x" ? nextValue : vertexX
    const nextY = axis === "y" ? nextValue : vertexY
    setB(-2 * a * nextX)
    setC(a * nextX * nextX + nextY)
  }
  const updateDiscriminant = (rawValue: string) => {
    const nextValue = Number(rawValue)
    if (!Number.isFinite(nextValue)) return
    setC((b * b - nextValue) / (4 * a))
  }

  return (
    <section className="visualization-page">
      <div className="visualization-heading">
        <div>
          <span className="visualization-kicker">
            <Icon name="cube" size={15} /> LABORATORIUM 3D
          </span>
          <div className="visualization-title">
            Eksplorasi Parabola dalam Ruang
          </div>
          <p>
            Ubah koefisien, putar sudut pandang, dan amati bentuk grafik secara
            langsung.
          </p>
        </div>
        <div className="visualization-xp">
          <Icon name="star" size={17} />
          <span>
            <strong>+20 XP</strong>
            <small>Eksplorasi hari ini</small>
          </span>
        </div>
      </div>

      <div className="visualization-layout">
        <div className="three-d-stage">
          <div className="stage-toolbar">
            <span>
              <i /> LIVE VISUAL
            </span>
            <span>Orbit aktif · geser untuk memutar</span>
          </div>
          <div className="stage-canvas">
            <ParabolaScene
              a={a}
              b={b}
              c={c}
              rotateMode={rotateMode}
              onToggleRotate={() => setRotateMode((value) => !value)}
            />
            <div className="orbit-hint">
              {rotateMode
                ? "Putar aktif · geser bebas"
                : "Geser memutar · cubit zoom"}
            </div>
            <div className="stage-formula">
              f(x) = {a}x² {b >= 0 ? "+" : "−"} {Math.abs(b)}x{" "}
              {c >= 0 ? "+" : "−"} {Math.abs(c)}
            </div>
          </div>
          <div className="stage-footer">
            <span>
              <Icon name="cube" size={15} /> Perspektif 3D aktif
            </span>
            <span>
              <Icon name="target" size={15} /> Vertex ({vertexX.toFixed(1)},{" "}
              {vertexY.toFixed(1)})
            </span>
          </div>
        </div>

        <aside className="graph-controls">
          <div className="control-heading">
            <div>
              <span className="mini-label">PANEL KONTROL</span>
              <strong>Atur koefisien</strong>
            </div>
            <Button
              className="reset-control"
              onClick={() => setPreset(1, 0, -2)}
            >
              Reset
            </Button>
          </div>
          <div className="formula-input-section">
            <span className="formula-input-label">MASUKKAN NILAI RUMUS</span>
            <div className="formula-preview" aria-hidden="true">
              f(x) = <b>a</b>x² + <b>b</b>x + <b>c</b>
            </div>
            <div
              className="formula-input-row"
              role="group"
              aria-label="Input koefisien fungsi kuadrat"
            >
              <label>
                <span>a</span>
                <NumberInput
                  value={Number(a.toFixed(2))}
                  onValueChange={(value) => updateCoefficient("a", value)}
                  ariaLabel="Koefisien a"
                />
              </label>
              <label>
                <span>b</span>
                <NumberInput
                  value={Number(b.toFixed(2))}
                  onValueChange={(value) => updateCoefficient("b", value)}
                  ariaLabel="Koefisien b"
                />
              </label>
              <label>
                <span>c</span>
                <NumberInput
                  value={Number(c.toFixed(2))}
                  onValueChange={(value) => updateCoefficient("c", value)}
                  ariaLabel="Konstanta c"
                />
              </label>
            </div>
            <small>
              Nilai a tidak boleh 0 agar tetap menjadi fungsi kuadrat.
            </small>
          </div>

          <div className="derived-inputs">
            <div className="derived-heading">
              <span>
                <b>Titik puncak & diskriminan</b>
                <small>Tersinkron otomatis dengan rumus</small>
              </span>
              <Icon name="target" size={18} />
            </div>
            <div className="vertex-inputs">
              <label>
                <span>x puncak</span>
                <NumberInput
                  value={Number(vertexX.toFixed(2))}
                  onValueChange={(value) => updateVertex("x", value)}
                  ariaLabel="Koordinat x titik puncak"
                />
              </label>
              <label>
                <span>y puncak</span>
                <NumberInput
                  value={Number(vertexY.toFixed(2))}
                  onValueChange={(value) => updateVertex("y", value)}
                  ariaLabel="Koordinat y titik puncak"
                />
              </label>
            </div>
            <label className="discriminant-input">
              <span>
                <b>Diskriminan (D)</b>
                <small>D = b² − 4ac</small>
              </span>
              <NumberInput
                value={Number(discriminant.toFixed(2))}
                onValueChange={updateDiscriminant}
                ariaLabel="Nilai diskriminan"
              />
            </label>
          </div>
          <div className="preset-label">COBA PRESET</div>
          <div className="graph-presets">
            <Button onClick={() => setPreset(1, 0, 0)}>
              <svg viewBox="0 0 50 34">
                <path d="M5 4c8 3 10 24 20 25 10-1 12-22 20-25" />
              </svg>
              <span>Dasar</span>
            </Button>
            <Button onClick={() => setPreset(-1, 0, 2)}>
              <svg viewBox="0 0 50 34">
                <path d="M5 30C13 27 15 6 25 5c10 1 12 22 20 25" />
              </svg>
              <span>Terbalik</span>
            </Button>
            <Button onClick={() => setPreset(0.5, 2, -1)}>
              <svg viewBox="0 0 50 34">
                <path d="M3 5c7 3 9 23 18 24 9-1 15-19 26-21" />
              </svg>
              <span>Bergeser</span>
            </Button>
          </div>
        </aside>
      </div>

      <div className="visualization-insights">
        <div>
          <span className="insight-icon">
            <Icon name="bulb" size={20} />
          </span>
          <span>
            <small>HASIL PENGAMATAN</small>
            <strong>Parabola terbuka {direction}</strong>
            <p>
              Nilai a = {a.toFixed(1)} membuat grafik{" "}
              {Math.abs(a) > 1 ? "lebih ramping" : "lebih lebar"}.
            </p>
          </span>
        </div>
        <Button className="open-ar-visual" onClick={onOpenAR}>
          <Icon name="ar" size={18} />
          <span>
            <small>LANJUTKAN EKSPLORASI</small>
            <strong>Lihat grafik di ruangmu</strong>
          </span>
          <Icon name="arrow" size={18} />
        </Button>
      </div>
    </section>
  )
}

function App() {
  const [activeNav, setActiveNav] = useState<AppView>(
    () => parseRoute(window.location.hash).view,
  )
  const [selectedLevel, setSelectedLevel] = useState(
    () => parseRoute(window.location.hash).level ?? 2,
  )
  const [progress, setProgress] = useState(readProgress)
  const [scrollTarget, setScrollTarget] = useState<string | null>(null)
  const [showAR, setShowAR] = useState(false)
  const [arMode, setArMode] = useState<"free" | "guided">("free")
  const [arStep, setArStep] = useState(1)
  const [arAnswer, setArAnswer] = useState("")
  const [notice, setNotice] = useState<{
    id: number
    message: string
  } | null>(null)
  const noticeId = useRef(0)
  const arModalRef = useRef<HTMLDivElement | null>(null)
  const arBackdropRef = useRef<HTMLDivElement | null>(null)
  const suppressBackdropClick = useRef(false)
  const arHistory = useRef(false)

  const totalXp = progress.xp
  const streak = progress.streak
  const progressPercent = Math.min(
    100,
    Math.round((totalXp / TOTAL_XP_TARGET) * 100),
  )

  const showNotice = (message: string) => {
    noticeId.current += 1
    setNotice({ id: noticeId.current, message })
  }
  const dismissNotice = () => setNotice(null)

  const addXp = (amount: number) => {
    setProgress((current) => ({ ...current, xp: current.xp + amount }))
  }

  const navigate = (
    view: AppView,
    options?: { level?: number; scroll?: boolean },
  ) => {
    if (options?.level) setSelectedLevel(options.level)
    const nextHash = routeHash(view, options?.level ?? selectedLevel)
    if (window.location.hash === nextHash) {
      setActiveNav(view)
    } else {
      window.location.hash = nextHash.slice(1)
    }
    if (options?.scroll) window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const openAR = useCallback((mode: "free" | "guided") => {
    setArMode(mode)
    setArStep(1)
    setArAnswer("")
    setShowAR(true)
    if (!arHistory.current) {
      window.history.pushState(
        { ar: mode },
        "",
        window.location.hash || "#/beranda",
      )
      arHistory.current = true
    }
  }, [])

  const closeAR = useCallback(() => {
    setShowAR(false)
    if (arHistory.current) {
      arHistory.current = false
      window.history.back()
    }
  }, [])

  const resetProgress = () => {
    if (
      !window.confirm(
        "Reset XP dan streak ke kondisi awal? Tindakan ini tidak bisa dibatalkan.",
      )
    ) {
      return
    }
    setProgress({
      xp: DEFAULT_XP,
      streak: DEFAULT_STREAK,
      lastVisit: todayKey(),
    })
    showNotice(
      `Progres demo direset. XP kembali ke ${DEFAULT_XP} dan streak ${DEFAULT_STREAK} hari.`,
    )
  }

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), 5000)
    return () => window.clearTimeout(timer)
  }, [notice])

  // Sinkronkan rute hash dengan tampilan, supaya Back/Forward browser
  // berpindah halaman alih-alih keluar dari aplikasi.
  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, "", "#/beranda")
    }
    const applyRoute = () => {
      const route = parseRoute(window.location.hash)
      setActiveNav(route.view)
      if (route.level) setSelectedLevel(route.level)
    }
    applyRoute()
    window.addEventListener("hashchange", applyRoute)
    return () => window.removeEventListener("hashchange", applyRoute)
  }, [])

  // Simpan progres ke localStorage setiap kali berubah.
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...progress, lastVisit: todayKey() }),
      )
    } catch {
      // Mode privat atau kuota penuh: progres tetap jalan di memori.
    }
  }, [progress])

  // Tombol Back saat modal AR terbuka menutup modal lebih dulu.
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const state = event.state as { ar?: "free" | "guided" } | null
      if (state?.ar) {
        setArMode(state.ar)
        setArStep(1)
        setArAnswer("")
        setShowAR(true)
        arHistory.current = true
      } else {
        setShowAR(false)
        arHistory.current = false
      }
    }
    window.addEventListener("popstate", handlePopState)
    return () => window.removeEventListener("popstate", handlePopState)
  }, [])

  // Gulir ke bagian yang dituju setelah halaman tujuan benar-benar tampil.
  useEffect(() => {
    if (!scrollTarget) return
    const target = document.querySelector<HTMLElement>(scrollTarget)
    if (!target || target.offsetParent === null) return
    target.scrollIntoView({ behavior: "smooth" })
    setScrollTarget(null)
  }, [scrollTarget, activeNav])

  // Modal AR: kunci scroll halaman di belakang agar tidak ikut bergeser.
  useEffect(() => {
    if (!showAR) return
    const { body } = document
    const previousOverflow = body.style.overflow
    const previousPaddingRight = body.style.paddingRight
    // Ganti lebar scrollbar yang hilang supaya konten tidak melompat.
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    body.style.overflow = "hidden"
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`
    return () => {
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPaddingRight
    }
  }, [showAR])

  // Modal AR: jebak fokus di dalam dialog, tutup dengan Escape,
  // lalu kembalikan fokus ke tombol yang membuka modal.
  useEffect(() => {
    if (!showAR) return
    const modal = arModalRef.current
    if (!modal) return
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const getFocusable = () =>
      Array.from(
        modal.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )

    modal.querySelector<HTMLElement>(".modal-close")?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeAR()
        return
      }
      if (event.key !== "Tab") return
      const focusable = getFocusable()
      if (focusable.length === 0) {
        event.preventDefault()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (event.shiftKey) {
        if (active === first || !modal.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || !modal.contains(active)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      if (previouslyFocused?.isConnected) previouslyFocused.focus()
    }
  }, [showAR, closeAR])

  // Modal AR: tarik sheet ke bawah untuk menutup (khusus layar sentuh).
  // Transform diubah langsung di DOM, bukan lewat state, supaya tetap mulus.
  useEffect(() => {
    if (!showAR) return
    const modal = arModalRef.current
    const backdrop = arBackdropRef.current
    if (!modal) return

    const DISMISS_DISTANCE = 96
    const DISMISS_VELOCITY = 0.5
    const SNAP_MS = 260

    let startY = 0
    let startTime = 0
    let offset = 0
    let tracking = false
    let resetTimer = 0
    let dismissTimer = 0

    const clearInlineStyles = () => {
      modal.style.transition = ""
      modal.style.transform = ""
      if (backdrop) {
        backdrop.style.transition = ""
        backdrop.style.opacity = ""
      }
    }

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) return
      // Hanya mulai menarik kalau sheet sudah di posisi paling atas.
      if (modal.scrollTop > 0) return
      window.clearTimeout(resetTimer)
      window.clearTimeout(dismissTimer)
      startY = event.touches[0].clientY
      startTime = performance.now()
      offset = 0
      tracking = true
      modal.style.transition = "none"
    }

    const finishDrag = (dismiss: boolean) => {
      tracking = false
      // Cegah klik palsu ke backdrop setelah jari diangkat.
      suppressBackdropClick.current = true
      window.setTimeout(() => {
        suppressBackdropClick.current = false
      }, 350)

      if (dismiss) {
        modal.style.transition = "transform .2s ease-in"
        modal.style.transform = `translateY(${Math.max(
          window.innerHeight,
          offset,
        )}px)`
        if (backdrop) {
          backdrop.style.transition = "opacity .2s ease-in"
          backdrop.style.opacity = "0"
        }
        dismissTimer = window.setTimeout(() => closeAR(), 190)
        return
      }

      modal.style.transition = `transform ${SNAP_MS}ms cubic-bezier(.22,.61,.36,1)`
      modal.style.transform = ""
      if (backdrop) {
        backdrop.style.transition = `opacity ${SNAP_MS}ms ease`
        backdrop.style.opacity = ""
      }
      resetTimer = window.setTimeout(clearInlineStyles, SNAP_MS + 20)
    }

    const handleTouchMove = (event: TouchEvent) => {
      if (!tracking) return
      offset = event.touches[0].clientY - startY
      if (offset <= 0) {
        // Geser ke atas: biarkan sheet scroll seperti biasa, lalu snap balik.
        finishDrag(false)
        return
      }
      if (event.cancelable) event.preventDefault()
      modal.style.transform = `translateY(${offset}px)`
      if (backdrop) {
        backdrop.style.transition = "none"
        backdrop.style.opacity = String(Math.max(0.2, 1 - offset / 360))
      }
    }

    const handleTouchEnd = () => {
      if (!tracking) return
      const elapsed = Math.max(performance.now() - startTime, 1)
      const velocity = offset / elapsed
      finishDrag(
        offset > DISMISS_DISTANCE ||
          (offset > 24 && velocity > DISMISS_VELOCITY),
      )
    }

    const handleTouchCancel = () => {
      if (!tracking) return
      finishDrag(false)
    }

    modal.addEventListener("touchstart", handleTouchStart, { passive: true })
    modal.addEventListener("touchmove", handleTouchMove, { passive: false })
    modal.addEventListener("touchend", handleTouchEnd)
    modal.addEventListener("touchcancel", handleTouchCancel)

    return () => {
      window.clearTimeout(resetTimer)
      window.clearTimeout(dismissTimer)
      modal.removeEventListener("touchstart", handleTouchStart)
      modal.removeEventListener("touchmove", handleTouchMove)
      modal.removeEventListener("touchend", handleTouchEnd)
      modal.removeEventListener("touchcancel", handleTouchCancel)
      clearInlineStyles()
    }
  }, [showAR, closeAR])

  const chooseLevel = (level: (typeof levels)[number]) => {
    if (level.status === "locked") {
      showNotice(
        "Selesaikan Level 2 dengan skor minimum 80 untuk membuka level ini.",
      )
      return
    }
    dismissNotice()
    navigate("Materi Belajar", { level: level.id, scroll: true })
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <span>f</span>
            <i>x</i>
          </div>
          <div>
            <div className="brand-name">PARABOLA</div>
            <div className="brand-caption">LAB</div>
          </div>
        </div>

        <nav className="main-nav" aria-label="Navigasi utama">
          <div className="nav-label">MENU UTAMA</div>
          {[
            ["Beranda", "home"],
            ["Materi Belajar", "book"],
            ["Visualisasi 3D", "cube"],
          ].map(([label, icon]) => (
            <Button
              key={label}
              className={`nav-item ${activeNav === label ? "active" : ""}`}
              onClick={() => {
                const view = label as AppView
                navigate(view, {
                  scroll: view === "Materi Belajar" || view === "Visualisasi 3D",
                })
              }}
            >
              <Icon name={icon as IconName} />
              <span>{label}</span>
            </Button>
          ))}
          <div className="nav-label section-label">PROGRES SAYA</div>
          {[
            ["Papan Peringkat", "trophy"],
            ["Pencapaian", "chart"],
          ].map(([label, icon]) => (
            <Button
              key={label}
              className={`nav-item ${activeNav === label ? "active" : ""}`}
              onClick={() =>
                label === "Papan Peringkat" && navigate("Papan Peringkat")
              }
            >
              <Icon name={icon as IconName} />
              <span>{label}</span>
            </Button>
          ))}
        </nav>

        <div className="sidebar-foot">
          <div className="daily-card">
            <div className="daily-top">
              <div className="daily-icon">
                <Icon name="star" size={18} />
              </div>
              <div>
                <strong>Target Harian</strong>
                <span>20 menit lagi</span>
              </div>
              <b>60%</b>
            </div>
            <div className="tiny-track">
              <div className="tiny-fill" />
            </div>
          </div>
          <div className="help">
            Butuh bantuan? <span>Pusat Bantuan</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <div className="eyebrow">SELAMAT DATANG KEMBALI</div>
            <div className="welcome">
              Halo, Aditya! <span>Siap menaklukkan parabola?</span>
            </div>
          </div>
          <div className="header-actions">
            <div className="streak">
              <span className="flame">♦</span>
              <div>
                <strong>{streak} hari</strong>
                <small>Streak</small>
              </div>
            </div>
            <Button className="icon-button" ariaLabel="Notifikasi">
              <Icon name="bell" />
              <span className="notification-dot" />
            </Button>
            <Button className="profile" ariaLabel="Buka profil">
              <span className="profile-avatar">AD</span>
              <span>
                <strong>Aditya</strong>
                <small>Level 2 • {totalXp.toLocaleString("id-ID")} XP</small>
              </span>
              <span className="chevron">⌄</span>
            </Button>
          </div>
        </header>

        <div className="content">
          {activeNav === "Papan Peringkat" && (
            <OverallLeaderboard onResetProgress={resetProgress} />
          )}
          {activeNav === "Visualisasi 3D" && (
            <Visualization3D onOpenAR={() => openAR("free")} />
          )}
          {activeNav === "Materi Belajar" && (
            <LessonDetail
              level={selectedLevel}
              onBack={() => {
                navigate("Beranda")
                setScrollTarget(".levels-section")
              }}
              onComplete={(message) => {
                addXp(XP_PER_LESSON)
                showNotice(message)
                navigate("Visualisasi 3D", { scroll: true })
              }}
              onOpenAR={() => openAR("guided")}
              onQuizCorrect={() => {
                addXp(XP_PER_QUIZ)
                showNotice(
                  `Jawaban benar! Kamu mendapatkan ${XP_PER_QUIZ} XP.`,
                )
              }}
            />
          )}
          <div
            className={
              activeNav !== "Beranda"
                ? "dashboard-view hidden"
                : "dashboard-view"
            }
          >
            <section className="hero-grid">
              <div className="hero-card">
                <div className="hero-copy">
                  <div className="course-tag">
                    <Icon name="book" size={15} /> KURSUS AKTIF
                  </div>
                  <div className="hero-title">
                    Kuasai Fungsi Kuadrat, Satu Level Sekaligus.
                  </div>
                  <p>
                    Jelajahi konsep, mainkan grafik 3D, dan buktikan kemampuanmu
                    dalam setiap tantangan.
                  </p>
                  <div className="progress-row">
                    <div className="progress-head">
                      <span>Progres keseluruhan</span>
                      <strong>{progressPercent}%</strong>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <div className="progress-meta">
                      <span>Level 2 dari 5</span>
                      <span>
                        {totalXp.toLocaleString("id-ID")} / 1.900 XP
                      </span>
                    </div>
                  </div>
                  <Button
                    className="primary-button"
                    onClick={() =>
                      document
                        .querySelector(".levels-section")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    Lanjutkan Belajar <Icon name="arrow" size={18} />
                  </Button>
                </div>
                <div
                  className="hero-visual"
                  aria-label="Ilustrasi grafik fungsi kuadrat"
                >
                  <div className="glow-orb" />
                  <svg className="hero-graph" viewBox="0 0 360 260" fill="none">
                    <path
                      className="gridline"
                      d="M22 220h316M36 182h288M52 144h256M69 106h222M90 68h180"
                    />
                    <path
                      className="gridline"
                      d="m180 20-5 224M120 31l36 208M240 31l-36 208M73 57l62 176M287 57l-62 176"
                    />
                    <path className="axis" d="M33 195 324 67M55 60l276 133" />
                    <path
                      className="parabola-back"
                      d="M58 55c51 30 55 145 122 148 68-3 72-118 123-148"
                    />
                    <path
                      className="parabola"
                      d="M50 45c59 32 62 155 130 159 68-4 72-127 130-159"
                    />
                    <circle cx="180" cy="204" r="6" className="vertex" />
                  </svg>
                  <div className="formula-pill">f(x) = ax² + bx + c</div>
                </div>
              </div>

              <div className="score-card">
                <div className="card-heading">
                  <div>
                    <span className="mini-label">SKOR LEVEL SAAT INI</span>
                    <strong>Grafik & Parabola</strong>
                  </div>
                  <span className="level-chip">LEVEL 2</span>
                </div>
                <div className="score-ring">
                  <svg viewBox="0 0 120 120">
                    <circle className="ring-bg" cx="60" cy="60" r="49" />
                    <circle className="ring-value" cx="60" cy="60" r="49" />
                  </svg>
                  <div className="score-number">
                    <strong>78</strong>
                    <span>/ 100</span>
                  </div>
                </div>
                <div className="minimum">
                  <div>
                    <span>Skor minimum</span>
                    <strong>80</strong>
                  </div>
                  <span className="score-gap">Kurang 2 poin</span>
                </div>
                <div className="locked-note">
                  <Icon name="lock" size={16} /> Raih skor 80 untuk membuka
                  Level 3
                </div>
                <Button
                  className="retry-button"
                  onClick={() =>
                    showNotice(
                      "Mode latihan dimulai. Selesaikan 5 soal untuk memperbarui skor!",
                    )
                  }
                >
                  Coba Tantangan Lagi <Icon name="arrow" size={17} />
                </Button>
              </div>
            </section>

            <section className="levels-section">
              <div className="section-head">
                <div>
                  <div className="section-title">Perjalanan Belajarmu</div>
                  <p>
                    Selesaikan setiap level untuk membuka tantangan selanjutnya.
                  </p>
                </div>
                <div className="legend">
                  <span>
                    <i className="dot done" /> Selesai
                  </span>
                  <span>
                    <i className="dot current" /> Saat ini
                  </span>
                  <span>
                    <i className="dot locked" /> Terkunci
                  </span>
                </div>
              </div>

              <div className="level-path">
                <div className="path-line">
                  <span />
                </div>
                {levels.map((level) => (
                  <Button
                    key={level.id}
                    className={`level-node ${level.status} ${
                      selectedLevel === level.id ? "selected" : ""
                    }`}
                    onClick={() => chooseLevel(level)}
                  >
                    <div className="node-top">
                      <div className="level-number">
                        {level.status === "done" ? (
                          <Icon name="check" size={22} />
                        ) : level.status === "locked" ? (
                          <Icon name="lock" size={18} />
                        ) : (
                          level.id
                        )}
                      </div>
                      <span className="xp-badge">+{level.xp} XP</span>
                    </div>
                    <div className="level-kicker">LEVEL {level.id}</div>
                    <div className="level-title">{level.title}</div>
                    <div className="level-subtitle">{level.subtitle}</div>
                    <div className="node-bottom">
                      {level.status === "done" && (
                        <>
                          <span className="score-complete">
                            Skor {level.score}
                          </span>
                          <span className="complete-label">SELESAI</span>
                        </>
                      )}
                      {level.status === "active" && (
                        <>
                          <span>
                            <Icon name="clock" size={15} /> 3 dari 5 misi
                          </span>
                          <Icon name="arrow" size={17} />
                        </>
                      )}
                      {level.status === "locked" && <span>Butuh skor 80</span>}
                    </div>
                  </Button>
                ))}
              </div>
            </section>

            <section className="learning-lab">
              <div className="visual-card">
                <div className="visual-preview">
                  <div className="preview-grid" />
                  <svg viewBox="0 0 360 180" fill="none">
                    <path
                      className="preview-parabola ghost"
                      d="M40 25c63 17 71 125 140 128 70-3 78-111 140-128"
                    />
                    <path
                      className="preview-parabola"
                      d="M32 18c70 19 78 132 148 135 70-3 78-116 148-135"
                    />
                  </svg>
                  <span className="float-label label-a">a = 1.0</span>
                  <span className="float-label label-b">vertex (0, −4)</span>
                  <div className="view-cube">
                    <Icon name="cube" size={24} />
                  </div>
                </div>
                <div className="visual-content">
                  <span className="mini-label">LABORATORIUM INTERAKTIF</span>
                  <div className="visual-title">
                    Lihat Parabola dari Segala Sudut
                  </div>
                  <p>
                    Ubah nilai a, b, dan c lalu amati bagaimana grafik bereaksi
                    secara real-time dalam ruang 3D.
                  </p>
                  <div className="feature-row">
                    <span>
                      <Icon name="cube" size={16} /> Putar 360°
                    </span>
                    <span>
                      <Icon name="chart" size={16} /> Kontrol dinamis
                    </span>
                  </div>
                  <Button
                    className="dark-button"
                    onClick={() => navigate("Visualisasi 3D", { scroll: true })}
                  >
                    Buka Visualisasi 3D <Icon name="arrow" size={17} />
                  </Button>
                  <div className="inline-ar">
                    <div className="inline-ar-copy">
                      <span className="inline-ar-icon">
                        <Icon name="ar" size={17} />
                      </span>
                      <span>
                        <strong>Lihat di ruangmu</strong>
                        <small>Proyeksikan parabola dengan kamera</small>
                      </span>
                    </div>
                    <Button
                      className="compact-ar-button"
                      onClick={() => openAR("free")}
                    >
                      Buka AR <Icon name="scan" size={15} />
                    </Button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <nav className="mobile-nav" aria-label="Navigasi ponsel">
        {[
          ["Beranda", "home"],
          ["Materi", "book"],
          ["Lab 3D", "cube"],
          ["Peringkat", "trophy"],
        ].map(([label, icon]) => (
          <Button
            key={label}
            className={
              (label === "Beranda" && activeNav === "Beranda") ||
              (label === "Materi" && activeNav === "Materi Belajar") ||
              (label === "Lab 3D" && activeNav === "Visualisasi 3D") ||
              (label === "Peringkat" && activeNav === "Papan Peringkat")
                ? "active"
                : ""
            }
            onClick={() => {
              const view: AppView =
                label === "Materi"
                  ? "Materi Belajar"
                  : label === "Lab 3D"
                    ? "Visualisasi 3D"
                    : label === "Peringkat"
                      ? "Papan Peringkat"
                      : "Beranda"
              navigate(view, {
                scroll:
                  view === "Materi Belajar" || view === "Visualisasi 3D",
              })
            }}
          >
            <Icon name={icon as IconName} size={20} />
            <span>{label}</span>
          </Button>
        ))}
      </nav>

      {showAR && (
        <div
          className="modal-backdrop"
          ref={arBackdropRef}
          onClick={(event) => {
            if (event.target !== event.currentTarget) return
            if (suppressBackdropClick.current) return
            closeAR()
          }}
        >
          <div
            className={`ar-modal ${
              arMode === "guided" ? "guided-ar-modal" : ""
            }`}
            ref={arModalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ar-dialog-title"
          >
            <span className="sheet-grabber" aria-hidden="true" />
            <Button
              className="modal-close"
              ariaLabel="Tutup AR"
              onClick={closeAR}
            >
              <Icon name="close" />
            </Button>
            {arMode === "guided" ? (
              <>
                <div className="ar-step-progress">
                  {[1, 2, 3].map((step) => (
                    <span key={step} className={arStep >= step ? "active" : ""}>
                      <i>
                        {arStep > step ? <Icon name="check" size={11} /> : step}
                      </i>
                      <b>
                        {step === 1
                          ? "Pindai"
                          : step === 2
                            ? "Amati"
                            : "Refleksi"}
                      </b>
                    </span>
                  ))}
                </div>
                <div className="scanner">
                  <span className="corner c1" />
                  <span className="corner c2" />
                  <span className="corner c3" />
                  <span className="corner c4" />
                  {arStep === 1 && <Icon name="scan" size={48} />}
                  {arStep === 2 && (
                    <div className="guided-ar-object">
                      <svg viewBox="0 0 250 135" fill="none">
                        <path d="M32 21c34 12 42 90 93 92 51-2 59-80 93-92" />
                        <circle cx="125" cy="113" r="4" />
                      </svg>
                      <span>a = −1</span>
                    </div>
                  )}
                  {arStep === 3 && (
                    <div className="ar-reflection-icon">
                      <Icon name="bulb" size={46} />
                    </div>
                  )}
                  <div className="scan-line" />
                </div>
                <span className="mini-label">LANGKAH {arStep} DARI 3</span>
                <div className="modal-title" id="ar-dialog-title">
                  {arStep === 1
                    ? "Temukan permukaan datar"
                    : arStep === 2
                      ? "Amati perubahan arah grafik"
                      : "Apa kesimpulanmu?"}
                </div>
                <p>
                  {arStep === 1
                    ? "Arahkan kamera ke meja atau lantai, lalu gerakkan handphone perlahan sampai bidang terdeteksi."
                    : arStep === 2
                      ? "Bandingkan grafik saat a = 1 dan a = −1. Perhatikan arah buka dan posisi titik puncaknya."
                      : "Setelah nilai a berubah dari positif menjadi negatif, apa yang terjadi pada parabola?"}
                </p>
                {arStep === 2 && (
                  <div className="ar-observation-task">
                    <Icon name="target" size={18} />
                    <span>
                      <strong>Fokus pengamatan</strong>
                      <small>
                        Apakah grafik masih terbuka ke arah yang sama?
                      </small>
                    </span>
                  </div>
                )}
                {arStep === 3 && (
                  <div className="ar-reflection-options">
                    {[
                      "Berubah terbuka ke bawah",
                      "Bergeser ke kanan",
                      "Menjadi garis lurus",
                    ].map((option) => (
                      <Button
                        key={option}
                        className={`${arAnswer === option ? "selected" : ""} ${
                          arAnswer && option === "Berubah terbuka ke bawah"
                            ? "correct"
                            : ""
                        }`}
                        onClick={() => setArAnswer(option)}
                      >
                        <i>
                          {arAnswer && option === "Berubah terbuka ke bawah" ? (
                            <Icon name="check" size={14} />
                          ) : (
                            ""
                          )}
                        </i>
                        {option}
                      </Button>
                    ))}
                  </div>
                )}
                {arStep < 3 ? (
                  <Button
                    className="primary-button"
                    onClick={() => setArStep(arStep + 1)}
                  >
                    {arStep === 1
                      ? "Permukaan Sudah Siap"
                      : "Saya Sudah Mengamati"}{" "}
                    <Icon name="arrow" size={18} />
                  </Button>
                ) : (
                  <Button
                    className="primary-button"
                    onClick={() => {
                      if (!arAnswer) return
                      if (arAnswer !== "Berubah terbuka ke bawah") {
                        setArAnswer("")
                        return
                      }
                      addXp(XP_PER_AR_ACTIVITY)
                      closeAR()
                      showNotice(
                        "Aktivitas AR terpandu selesai! Kamu mendapatkan 20 XP.",
                      )
                    }}
                  >
                    Selesaikan Aktivitas <Icon name="check" size={18} />
                  </Button>
                )}
              </>
            ) : (
              <>
                <div className="scanner free-ar-scanner">
                  <span className="corner c1" />
                  <span className="corner c2" />
                  <span className="corner c3" />
                  <span className="corner c4" />
                  <div className="free-ar-object">
                    <Icon name="ar" size={48} />
                    <span>Gerakkan kamera untuk mencari bidang</span>
                  </div>
                  <div className="scan-line" />
                </div>
                <span className="mini-label">MODE EKSPLORASI BEBAS</span>
                <div className="modal-title" id="ar-dialog-title">
                  Buat ruangmu menjadi laboratorium
                </div>
                <p>
                  Pindai permukaan, tempatkan parabola, lalu ubah nilai a, b,
                  dan c sesukamu tanpa urutan atau target yang harus
                  diselesaikan.
                </p>
                <div className="free-ar-features">
                  <span>
                    <Icon name="cube" size={16} />
                    <b>Putar 360°</b>
                  </span>
                  <span>
                    <Icon name="chart" size={16} />
                    <b>Ubah parameter</b>
                  </span>
                  <span>
                    <Icon name="ar" size={16} />
                    <b>Pindahkan objek</b>
                  </span>
                </div>
                <Button
                  className="primary-button"
                  onClick={() => {
                    closeAR()
                    showNotice(
                      "Mode eksplorasi AR aktif — ubah parameter dan amati grafik dengan bebas.",
                    )
                  }}
                >
                  Mulai Eksplorasi Bebas <Icon name="arrow" size={18} />
                </Button>
              </>
            )}
          </div>
        </div>
      )}

      <div className="toast-region" role="status" aria-live="polite">
        {notice && (
          <div className="toast" key={notice.id}>
            <span className="toast-icon">
              <Icon name="star" size={18} />
            </span>
            <p>{notice.message}</p>
            <Button
              className="toast-close"
              ariaLabel="Tutup pesan"
              onClick={dismissNotice}
            >
              <Icon name="close" size={16} />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
