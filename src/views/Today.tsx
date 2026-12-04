import { useMemo, useState } from 'react'
import { ExerciseInfo } from '../components/ExerciseInfo'
import { PracticeGuide } from '../components/MomentGuide'
import { EXERCISE_BY_ID } from '../data/exercises'
import { MOMENT_BY_ID } from '../data/schedule'
import { setExerciseStatus, toggleDone, toggleLecture } from '../logic/actions'
import { LECTURES } from '../data/lectures'
import { addDays, diffDays, formatLong, todayISO } from '../logic/dates'
import { buildDayPlan, type PlanItem } from '../logic/planner'
import { useStore } from '../state/store'
import { useRoute, go } from '../state/router'
import { fmtMin, ProgressBar, RichInline } from '../components/ui'
import { ExerciseProgress, ExerciseRow, StatusSegment, groupByChapter } from '../components/ExerciseRow'

function Countdown({ label, date, confirmed }: { label: string; date: string; confirmed: boolean }) {
  const { today } = useStore()
  const d = diffDays(today, date)
  return (
    <a className="countdown" href="#/installningar">
      <span className="cd-num">{d < 0 ? '✓' : d}</span>
      <span className="cd-label">
        {d === 0 ? `${label} idag!` : d < 0 ? `${label} klar` : `dagar till ${label}`}
        {!confirmed && d >= 0 && <span className="cd-warn"> · antaget datum</span>}
      </span>
    </a>
  )
}

export function TodayView() {
  const { progress, update, today } = useStore()
  const route = useRoute()
  const date = route.query.get('dag') ?? today
  const plan = useMemo(() => buildDayPlan(date, progress), [date, progress])
  const [openEx, setOpenEx] = useState<string | null>(null)
  const s = progress.settings

  const all = plan.blocks.flatMap((b) => b.items)
  const doneMin = all.filter((i) => i.done).reduce((a, i) => a + i.minutes, 0)
  const isToday = date === today

  const setDay = (d: string) => go(d === today ? '/idag' : `/idag?dag=${d}`)

  return (
    <div className="page today">
      <div className="countdowns">
        <Countdown label="Dugga 2" date={s.dugga2Date} confirmed={s.dugga2Confirmed} />
        <Countdown label="tentan" date={s.examDate} confirmed={s.examConfirmed} />
      </div>

      {diffDays(today, s.dugga2Date) >= 0 && diffDays(today, s.dugga2Date) <= 14 && (
        <a className="d2-banner" href="#/dugga2">
          <span className="d2-banner-icon" aria-hidden>🎯</span>
          <span>
            <strong>Dugga 2 om {diffDays(today, s.dugga2Date)} dagar</strong>
            <span className="d2-banner-sub">F10–F13: bokuppgifter, tentauppgifter och mini-dugga på ett ställe</span>
          </span>
          <span aria-hidden>›</span>
        </a>
      )}

      <div className="day-nav">
        <button className="icon-btn" onClick={() => setDay(addDays(date, -1))} aria-label="Föregående dag">‹</button>
        <div className="day-nav-title">
          <div className="day-date">{isToday ? 'Idag, ' : ''}{formatLong(date)}</div>
          {!isToday && <button className="link-btn" onClick={() => setDay(today)}>Till idag</button>}
        </div>
        <button className="icon-btn" onClick={() => setDay(addDays(date, 1))} aria-label="Nästa dag">›</button>
      </div>

      <h1 className="day-title">{plan.title}</h1>
      {plan.note && <p className="muted small">{plan.note}</p>}
      {(!s.dugga2Confirmed || !s.examConfirmed) && isToday && (
        <p className="banner warn small">Datum för {[!s.dugga2Confirmed && 'Dugga 2', !s.examConfirmed && 'tentan'].filter(Boolean).join(' och ')} är antagna. <a href="#/installningar">Bekräfta eller ändra</a>.</p>
      )}

      {all.length > 0 && (
        <div className="card summary">
          <div className="row between">
            <span>
              <strong>{fmtMin(doneMin)}</strong> av {fmtMin(plan.totalMin)}
            </span>
            <span className="muted small">max {fmtMin(plan.budgetMin)}</span>
          </div>
          <ProgressBar value={doneMin} max={Math.max(1, plan.totalMin)} tone="ok" />
          <label className="toggle">
            <input type="checkbox" checked={plan.lessTime} onChange={(e) => update((p) => ({ ...p, lessTime: { ...p.lessTime, [date]: e.target.checked } }))} />
            Jag har mindre tid idag (45 min)
          </label>
          {plan.behind > 0 && <p className="small warn-text">Du ligger {plan.behind} övningar efter. Passet har planerats om: ikapp först, repetitionen skjuts upp vid behov, nytt stoff ligger kvar.</p>}
          {plan.repetitionPostponed && <p className="small muted">Repetitionen förskjuts idag för att passet inte ska bli för långt.</p>}
        </div>
      )}

      {plan.kind === 'free' && <div className="card center"><p className="big">🎄 Ledigt!</p><p className="muted">Vila är också en del av planen.</p></div>}
      {plan.kind === 'before' && <div className="card"><p>Studieplanen börjar måndag 23/11. Bläddra framåt med pilen.</p></div>}
      {plan.kind === 'after' && <div className="card center"><p className="big">🎉</p><p>Tentan är gjord. Glöm inte att fylla i resultatet!</p></div>}

      {plan.blocks.map((b) => (
        <section key={b.id + b.title} className={`card block ${b.tone ?? ''}`}>
          <div className="block-head">
            <h2>{b.title}</h2>
            <span className="muted small">{fmtMin(b.items.reduce((a, i) => a + i.minutes, 0))}</span>
          </div>
          {b.note && <p className="small muted">{b.note}</p>}
          {b.id === 'rep' && b.items.some((i) => !i.done) && (
            <button className="btn primary small-btn" onClick={() => go(`/repetition?keys=${encodeURIComponent(b.items.filter((i) => !i.done).map((i) => i.srsKey).join(','))}`)}>
              Starta repetition ({b.items.filter((i) => !i.done).length})
            </button>
          )}
          {b.id === 'ovningar' &&
            [...new Set(b.items.map((i) => EXERCISE_BY_ID[i.exerciseId ?? '']?.momentId).filter(Boolean))].map((mid) => <PracticeGuide key={mid} momentId={mid!} />)}
          {(() => {
            const exItems = b.items.filter((i) => i.exerciseId && (i.kind === 'exercise' || i.kind === 'demo'))
            const other = b.items.filter((i) => !exItems.includes(i))
            const done = exItems.filter((i) => progress.exercises[i.exerciseId!]).length
            const left = exItems.filter((i) => !progress.exercises[i.exerciseId!]).reduce((a, i) => a + i.minutes, 0)
            return (
              <>
                {other.length > 0 && (
                  <ul className="checklist">
                    {other.map((it) => (
                      <PlanRow key={it.id} it={it} date={date} />
                    ))}
                  </ul>
                )}
                {exItems.length > 0 && (
                  <>
                    {exItems.length >= 3 && <ExerciseProgress done={done} total={exItems.length} minutesLeft={left} />}
                    {(exItems.length >= 6 ? groupByChapter(exItems, (i) => i.exerciseId!) : [['', exItems] as [string, PlanItem[]]]).map(([ch, items]) => (
                      <div key={ch || 'all'} className="exgroup">
                        {ch && (
                          <div className="exgroup-head">
                            <span>{ch}</span>
                            <span>{items.filter((i) => progress.exercises[i.exerciseId!]).length}/{items.length}</span>
                          </div>
                        )}
                        <ul className="exlist">
                          {items.map((it) => (
                            <ExerciseRow key={it.id} id={it.exerciseId!} level={it.level} minutes={it.minutes} />
                          ))}
                        </ul>
                      </div>
                    ))}
                  </>
                )}
              </>
            )
          })()}
        </section>
      ))}
    </div>
  )

  function PlanRow({ it, date }: { it: PlanItem; date: string }) {
    const t = today ?? todayISO()
    if (it.kind === 'lecture' && it.momentId) {
      const mid = it.momentId
      const hasNotes = !!LECTURES[mid]
      return (
        <li className={`lecrow ${it.done ? 'done' : ''}`}>
          <a className="lecrow-main" href={it.link}>
            <span className="lecrow-icon" aria-hidden>{it.done ? '✓' : '📓'}</span>
            <span className="lecrow-text">
              <span className="lecrow-title">{it.label}</span>
              <span className="lecrow-sub">
                {it.minutes > 0 ? `≈ ${fmtMin(it.minutes)} · ` : ''}
                {MOMENT_BY_ID[mid]?.kind === 'Ö' ? 'lösta exempel + demo-uppgifter' : hasNotes ? 'anteckningar, lärarens exempel, kontrollfrågor' : 'sammanfattning + lösta exempel'}
              </span>
            </span>
            <span className="lecrow-open">Öppna ›</span>
          </a>
          <button type="button" className={`ss ss-ok ${it.done ? 'on' : ''}`} title={it.done ? 'Genomgången' : 'Markera som genomgången'} aria-label="Markera som genomgången" aria-pressed={it.done} onClick={() => update((p) => toggleLecture(p, mid, date))}>
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" aria-hidden><path d="M5 12.5l4.2 4.2L19 7" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </li>
      )
    }
    if (it.kind === 'info' && it.exerciseId) {
      const ex = it.exerciseId!
      const st = progress.exercises[ex]
      const mom = MOMENT_BY_ID[EXERCISE_BY_ID[ex]?.momentId]
      const open = openEx === ex
      return (
        <li className={`ci ci-ex ${st ? 'done' : ''}`}>
          <div className="ci-row">
            <button type="button" className="ci-label link-btn ci-toggle" onClick={() => setOpenEx(open ? null : ex)} aria-expanded={open}>
              {open ? '▾' : '▸'} {it.label}
              {mom && <span className="muted small"> · {mom.id}</span>}
            </button>
            <StatusSegment value={st?.status} onChange={(s) => update((p) => setExerciseStatus(p, ex, s, t))} />
          </div>
          {open && <ExerciseInfo id={ex} />}
        </li>
      )
    }
    if (it.kind === 'problem') {
      return (
        <li className={`ci ${it.done ? 'done' : ''}`}>
          <a className="ci-label" href={`#/uppgift/${it.problemId}`}>
            {it.done ? '✓ ' : ''}{it.label} →
          </a>
          <span className="muted small">{it.minutes}′</span>
        </li>
      )
    }
    if (it.kind === 'review') {
      return (
        <li className={`ci ${it.done ? 'done' : ''}`}>
          <span className="ci-label">{it.done ? '✓ ' : ''}{it.label}</span>
          <span className="muted small">{it.minutes}′</span>
        </li>
      )
    }
    const hasLink = !!it.link
    return (
      <li className={`ci ${it.done ? 'done' : ''}`}>
        <label className="ci-label check">
          <input type="checkbox" checked={it.done} onChange={() => update((p) => toggleDone(p, date, it.id))} />
          <RichInline text={it.label} />
        </label>
        <span className="ci-right">
          {it.minutes > 0 && <span className="muted small">{fmtMin(it.minutes)}</span>}
          {hasLink && <a className="btn small-btn" href={it.link}>Öppna</a>}
        </span>
      </li>
    )
  }
}
