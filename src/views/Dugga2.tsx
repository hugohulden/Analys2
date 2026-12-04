import { useMemo, useState } from 'react'
import { ExerciseProgress, ExerciseRow } from '../components/ExerciseRow'
import { Collapsible, Rich, RichInline } from '../components/ui'
import { EXERCISE_BY_ID, momentExercises } from '../data/exercises'
import { LECTURES } from '../data/lectures'
import { PROBLEM_BY_ID, problemTitle } from '../data/problems'
import { MOMENT_BY_ID } from '../data/schedule'
import { toggleLecture } from '../logic/actions'
import { diffDays, formatLong } from '../logic/dates'
import { computeMastery } from '../logic/mastery'
import { newMiniSim } from '../logic/sims'
import { go } from '../state/router'
import { useStore } from '../state/store'

/** Föreläsningarna som ingår i Dugga 2 (enligt läraren: F10–F13). */
export const DUGGA2_LECTURES = ['F10', 'F11', 'F12', 'F13'] as const
const DEMO_SESSIONS = ['Ö7', 'Ö8', 'Ö9']
const MIN_G = 8
const MIN_H = 12

const TOPIC: Record<string, string> = {
  F10: 'Linjära DE ordning 1 med integrerande faktor',
  F11: 'Separabla differentialekvationer',
  F12: 'Tillämpningar av DE + komplexa tal: räkna, konjugat, belopp',
  F13: 'Komplexa tal på polär form, de Moivre och Euler',
}

/** Tenta- och variantuppgifter som passar Dugga 2 (inga z²/z³-ekvationer från F14). */
const PROBLEM_GROUPS: { title: string; ids: string[] }[] = [
  { title: 'Differentialekvationer ordning 1 (F10–F12)', ids: ['ht24-7a', 'ht24-7b', 'ht24-7c', 'ht25-7a', 'ht25-7b', 'ht25-7c', 'om-7', 'v7-a', 'v7-b', 'v7-c', 'v7-d', 'v7-e'] },
  { title: 'Komplexa tal: räkna och rita (F12)', ids: ['ht24-1a', 'ht25-1a', 'om-1a', 'v1-a', 'v1-d', 'ht24-4a', 'ht25-2b', 'om-2a', 'v2-c'] },
  { title: 'Komplexa tal: polär form, de Moivre, Euler (F13)', ids: ['ht24-1b', 'ht25-1b', 'om-1b', 'v1-b', 'v1-c', 'v1-e', 'v1-f', 'v1-g'] },
]

const base = (id: string) => id.replace(/[a-z]$/, '')

export function Dugga2View() {
  const { progress, update, today } = useStore()
  const [showQuiz, setShowQuiz] = useState<Record<string, boolean>>({})
  const s = progress.settings
  const days = diffDays(today, s.dugga2Date)

  const data = useMemo(() => {
    const seen = new Set<string>()
    // Vilka uppgifter visades på Ö-passen (Ö7–Ö9)? Deluppgift matchar hel uppgift och tvärtom.
    const demo = new Map<string, string>()
    for (const sid of DEMO_SESSIONS) {
      const e = momentExercises(MOMENT_BY_ID[sid])
      for (const id of [...e.demoG, ...e.demoHigher]) if (!demo.has(id)) demo.set(id, sid)
    }
    const demoOf = (id: string) => demo.get(id) ?? (base(id) !== id ? demo.get(base(id)) : [...demo].find(([d]) => base(d) === id)?.[1])
    return DUGGA2_LECTURES.map((lid) => {
      const e = momentExercises(MOMENT_BY_ID[lid])
      const g = e.g.filter((id) => !seen.has(id))
      g.forEach((id) => seen.add(id))
      const higher = e.higher.filter((id) => !seen.has(id))
      higher.forEach((id) => seen.add(id))
      return { lid, g, higher }
    }).map((x) => ({ ...x, demoOf }))
  }, [])

  const isDone = (id: string) => !!progress.exercises[id]
  const allG = data.flatMap((d) => d.g)
  const doneG = allG.filter(isDone).length
  const leftG = allG.length - doneG
  const perDay = days > 0 ? Math.ceil(leftG / days) : leftG
  const lecturesRead = DUGGA2_LECTURES.filter((l) => progress.lecturesDone[l]).length
  const problemIds = PROBLEM_GROUPS.flatMap((g) => g.ids).filter((id) => PROBLEM_BY_ID[id])
  const problemsTried = problemIds.filter((id) => progress.problems[id]?.length).length

  const startMini = () => {
    update((p) => {
      const p2 = { ...p, settings: { ...p.settings, dugga2Moments: [...DUGGA2_LECTURES] } }
      return { ...p, sims: [...p.sims, newMiniSim(p2, computeMastery(p, today), 'dugga2')] }
    })
    go('/simulering')
  }

  return (
    <div className="page dugga2">
      <section className="d2-hero">
        <div className="d2-hero-top">
          <div>
            <div className="d2-kicker">Fokus nu</div>
            <h1>Dugga 2</h1>
            <p className="d2-scope">Föreläsning 10–13: differentialekvationer ordning 1 och komplexa tal</p>
          </div>
          <a className="d2-days" href="#/installningar" title="Ändra datum i Inställningar">
            <span className="d2-days-num">{days < 0 ? '✓' : days}</span>
            <span className="d2-days-label">{days === 0 ? 'idag!' : days < 0 ? 'klar' : days === 1 ? 'dag kvar' : 'dagar kvar'}</span>
          </a>
        </div>
        <p className="d2-date">
          {formatLong(s.dugga2Date)}
          {!s.dugga2Confirmed && <span className="cd-warn"> · antaget datum, ändra i Inställningar</span>}
          {' · '}3 uppgifter à 2 p · minst 4 av 6 p ger bonuspoäng till tentan
        </p>
        <div className="d2-stats">
          <div><strong>{doneG}/{allG.length}</strong><span>bokuppgifter (G)</span></div>
          <div><strong>{lecturesRead}/4</strong><span>föreläsningar</span></div>
          <div><strong>{problemsTried}/{problemIds.length}</strong><span>tentauppgifter</span></div>
        </div>
        {days > 0 && leftG > 0 && (
          <p className="d2-pace">
            Takt: <strong>{perDay} uppgifter per dag</strong> (≈ {perDay * MIN_G} min) så hinner du alla G-uppgifter innan duggan.
          </p>
        )}
        <div className="d2-actions">
          <button className="btn primary" onClick={startMini}>Gör en mini-dugga (60 min)</button>
          <a className="btn" href="#d2-quiz">Snabbquiz</a>
        </div>
      </section>

      <Collapsible title="Så tränar du (rekommenderad ordning)">
        <ol className="d2-steps">
          <li>Gå igenom föreläsningen i appen (anteckningar + lösta exempel). Bocka av när du är klar.</li>
          <li>Gör <strong>G-uppgifterna</strong> för den föreläsningen. Markera klarade, med hjälp eller fattar inte.</li>
          <li>Uppgifter märkta <span className="chip-sm lv-demo">Ö-pass</span> gicks igenom på övningen. Gör dem först om du var där, annars kolla lösningen efteråt.</li>
          <li>När alla fyra föreläsningar är klara: <strong>tentauppgifterna</strong> längre ner, sedan en <strong>mini-dugga</strong> på tid.</li>
          <li>Kvällen innan: läs "Måste kunna" och kör snabbquizet.</li>
        </ol>
      </Collapsible>

      {data.map(({ lid, g, higher, demoOf }) => {
        const lec = LECTURES[lid]
        const m = MOMENT_BY_ID[lid]
        const done = g.filter(isDone).length
        const left = g.filter((id) => !isDone(id)).length * MIN_G
        const read = !!progress.lecturesDone[lid]
        const note = (id: string) => {
          const sid = demoOf(id)
          return sid ? <span className="chip-sm lv-demo">Ö-pass {sid}</span> : undefined
        }
        return (
          <section key={lid} className={`card d2-lec ${done === g.length && read ? 'complete' : ''}`}>
            <div className="d2-lec-head">
              <span className="d2-lec-id">{lid}</span>
              <div className="d2-lec-title">
                <h2>{TOPIC[lid] ?? m.title}</h2>
                <div className="muted small">Boken {m.sections}{lec ? ` · ${lec.sections}` : ''}</div>
              </div>
            </div>
            <div className="d2-lec-actions">
              <a className="btn small-btn" href={`#/forelasning/${lid}`}>📖 Gå igenom föreläsningen</a>
              <label className={`d2-read ${read ? 'on' : ''}`}>
                <input type="checkbox" checked={read} onChange={() => update((p) => toggleLecture(p, lid, today))} /> Genomgången
              </label>
            </div>
            <ExerciseProgress done={done} total={g.length} minutesLeft={left} />
            <ul className="exlist">
              {g.map((id) => (
                <ExerciseRow key={id} id={id} level="G" showMoment={false} note={note(id)} />
              ))}
            </ul>
            {higher.length > 0 && (
              <Collapsible title={`Högre nivå (${higher.filter(isDone).length}/${higher.length}) – när G sitter`}>
                <ul className="exlist">
                  {higher.map((id) => (
                    <ExerciseRow key={id} id={id} level="högre" minutes={MIN_H} showMoment={false} note={note(id)} />
                  ))}
                </ul>
              </Collapsible>
            )}
          </section>
        )
      })}

      <section className="card">
        <h2>Tentauppgifter i duggastil</h2>
        <p className="muted small">Gamla tentor (plats 1, 2 och 7) och varianter som täcker F10–F13. Gör dem utan att titta, rätta sedan själv.</p>
        {PROBLEM_GROUPS.map((grp) => (
          <div key={grp.title} className="d2-pgroup">
            <h3>{grp.title}</h3>
            <ul className="d2-plist">
              {grp.ids.map((id) => {
                const pr = PROBLEM_BY_ID[id]
                if (!pr) return null
                const att = progress.problems[id] ?? []
                const best = att.length ? Math.max(...att.map((a) => a.score)) : null
                const tone = best == null ? '' : best >= 0.8 ? 'ok' : best >= 0.4 ? 'warn' : 'bad'
                return (
                  <li key={id}>
                    <a href={`#/uppgift/${id}`} className={`d2-prob ${tone}`}>
                      <span className="d2-prob-num">{problemTitle(pr)}</span>
                      <span className="d2-prob-text"><RichInline text={pr.statement} /></span>
                      <span className="d2-prob-st">{best == null ? `${pr.points} p` : `${Math.round(best * 100)} %`}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        <button className="btn primary" onClick={startMini}>Mini-dugga: 3 slumpade uppgifter, 60 min</button>
      </section>

      <section className="card">
        <h2>Måste kunna</h2>
        {DUGGA2_LECTURES.map((lid) => (
          <div key={lid} className="d2-keys">
            <h3>{lid} · {TOPIC[lid]}</h3>
            <ul>
              {(LECTURES[lid]?.keyPoints ?? []).map((k, i) => (
                <li key={i}><RichInline text={k} /></li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="card" id="d2-quiz">
        <h2>Snabbquiz</h2>
        <p className="muted small">Svara i huvudet, tryck sedan för att se svaret.</p>
        {DUGGA2_LECTURES.flatMap((lid) => (LECTURES[lid]?.quiz ?? []).map((q) => ({ ...q, lid }))).map((q) => (
          <div key={q.id} className={`d2-quiz ${showQuiz[q.id] ? 'open' : ''}`}>
            <button type="button" className="d2-quiz-q" onClick={() => setShowQuiz((s0) => ({ ...s0, [q.id]: !s0[q.id] }))} aria-expanded={!!showQuiz[q.id]}>
              <span className="chip-sm">{q.lid}</span> <RichInline text={q.q} />
            </button>
            {showQuiz[q.id] && <Rich className="d2-quiz-a" text={q.a} />}
          </div>
        ))}
      </section>
    </div>
  )
}

/** Hjälp för Idag-vyn: id:n för Dugga 2-övningarna. */
export function dugga2ExerciseIds(): string[] {
  return DUGGA2_LECTURES.flatMap((l) => momentExercises(MOMENT_BY_ID[l]).g).filter((id) => EXERCISE_BY_ID[id])
}
