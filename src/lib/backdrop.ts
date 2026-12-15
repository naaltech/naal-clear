import type { PartnerSlug } from "@/lib/site"

export type SceneName = PartnerSlug | "home" | "guide" | "project" | "games" | "word" | "gallery" | "notfound"

interface ScenePalette {
  bg: string
  primary: string
  secondary: string
  accent: string
  hint: string
}

export const scenes: Record<SceneName, ScenePalette> = {
  home: {
    bg: "#ffffff",
    primary: "#2563eb",
    secondary: "#16a34a",
    accent: "#dc2626",
    hint: "Move across the page to clarify scattered signals.",
  },
  guide: {
    bg: "#ffffff",
    primary: "#1d4ed8",
    secondary: "#d97706",
    accent: "#7c3aed",
    hint: "Move or tap to sweep the verification lens.",
  },
  project: {
    bg: "#ffffff",
    primary: "#2563eb",
    secondary: "#16a34a",
    accent: "#7c3aed",
    hint: "Move across the network to connect partner nodes.",
  },
  turkiye: {
    bg: "#f7fbff",
    primary: "#1576ac",
    secondary: "#c1444b",
    accent: "#285987",
    hint: "Move across the Istanbul shoreline.",
  },
  finland: {
    bg: "#f7fbf7",
    primary: "#237549",
    secondary: "#88a558",
    accent: "#2b715c",
    hint: "Move across the forest and lake.",
  },
  spain: {
    bg: "#fafbf3",
    primary: "#6c7e22",
    secondary: "#ab7441",
    accent: "#8a8242",
    hint: "Move across the olive branches and orchard rows.",
  },
  denmark: {
    bg: "#fdf8f8",
    primary: "#a63c55",
    secondary: "#587c87",
    accent: "#a76572",
    hint: "Move across the playful circuit paths.",
  },
  games: {
    bg: "#ffffff",
    primary: "#dc2626",
    secondary: "#2563eb",
    accent: "#d97706",
    hint: "Move or tap to steer the live feed signals.",
  },
  word: {
    bg: "#ffffff",
    primary: "#7c3aed",
    secondary: "#2563eb",
    accent: "#d97706",
    hint: "Move across the canvas to ripple the word field.",
  },
  gallery: {
    bg: "#ffffff",
    primary: "#374151",
    secondary: "#2563eb",
    accent: "#16a34a",
    hint: "Move across the light table to align the viewfinder.",
  },
  notfound: {
    bg: "#ffffff",
    primary: "#dc2626",
    secondary: "#1d4ed8",
    accent: "#6b7280",
    hint: "Move across the signal to tune the broken frequency.",
  },
}

// İlk iki katman kenarlarda, üçüncü katman sayfanın alt ufkunda çizilir.
const schoolMotifs: Partial<Record<SceneName, readonly [string, string, string]>> = {
  turkiye: [
    "M-22 154 Q23 124 72 154 T167 154 T270 154 M-18 166 Q24 137 75 166 T174 166 T275 166 M-12 181 Q32 151 84 181 T185 181 T280 181 M16 195 H64 M102 202 H149 M185 194 H222 M-5 130 H40 M174 143 H212",
    "M3 118 H234 M38 118 V28 H46 V118 M194 118 V28 H202 V118 M46 42 Q120 146 194 42 M67 66 V118 M92 86 V118 M120 95 V118 M148 86 V118 M173 66 V118 M3 82 Q24 69 38 42 M202 42 Q218 70 234 79 M19 118 V90 M216 118 V91 M108 46 Q115 37 122 45 Q128 37 135 43 M147 24 Q151 19 156 23 Q161 18 165 22",
    "M0 155 Q75 142 148 155 T310 155 T470 155 T630 155 T800 155 M0 176 Q74 160 148 176 T310 176 T470 176 T630 176 T800 176 M14 122 L123 122 L104 135 H39 Z M53 122 V107 H87 L99 122 M70 107 V94 M655 125 H784 L761 138 H689 Z M691 125 V110 H747 L757 125 M713 110 V93 M728 110 V101 M298 159 H343 M475 173 H527",
  ],
  finland: [
    "M-24 163 Q43 126 111 160 T262 153 M-18 179 Q49 145 121 177 T265 172 M0 195 Q43 174 92 193 M151 199 Q203 180 253 191 M27 12 l4 9 10 2 -10 3 -4 9 -3 -9 -10 -3 10 -2 Z M205 16 h20 M215 6 v20 M158 31 h12 M164 25 v12",
    "M31 145 V116 M31 49 L8 90 H21 L0 116 H62 L43 90 H54 Z M100 153 V108 M100 9 L69 63 H85 L58 108 H142 L115 63 H131 Z M185 150 V124 M185 45 L157 94 H169 L150 124 H222 L202 94 H213 Z M138 144 V125 M138 85 L121 113 H129 L116 125 H160 L147 113 H155 Z M63 134 l7 -7 7 7 M202 143 l8 -8 7 8",
    "M0 140 Q76 116 172 142 Q256 166 344 144 Q431 117 525 141 Q655 163 800 137 M0 165 Q90 144 171 164 Q270 185 361 166 Q456 143 528 163 Q663 185 800 161 M0 180 Q59 169 112 181 M320 188 Q386 173 452 187 M631 190 Q695 173 771 184 M75 148 h35 M230 154 h28 M558 152 h39",
  ],
  spain: [
    "M-14 197 Q95 134 251 159 M-13 180 Q94 117 242 140 M-12 162 Q96 100 229 121 M-10 145 Q91 85 210 101 M14 175 l20 -12 M57 157 l22 -9 M121 143 l23 -2 M184 143 l24 4 M35 191 l22 -11 M101 168 l22 -4 M163 164 l22 2 M210 174 l21 5",
    "M32 142 Q103 114 205 24 M76 120 Q40 111 38 75 Q76 80 76 120 M108 102 Q98 64 126 45 Q137 77 108 102 M124 90 Q157 105 184 76 Q155 69 124 90 M160 61 Q153 30 180 14 Q186 39 160 61 M178 49 Q210 52 226 27 Q198 25 178 49 M87 127 a7 10 0 1 0 0 20 a7 10 0 1 0 0 -20 M141 108 a6 9 0 1 0 0 18 a6 9 0 1 0 0 -18",
    "M0 159 Q142 93 300 152 Q473 207 800 137 M0 176 Q142 112 300 168 Q473 224 800 154 M0 193 Q142 131 300 183 Q521 230 800 171 M25 142 Q88 112 145 118 M563 144 Q659 127 754 101 M593 144 a22 22 0 0 1 44 -4",
  ],
  denmark: [
    "M-15 110 H56 L94 69 H140 L179 29 H223 M-10 155 H80 L113 122 H168 L211 79 H253 M56 110 V62 L29 35 M113 122 V175 H180 M80 155 L57 181 H13 M140 69 V42 L113 15 H81 M168 122 L193 149 H232 M20 91 H37 M194 55 H221 M194 166 H228",
    "M223 23 a6 6 0 1 0 0 12 a6 6 0 1 0 0 -12 M180 169 a6 6 0 1 0 0 12 a6 6 0 1 0 0 -12 M29 29 a6 6 0 1 0 0 12 a6 6 0 1 0 0 -12 M81 9 a6 6 0 1 0 0 12 a6 6 0 1 0 0 -12 M13 175 a6 6 0 1 0 0 12 a6 6 0 1 0 0 -12 M232 143 a6 6 0 1 0 0 12 a6 6 0 1 0 0 -12 M89 86 h42 v25 h-42 Z M98 86 v-7 M109 86 v-7 M120 86 v-7 M98 111 v7 M109 111 v7 M120 111 v7",
    "M0 150 H124 L159 123 H264 L301 150 H442 L477 129 H614 L656 153 H800 M0 184 H83 L125 158 H192 L231 184 H392 L432 163 H550 L587 179 H714 L752 154 H800 M159 123 V102 H211 M477 129 V107 H534 M301 150 V175 M656 153 V193 H689 M102 132 h21 M328 172 h33 M631 126 h29",
  ],
}

const TAU = Math.PI * 2

export function mountBackdrop(root: HTMLElement) {
  const name = (root.dataset.scene as SceneName) || "home"
  const palette = scenes[name] ?? scenes.home
  const motif = schoolMotifs[name]?.map((path) => new Path2D(path))
  const canvas = root.querySelector<HTMLCanvasElement>("canvas")
  const button = root.querySelector<HTMLButtonElement>("button")
  if (!canvas || !button) return

  const ctx = canvas.getContext("2d")
  if (!ctx) return

  const reduced = matchMedia("(prefers-reduced-motion: reduce)")
  const storageKey = "clear-backdrop-motion"

  let w = 0
  let h = 0
  let dpr = 1
  let x = 0
  let y = 0
  let targetX = 0
  let targetY = 0
  let clock = 0
  let last = 0
  let frame = 0
  let pointerActive = false
  let lastPointer = 0
  let enabled = !reduced.matches && localStorage.getItem(storageKey) !== "off"

  const pulses: { x: number; y: number; age: number; color: string }[] = []

  // Sabit deterministik nokta kümeleri (yeniden boyutlandırmada güncellenir)
  let nodes: { x: number; y: number; vx: number; vy: number; r: number; color: string; phase: number }[] = []

  const clearColors = [palette.primary, palette.secondary, palette.accent, "#0284c7", "#15803d"]

  function seeded(seed: number) {
    let s = seed
    return () => {
      s = (s * 16807) % 2147483647
      return (s - 1) / 2147483646
    }
  }

  function initNodes() {
    const rand = seeded(name.length * 9173 + 42)
    const count = Math.min(44, Math.max(18, Math.round((w * h) / 36000)))
    nodes = Array.from({ length: count }, (_, i) => ({
      x: rand() * w,
      y: rand() * h,
      vx: (rand() - 0.5) * 14,
      vy: (rand() - 0.5) * 14,
      r: 1.8 + rand() * 2.4,
      color: clearColors[i % clearColors.length],
      phase: rand() * TAU,
    }))
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = window.innerWidth
    h = window.innerHeight
    canvas!.width = Math.round(w * dpr)
    canvas!.height = Math.round(h * dpr)
    canvas!.style.width = `${w}px`
    canvas!.style.height = `${h}px`
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (!pointerActive) {
      x = targetX = w * 0.68
      y = targetY = h * 0.34
    }
    initNodes()
    if (!enabled && motif) drawSchool(motif)
  }

  function drawRing(px: number, py: number, r: number, color: string, alpha: number, width = 1) {
    ctx!.save()
    ctx!.globalAlpha = alpha
    ctx!.strokeStyle = color
    ctx!.lineWidth = width
    ctx!.beginPath()
    ctx!.arc(px, py, Math.max(0.5, r), 0, TAU)
    ctx!.stroke()
    ctx!.restore()
  }

  function drawHome(dt: number) {
    // Sinyal ve gürültü: imleç yaklaştıkça noktalar hizalanır ve ince bağlar kurar
    const radius = Math.min(260, Math.max(150, w * 0.22))
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i]
      n.x += n.vx * dt
      n.y += n.vy * dt
      if (n.x < -20) n.x = w + 20
      if (n.x > w + 20) n.x = -20
      if (n.y < -20) n.y = h + 20
      if (n.y > h + 20) n.y = -20

      const dx = x - n.x
      const dy = y - n.y
      const dist = Math.hypot(dx, dy)
      const near = Math.max(0, 1 - dist / radius)

      // İnce bağlantılar (sadece yakın düğümler arasında)
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j]
        const d = Math.hypot(n.x - m.x, n.y - m.y)
        if (d < 135) {
          const lineAlpha = (1 - d / 135) * (0.045 + near * 0.12)
          ctx!.save()
          ctx!.globalAlpha = lineAlpha
          ctx!.strokeStyle = near > 0.2 ? n.color : "#94a3b8"
          ctx!.lineWidth = 0.85
          ctx!.beginPath()
          ctx!.moveTo(n.x, n.y)
          ctx!.lineTo(m.x, m.y)
          ctx!.stroke()
          ctx!.restore()
        }
      }

      ctx!.save()
      ctx!.globalAlpha = 0.14 + near * 0.42
      ctx!.fillStyle = n.color
      ctx!.beginPath()
      ctx!.arc(n.x, n.y, n.r + near * 1.4, 0, TAU)
      ctx!.fill()
      ctx!.restore()
    }

    drawRing(x, y, 56 + Math.sin(clock * 1.4) * 5, palette.primary, 0.12, 1)
    drawRing(x, y, 92 + Math.cos(clock * 1.1) * 6, palette.secondary, 0.08, 0.85)
  }

  function drawGuide(dt: number) {
    // Doğrulama merceği: sakin nokta ızgarası + imleç çevresinde odaklanan mercek halkası
    const step = 64
    const focusR = 190
    ctx!.save()
    for (let gx = (w % step) / 2; gx < w; gx += step) {
      for (let gy = (h % step) / 2; gy < h; gy += step) {
        const d = Math.hypot(gx - x, gy - y)
        const near = Math.max(0, 1 - d / focusR)
        const wave = Math.sin(clock * 1.3 + (gx + gy) * 0.01) * 0.5 + 0.5
        ctx!.globalAlpha = 0.07 + near * 0.22 + wave * 0.02
        ctx!.fillStyle = near > 0.35 ? palette.primary : "#64748b"
        ctx!.beginPath()
        ctx!.arc(gx, gy, 1.1 + near * 1.6, 0, TAU)
        ctx!.fill()
      }
    }
    ctx!.restore()

    // Mercek nişangâhı
    drawRing(x, y, 66, palette.primary, 0.14, 1)
    drawRing(x, y, 108, palette.secondary, 0.08, 0.85)
    ctx!.save()
    ctx!.globalAlpha = 0.1
    ctx!.strokeStyle = palette.primary
    ctx!.lineWidth = 0.8
    ctx!.beginPath()
    ctx!.moveTo(x - 16, y)
    ctx!.lineTo(x + 16, y)
    ctx!.moveTo(x, y - 16)
    ctx!.lineTo(x, y + 16)
    ctx!.stroke()
    ctx!.restore()

    // Hareketli küçük referans düğümleri
    for (const n of nodes.slice(0, 12)) {
      n.x += n.vx * dt * 0.5
      n.y += n.vy * dt * 0.5
      if (n.x < 0) n.x = w
      if (n.x > w) n.x = 0
      if (n.y < 0) n.y = h
      if (n.y > h) n.y = 0
    }
  }

  function drawProject() {
    // 4 ortak ülke ağı: yumuşak yörüngeler ve birbirine bağlanan 4 ana düğüm
    const anchors = [
      { fx: 0.22, fy: 0.28, color: palette.primary },
      { fx: 0.78, fy: 0.24, color: palette.secondary },
      { fx: 0.18, fy: 0.74, color: "#d97706" },
      { fx: 0.82, fy: 0.72, color: palette.accent },
    ].map((a, i) => ({
      x: a.fx * w + Math.cos(clock * 0.45 + i * 1.6) * 18,
      y: a.fy * h + Math.sin(clock * 0.38 + i * 1.3) * 14,
      color: a.color,
    }))

    for (let i = 0; i < anchors.length; i++) {
      for (let j = i + 1; j < anchors.length; j++) {
        ctx!.save()
        ctx!.globalAlpha = 0.09
        ctx!.strokeStyle = "#475569"
        ctx!.setLineDash([4, 6])
        ctx!.lineWidth = 1
        ctx!.beginPath()
        ctx!.moveTo(anchors[i].x, anchors[i].y)
        ctx!.lineTo(anchors[j].x, anchors[j].y)
        ctx!.stroke()
        ctx!.restore()
      }

      const d = Math.hypot(anchors[i].x - x, anchors[i].y - y)
      const pull = Math.max(0, 1 - d / 360)
      if (pull > 0.02) {
        ctx!.save()
        ctx!.globalAlpha = pull * 0.22
        ctx!.strokeStyle = anchors[i].color
        ctx!.lineWidth = 1
        ctx!.beginPath()
        ctx!.moveTo(anchors[i].x, anchors[i].y)
        ctx!.lineTo(x, y)
        ctx!.stroke()
        ctx!.restore()
      }

      drawRing(anchors[i].x, anchors[i].y, 26 + Math.sin(clock + i) * 4, anchors[i].color, 0.14, 1)
      ctx!.save()
      ctx!.globalAlpha = 0.34
      ctx!.fillStyle = anchors[i].color
      ctx!.beginPath()
      ctx!.arc(anchors[i].x, anchors[i].y, 4, 0, TAU)
      ctx!.fill()
      ctx!.restore()
    }

    drawRing(x, y, 42, palette.primary, 0.1, 1)
  }

  function drawGames() {
    // Akış dalgaları: 3 sakin yatay sinyal eğrisi, imleç yaklaştığında hafifçe bükülür
    const colors = [palette.primary, palette.secondary, palette.accent]
    const bands = [0.24, 0.52, 0.78]
    bands.forEach((ratio, idx) => {
      const baseY = h * ratio
      ctx!.save()
      ctx!.globalAlpha = 0.11
      ctx!.strokeStyle = colors[idx]
      ctx!.lineWidth = 1.25
      ctx!.beginPath()
      for (let px = 0; px <= w; px += 18) {
        const dist = Math.hypot(px - x, baseY - y)
        const influence = Math.max(0, 1 - dist / 240)
        const dy =
          Math.sin(px * 0.008 + clock * (0.9 + idx * 0.25) + idx * 2) * 14 +
          (y - baseY) * influence * 0.22
        if (px === 0) ctx!.moveTo(px, baseY + dy)
        else ctx!.lineTo(px, baseY + dy)
      }
      ctx!.stroke()
      ctx!.restore()
    })
  }

  function drawWord(dt: number) {
    // Sakin kelime parçacıkları ve imleç halkaları
    for (const n of nodes) {
      n.x += Math.cos(clock * 0.3 + n.phase) * 8 * dt
      n.y += Math.sin(clock * 0.25 + n.phase) * 6 * dt
      const d = Math.hypot(n.x - x, n.y - y)
      const near = Math.max(0, 1 - d / 200)
      ctx!.save()
      ctx!.globalAlpha = 0.1 + near * 0.32
      ctx!.strokeStyle = n.color
      ctx!.lineWidth = 1
      ctx!.beginPath()
      ctx!.arc(n.x, n.y, n.r * 2.2 + near * 4, 0, TAU)
      ctx!.stroke()
      ctx!.restore()
    }
    drawRing(x, y, 52, palette.primary, 0.11, 1)
  }

  function drawGallery() {
    // Işık masası: köşe kadraj işaretleri ve imleç vizörü
    const size = 44
    ctx!.save()
    ctx!.globalAlpha = 0.14
    ctx!.strokeStyle = palette.secondary
    ctx!.lineWidth = 1.1
    const c = 12
    ctx!.beginPath()
    ctx!.moveTo(x - size, y - size + c)
    ctx!.lineTo(x - size, y - size)
    ctx!.lineTo(x - size + c, y - size)
    ctx!.moveTo(x + size - c, y - size)
    ctx!.lineTo(x + size, y - size)
    ctx!.lineTo(x + size, y - size + c)
    ctx!.moveTo(x - size, y + size - c)
    ctx!.lineTo(x - size, y + size)
    ctx!.lineTo(x - size + c, y + size)
    ctx!.moveTo(x + size - c, y + size)
    ctx!.lineTo(x + size, y + size)
    ctx!.lineTo(x + size, y + size - c)
    ctx!.stroke()
    ctx!.restore()
  }

  function drawNotFound() {
    // Kırık sinyal: iki dalga, imleç yaklaştıkça hizalanır
    const mid = h * 0.48
    const align = Math.max(0, 1 - Math.abs(y - mid) / 260)
    ctx!.save()
    ctx!.globalAlpha = 0.16
    ctx!.strokeStyle = palette.primary
    ctx!.lineWidth = 1.2
    ctx!.beginPath()
    for (let px = 0; px <= w; px += 12) {
      const gap = Math.abs(px - w * 0.5) < 42 * (1 - align * 0.7)
      const py = mid + Math.sin(px * 0.02 + clock * 2) * (16 - align * 10)
      if (px === 0 || gap) ctx!.moveTo(px, py)
      else ctx!.lineTo(px, py)
    }
    ctx!.stroke()
    ctx!.restore()
    drawRing(x, y, 48, palette.secondary, 0.12, 1)
  }

  function drawSchool(paths: Path2D[]) {
    const scale = Math.min(1.65, Math.max(0.72, w / 965))
    const small = w < 640

    const [detail, subject, horizon] = paths
    ctx!.save()
    ctx!.translate(0, h * (small ? 0.76 : 0.68))
    ctx!.scale(w / 800, Math.min(h / 620, 1.3))
    ctx!.strokeStyle = palette.accent
    ctx!.globalAlpha = small ? 0.12 : 0.19
    ctx!.lineWidth = 1
    ctx!.stroke(horizon)
    ctx!.restore()

    for (const side of [-1, 1]) {
      const cx = w * (side === -1 ? 0.11 : 0.89)
      const cy = h * (side === -1 ? 0.36 : 0.67)
      const near = Math.max(0, 1 - Math.hypot(cx - x, cy - y) / 330)
      const drift = enabled ? Math.sin(clock * 0.55 + side) * 9 : 0

      ctx!.save()
      ctx!.translate(cx, cy + drift)
      ctx!.scale(scale * side, scale)
      ctx!.translate(-120, -100)
      ctx!.lineWidth = 1.4
      ctx!.lineCap = "round"
      ctx!.lineJoin = "round"
      const layers = [detail, subject]
      layers.forEach((path, index) => {
        ctx!.strokeStyle = index === 0 ? palette.secondary : palette.primary
        ctx!.globalAlpha = (small ? 0.13 : 0.29) + (enabled ? near * 0.18 : 0)
        ctx!.stroke(path)
      })
      ctx!.restore()
    }
  }

  function drawPulses(dt: number) {
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i]
      p.age += dt
      if (p.age > 1.35) {
        pulses.splice(i, 1)
        continue
      }
      const k = p.age / 1.35
      drawRing(p.x, p.y, 12 + k * 140, p.color, (1 - k) * 0.24, 1.2)
    }
  }

  function render(now: number) {
    if (!enabled) return
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016
    last = now
    clock += dt

    // Boşta sakin, sürekli hareket
    if (!pointerActive || now - lastPointer > 3500) {
      targetX = w * (0.5 + Math.cos(clock * 0.24) * 0.24)
      targetY = h * (0.42 + Math.sin(clock * 0.31) * 0.18)
    }

    const ease = 1 - Math.exp(-dt * 5.5)
    x += (targetX - x) * ease
    y += (targetY - y) * ease

    ctx!.clearRect(0, 0, w, h)

    if (motif) drawSchool(motif)
    else if (name === "home") drawHome(dt)
    else if (name === "guide") drawGuide(dt)
    else if (name === "project") drawProject()
    else if (name === "games") drawGames()
    else if (name === "word") drawWord(dt)
    else if (name === "gallery") drawGallery()
    else drawNotFound()

    drawPulses(dt)
    frame = requestAnimationFrame(render)
  }

  function syncButton() {
    button!.setAttribute("aria-pressed", String(enabled))
    button!.textContent = enabled ? "Motion on" : "Motion off"
    root.dataset.motion = enabled ? "on" : "off"
  }

  function start() {
    cancelAnimationFrame(frame)
    last = 0
    if (enabled) {
      frame = requestAnimationFrame(render)
    } else {
      ctx!.clearRect(0, 0, w, h)
      if (motif) drawSchool(motif)
    }
    syncButton()
  }

  function onPointerMove(e: PointerEvent) {
    targetX = e.clientX
    targetY = e.clientY
    pointerActive = true
    lastPointer = performance.now()
  }

  function onPointerDown(e: PointerEvent) {
    if (!enabled) return
    targetX = e.clientX
    targetY = e.clientY
    pointerActive = true
    lastPointer = performance.now()
    pulses.push({
      x: e.clientX,
      y: e.clientY,
      age: 0,
      color: clearColors[pulses.length % clearColors.length],
    })
  }

  button.addEventListener("click", () => {
    enabled = !enabled
    localStorage.setItem(storageKey, enabled ? "on" : "off")
    start()
  })

  reduced.addEventListener("change", () => {
    if (reduced.matches) {
      enabled = false
      start()
    }
  })

  window.addEventListener("resize", resize, { passive: true })
  window.addEventListener("pointermove", onPointerMove, { passive: true })
  window.addEventListener("pointerdown", onPointerDown, { passive: true })

  resize()
  start()
}
