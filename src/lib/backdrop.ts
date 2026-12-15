export type SceneName = "home" | "guide" | "project" | "games" | "word" | "gallery" | "notfound"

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

const TAU = Math.PI * 2

export function mountBackdrop(root: HTMLElement) {
  const name = (root.dataset.scene as SceneName) || "home"
  const palette = scenes[name] ?? scenes.home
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

    if (name === "home") drawHome(dt)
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
