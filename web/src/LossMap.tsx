import HowCounted from './HowCounted'
import { useEffect, useState } from 'react'
import Rank from './Rank'
import { biggestLossZone, emptyText, leftOutText, searchText, zoneRows, type LossMap as LossMapData } from './lossMapState'

const API = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

export default function LossMap() {
  const [data, setData] = useState<LossMapData | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`${API}/loss-map`)
      .then(async (res) => {
        const body = await res.json()
        if (!res.ok) throw new Error(body.message ?? `Request failed (${res.status})`)
        setData(body as LossMapData)
      })
      .catch((e: Error) => setError(e.message || 'Cannot reach the coach. Check that it is running, then reload the page.'))
  }, [])

  if (error)
    return (
      <p role="alert" className="error">
        {error}
      </p>
    )
  if (!data) return <p>Loading…</p>
  if (data.sorted === 0) return <p className="note">{emptyText(data)}</p>

  const rows = zoneRows(data)
  const biggest = biggestLossZone(data)
  const leftOut = leftOutText(data.left_out)
  // The headline (ADR 0019): conversion, the games won of those that started ahead. Shown only with enough games to read.
  const ahead = data.zones.find((z) => z.zone === 'ahead' && z.enough && z.games > 0)
  return (
    <section className="lossmap">
      <h2>Where you lose</h2>
      {ahead && (
        <div className="cover">
          <p className="cover-figure">
            {Math.round((100 * ahead.wins) / ahead.games)}% <small>{ahead.wins} of {ahead.games}</small>
          </p>
          <p className="cover-line">of the games where you were ahead after move {data.zone_ply / 2} ended in a win.</p>
          <Rank n={ahead.wins} of={ahead.games} />
        </div>
      )}
      <p className="lede">
        Your {data.sorted} games, sorted by who was better after move {data.zone_ply / 2}, and how each one ended.
        {biggest && (
          <>
            {' '}
            More of your losses start <strong>{biggest}</strong> than anywhere else.
          </>
        )}
      </p>
      <p className="note legend">Bar: solid is won, grey is drawn, hatched is lost.</p>
      {rows.map((r) => (
        <article key={r.key} className="zone card">
          <div className="card-top">
            <h3>{r.title}</h3>
            {r.lossShare && <span className="chip">{r.lossShare}</span>}
          </div>
          {r.bar && (
            <div className="bar" role="img" aria-label={r.results}>
              <i className="won" style={{ width: `${r.bar.won}%` }} />
              <i className="drawn" style={{ width: `${r.bar.drawn}%` }} />
              <i className="lost" style={{ width: `${r.bar.lost}%` }} />
            </div>
          )}
          <p className="results">{r.results}</p>
          {r.conversion && <p className="results">{r.conversion}</p>}
          {r.caution && <p className="caution"><span className="chip tentative">Too few games</span> {r.caution}</p>}
        </article>
      ))}
      {leftOut && <p className="note">{leftOut}</p>}
      <HowCounted>
        <p>After move {data.zone_ply / 2}, being half a pawn or more better counts as ahead, and half a pawn or more worse counts as behind.</p>
        <p>The check is quick, so a position close to that line can land on either side.</p>
        <p>Only games you played count: practice does not change these numbers.</p>
        <p>Check used: {searchText(data.searches)}.</p>
      </HowCounted>
    </section>
  )
}
