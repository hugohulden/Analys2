import katex from 'katex'
import { memo, useState, type ReactNode } from 'react'
import type { ExerciseStatus, Figure as Fig } from '../data/types'

const cache = new Map<string, string>()

function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function inlineMarkup(s: string) {
  return escapeHtml(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*(?!\s)(.+?)\*(?=[\s).,:;!?]|$)/g, '$1<em>$2</em>')
    .replace(/\n/g, '<br/>')
    .replace(/(^|<br\/>)- /g, '$1• ')
}

/** Rader som börjar med | blir en tabell (första raden rubrik om den inte är tom, |---| hoppas över). */
function markupWithTables(para: string): string {
  const lines = para.split('\n')
  const out: string[] = []
  let i = 0
  while (i < lines.length) {
    if (!lines[i].trim().startsWith('|')) {
      const start = i
      while (i < lines.length && !lines[i].trim().startsWith('|')) i++
      out.push(inlineMarkup(lines.slice(start, i).join('\n')))
      continue
    }
    const rows: string[][] = []
    while (i < lines.length && lines[i].trim().startsWith('|')) {
      const cells = lines[i].trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim())
      if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells)
      i++
    }
    const head = rows[0] && rows[0].some((c) => c) ? rows.shift() : (rows.shift(), undefined)
    const tr = (cells: string[], tag: string) => `<tr>${cells.map((c) => `<${tag}>${inlineMarkup(c)}</${tag}>`).join('')}</tr>`
    out.push(`<table class="rtable">${head ? `<thead>${tr(head, 'th')}</thead>` : ''}<tbody>${rows.map((r) => tr(r, 'td')).join('')}</tbody></table>`)
  }
  return out.join('<br/>').replace(/<br\/><table/g, '<table').replace(/<\/table><br\/>/g, '</table>')
}

/** Markdown-light med KaTeX: stycken, **fet**, *kursiv*, $inline$ och $$display$$. */
export function renderRich(text: string): string {
  const hit = cache.get(text)
  if (hit) return hit
  const paras = text.split(/\n\s*\n/)
  const html = paras
    .map((para) => {
      // Formler byts mot platshållare först, så att **fet text med $x$** fungerar.
      const math: string[] = []
      const masked = para.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (_, d: string | undefined, i: string | undefined) => {
        const display = d !== undefined
        math.push(katex.renderToString(display ? d : i!, { displayMode: display, throwOnError: false, strict: 'ignore' }))
        return `\u0000${math.length - 1}\u0000`
      })
      const out = markupWithTables(masked).replace(/\u0000(\d+)\u0000/g, (_, n: string) => math[Number(n)])
      return `<div class="para">${out}</div>`
    })
    .join('')
  cache.set(text, html)
  return html
}

export const Rich = memo(function Rich({ text, className }: { text: string; className?: string }) {
  return <div className={`rich ${className ?? ''}`} dangerouslySetInnerHTML={{ __html: renderRich(text) }} />
})

export const RichInline = memo(function RichInline({ text }: { text: string }) {
  const html = renderRich(text).replace(/^<div class="para">/, '').replace(/<\/div>$/, '')
  return <span className="rich-inline" dangerouslySetInnerHTML={{ __html: html }} />
})

export function Figure({ fig }: { fig: Fig }) {
  return (
    <figure className="figure">
      <img src={`${import.meta.env.BASE_URL}${fig.src}`} alt={fig.alt} loading="lazy" />
      <figcaption>
        {fig.alt}
        {fig.note && <span className="warn-text"> · {fig.note}</span>}
      </figcaption>
    </figure>
  )
}

export function ProgressBar({ value, max = 1, label, tone }: { value: number; max?: number; label?: string; tone?: 'ok' | 'warn' | 'bad' }) {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0
  const t = tone ?? (pct >= 70 ? 'ok' : pct >= 35 ? 'warn' : 'bad')
  return (
    <div className="pbar" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className={`pbar-fill ${t}`} style={{ width: `${pct}%` }} />
    </div>
  )
}

export const STATUS_ICON: Record<ExerciseStatus, string> = { ok: '✅', help: '🟡', fail: '❌' }
export const STATUS_TEXT: Record<ExerciseStatus, string> = { ok: 'Klarade själv', help: 'Klarade med hjälp', fail: 'Fattar inte' }

export function Collapsible({ title, children, defaultOpen = false, right }: { title: ReactNode; children: ReactNode; defaultOpen?: boolean; right?: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <section className={`collapsible ${open ? 'open' : ''}`}>
      <button type="button" className="collapsible-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="chev">{open ? '▾' : '▸'}</span>
        <span className="collapsible-title">{title}</span>
        {right && <span className="collapsible-right">{right}</span>}
      </button>
      {open && <div className="collapsible-body">{children}</div>}
    </section>
  )
}

export function Tabs<T extends string>({ value, options, onChange }: { value: T; options: { id: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div className="tabs" role="tablist">
      {options.map((o) => (
        <button key={o.id} role="tab" aria-selected={value === o.id} className={value === o.id ? 'on' : ''} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Pill({ children, tone }: { children: ReactNode; tone?: 'warn' | 'ok' | 'bad' | 'info' }) {
  return <span className={`pill ${tone ?? ''}`}>{children}</span>
}

export function fmtMin(min: number): string {
  if (min < 60) return `${min} min`
  const h = Math.floor(min / 60)
  const m = min % 60
  return m ? `${h} h ${m} min` : `${h} h`
}

export function pct(x: number) {
  return `${Math.round(x * 100)} %`
}
