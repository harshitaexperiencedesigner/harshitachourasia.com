"use client"
// Text stagger per line animation, editable text, BDO Grotesk font (simulated with sans-serif), variable setting
import { useEffect, useMemo, useState, startTransition, type CSSProperties, useRef, useLayoutEffect } from "react"
import { motion, useAnimationControls, useInView } from "framer-motion"
import React from "react"

interface TextStaggerProps {
  text: string
  delay: number
  duration: number
  font: any
  color: string
  variable: boolean // Only as a control to fulfill the 'variable' option
  trigger: "inView" | "hover" | "click"
  style?: CSSProperties
  halfOpacity: boolean // Toggle for half opacity effect
  accentFont?: string
  accentColor?: string
  accentScale?: number
}

/**
 * Staggered text per line with editable text, BDO Grotesk (sans-serif), and variable toggle
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function TextStagger(props: TextStaggerProps) {
  const { text: rawText = "", delay, duration, font, color, variable, style, trigger = "inView", halfOpacity = false, accentFont = "Betania Patmos GDL", accentColor = "rgba(232, 240, 247, 0.55)", accentScale = 1 } = props
  // *word* marks an accent run (script font, muted colour) like the hero headline
  const { text, mask } = useMemo(() => {
    let out = "", m: boolean[] = [], on = false
    for (const ch of rawText || "") { if (ch === "*") { on = !on; continue } out += ch; m.push(on) }
    return { text: out, mask: m }
  }, [rawText])
  const renderLine = (line: string, start: number) => {
    const segs: { t: string; a: boolean }[] = []
    for (let k = 0; k < line.length; k++) { const a = !!mask[start + k]; const last = segs[segs.length - 1]; if (last && last.a === a) last.t += line[k]; else segs.push({ t: line[k], a }) }
    return segs.map((sg, j) => sg.a
      ? <span key={j} className="accent" style={{ fontFamily: "'" + accentFont + "', cursive", color: accentColor, fontWeight: 400, fontVariationSettings: "normal", fontSize: accentScale !== 1 ? "calc(1em * " + accentScale + ")" : undefined, letterSpacing: "0" }}>{sg.t}</span>
      : <React.Fragment key={j}>{sg.t}</React.Fragment>)
  }
  const [hasAnimated, setHasAnimated] = useState(false)
  const [clicked, setClicked] = useState(false)
  const isStatic = false
  const [wrappedLines, setWrappedLines] = useState<string[]>([])
  const measureRef = useRef<HTMLDivElement | null>(null)
  const controls = useAnimationControls()
  // Use useRef, not useState for a DOM ref
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const inView = useInView(containerRef)

  // Measure actual rendered lines including auto-wrap
  useLayoutEffect(() => {
    if (!measureRef.current || typeof window === "undefined") return

    const measureLines = () => {
      const element = measureRef.current
      if (!element) return
      if (containerRef.current && containerRef.current.clientWidth) element.style.width = containerRef.current.clientWidth + "px"
      const fullText = text || ""
      // map every character to its text node so accent spans are measured in their real font
      const map: { node: Text; off: number }[] = []
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
      let tn: Node | null
      while ((tn = walker.nextNode())) { const t = tn as Text; for (let k = 0; k < t.data.length; k++) map.push({ node: t, off: k }) }
      if (!map.length) return
      const range = document.createRange()
      const lines: string[] = []
      let currentLine = ""
      let lastTop = -1
      for (let i = 0; i < fullText.length && i < map.length; i++) {
        const ch = fullText[i]
        if (ch === "\n") { lines.push(currentLine); currentLine = ""; lastTop = -1; continue }
        range.setStart(map[i].node, map[i].off)
        range.setEnd(map[i].node, map[i].off + 1)
        const rects = range.getClientRects()
        const rect = rects[rects.length - 1] || range.getBoundingClientRect()
        if (lastTop === -1) lastTop = rect.top
        if (rect.top > lastTop + 4 && ch !== " ") { lines.push(currentLine.replace(/ +$/, "")); currentLine = ch; lastTop = rect.top }
        else if (rect.top > lastTop + 4) { lastTop = rect.top }
        else currentLine += ch
      }
      lines.push(currentLine)
      // keep mask offsets aligned: store start index of each line
      setWrappedLines(lines.length > 0 ? lines : [fullText])
    }

    measureLines()
    try { (document as any).fonts?.ready?.then(measureLines); (document as any).fonts?.addEventListener?.("loadingdone", measureLines) } catch (e) {}
    window.addEventListener("resize", measureLines)
    return () => window.removeEventListener("resize", measureLines)
  }, [text, mask, font, style, accentFont, accentScale])

  // Determine whether to fire animation trigger
  const shouldAnimate = useMemo(() => {
    if (isStatic) return false
    if (trigger === "inView") return inView
    if (trigger === "hover") return hasAnimated
    if (trigger === "click") return clicked
    return false
  }, [isStatic, inView, hasAnimated, clicked, trigger])

  useEffect(() => {
    if (!isStatic && shouldAnimate) {
      if (!hasAnimated) {
        controls.start(i => ({ y: 0, transition: { delay: i * delay, duration, ease: [0.44, 0, 0.34, 0.98] } }))
        setHasAnimated(true)
      }
    }
  }, [controls, delay, duration, isStatic, hasAnimated, shouldAnimate])

  // Simulate BDO Grotesk with sans-serif; for real, user must select it on font control if installed
  const fontFamily = (font && font.fontFamily) || "var(--font-sans)"

  // Event handlers for hover/click triggers
  const handleMouseEnter = () => {
    if (trigger === "hover" && !hasAnimated) startTransition(() => setHasAnimated(true))
  }
  const handleClick = () => {
    if (trigger === "click" && !clicked) startTransition(() => setClicked(true))
  }

  const lineStarts: number[] = []
  { let pos = 0; for (const l of wrappedLines) { const at = text.indexOf(l, pos); const st = at >= 0 ? at : pos; lineStarts.push(st); pos = st + l.length } }

  return (
    <>
      {/* Hidden measurement element */}
      <div
        ref={measureRef}
        style={{
          position: "absolute",
          visibility: "hidden",
          pointerEvents: "none",
          whiteSpace: "pre-wrap",
          ...font,
          fontFamily,
          fontVariationSettings: variable ? '"wght" 700' : '"wght" 500',
          fontWeight: variable ? 700 : 500,
          width: containerRef.current ? containerRef.current.clientWidth + "px" : (style?.width || "100%"),
        }}
        aria-hidden="true"
      >
        {renderLine(text, 0)}
      </div>

      {/* Visible animated element */}
      <div
        ref={containerRef}
        style={{ 
          ...style, 
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          color, 
          ...font, 
          fontFamily 
        }}
        onMouseEnter={trigger === "hover" ? handleMouseEnter : undefined}
        onClick={trigger === "click" ? handleClick : undefined}
      >
        {wrappedLines.map((line, i) => {
          // Calculate cumulative character count up to this line
          const charCountBeforeLine = lineStarts[i] ?? 0
          const totalChars = text.length
          const halfPoint = totalChars / 2
          
          // Determine if this line is in the second half
          const lineOpacity = halfOpacity && charCountBeforeLine >= halfPoint ? 0.5 : 1
          
          return (
          <span
            key={i}
            style={{
              display: "block",
              overflow: "hidden",
              width: "100%",
              marginBottom: 0,
              lineHeight: font.lineHeight || 1.2,
            }}
          >
            <motion.span
              custom={i}
              initial={isStatic ? { y: 0 } : { y: 70 }}
              animate={isStatic ? undefined : controls}
              style={{
                display: "inline-block",
                whiteSpace: "pre-wrap",
                ...font,
                fontFamily,
                color,
                opacity: lineOpacity,
                fontVariationSettings: variable ? '"wght" 700' : '"wght" 500',
                fontWeight: variable ? 700 : 500,
                WebkitClipPath: "inset(0 0 0 0)",
                clipPath: "inset(0 0 0 0)",
                willChange: "transform",
                lineHeight: font.lineHeight || 1.2,
              }}
            >
              {line ? renderLine(line, charCountBeforeLine) : " "}
            </motion.span>
          </span>
        )})}
      </div>
    </>
  )
}
