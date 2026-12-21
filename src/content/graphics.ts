// Small, clean case-study graphics drawn in code (styles: "case-study graphics" in globals.css).
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

export const stats = (items: { n: string; l: string }[], cols = items.length) =>
  `<div class="viz-stats" style="--cols:${cols}">${items.map((i) => `<div><span class="n">${esc(i.n)}</span><span class="l">${esc(i.l)}</span></div>`).join("")}</div>`

export const chain = (items: string[], title?: string) =>
  `${title ? `<p class="viz-title">${esc(title)}</p>` : ""}<div class="viz-chain">${items.map((i) => `<span>${esc(i)}</span>`).join("<i>→</i>")}</div>`

export const steps = (items: { t: string; d?: string }[]) =>
  `<ol class="viz-steps">${items.map((i, k) => `<li><b>${String(k + 1).padStart(2, "0")}</b><span class="t">${esc(i.t)}</span>${i.d ? `<span class="l">${esc(i.d)}</span>` : ""}</li>`).join("")}</ol>`

export const tiles = (items: { t: string; d: string; k?: string }[], cols = 2) =>
  `<div class="viz-tiles" style="--cols:${cols}">${items.map((i) => `<div>${i.k ? `<span class="k">${esc(i.k)}</span>` : ""}<span class="t">${esc(i.t)}</span><span class="l">${esc(i.d)}</span></div>`).join("")}</div>`

export const columns = (cols: { t: string; items: string[] }[]) =>
  `<div class="viz-cols" style="--cols:${cols.length}">${cols.map((c) => `<div><span class="t">${esc(c.t)}</span><ul>${c.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>`

export const table = (head: string[], rows: string[][]) =>
  `<div class="viz-table-wrap"><table class="viz-table"><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`

export const chips = (items: string[], title?: string) =>
  `${title ? `<p class="viz-title">${esc(title)}</p>` : ""}<div class="viz-chain">${items.map((i) => `<span>${esc(i)}</span>`).join("")}</div>`

export const quotes = (items: string[], title?: string) =>
  `${title ? `<p class="viz-title">${esc(title)}</p>` : ""}<div class="viz-quotes">${items.map((q) => `<span>“${esc(q)}”</span>`).join("")}</div>`

export const statement = (text: string, label?: string) =>
  `<div class="viz-statement">${label ? `<span class="k">${esc(label)}</span>` : ""}<p>${esc(text)}</p></div>`

export const tree = (root: string, kids: { t: string; d: string }[]) =>
  `<div class="viz-tree"><span class="root">${esc(root)}</span><div class="branches" style="--cols:${kids.length}">${kids.map((k) => `<div><span class="t">${esc(k.t)}</span><span class="l">${esc(k.d)}</span></div>`).join("")}</div></div>`

export const timeline = (items: string[], note?: string) =>
  `<div class="viz-timeline" style="--cols:${items.length}">${items.map((i) => `<div><i></i><span>${esc(i)}</span></div>`).join("")}</div>${note ? `<p class="viz-note">${esc(note)}</p>` : ""}`

export const senses = (on: string[], all = ["Sight", "Hearing", "Touch", "Taste", "Smell"]) =>
  `<div class="viz-senses">${all.map((s) => `<span class="${on.includes(s) ? "on" : ""}">${esc(s)}</span>`).join("")}</div>`

export const swatches = (items: { name: string; hex: string; role: string }[]) =>
  `<div class="viz-swatches">${items.map((i) => `<div><span class="sw" style="background:${i.hex}"></span><span class="t">${esc(i.name)}</span><span class="l">${esc(i.hex)} · ${esc(i.role)}</span></div>`).join("")}</div>`

export const join = (...parts: string[]) => parts.join('<div class="viz-gap"></div>')
