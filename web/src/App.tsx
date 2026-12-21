import { useCallback, useEffect, useRef, useState } from 'react'
import { Chessboard } from './Board'
import './App.css'
import EvalBar from './EvalBar'
import { evalIsCurrent, type Evaluation } from './evaluation'
import { requestHint } from './hintRequest'
import {
  acceptGame,
  boardMarks,
  gameEndBanner,
  isUndoKey,
  moveBadge,
  feedbackToShow,
  hintToShow,
  type Hint,
  latestUserPly,
  feedbackKey,
  storeFeedback,
  opponentLabel,
  hasEngineOpponent,
  probeOnce,
  startingOpponent,
  DEFAULT_MAIA_ELO,
  whyLabel,
  type Why,
  threatArrows,
  threatsAreCurrent,
  type Threats,
  type Feedback,
  type StoredFeedback,
  type GameView,
} from './gameState'

const API = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'
// The engine answers in ~0.2 s, which is too fast for the player to follow what happened.
// Show its reply no sooner than this after the player's move.
const ENGINE_MIN_REPLY_MS = 1000
const LEVELS = Array.from({ length: 10 }, (_, i) => i + 1)
const levelName = (n: number) => (n === 1 ? '1 (easiest)' : n === LEVELS.length ? `${n} (hardest)` : String(n))
const MAIA_ELOS = [600, 700, 800, 900, 1000, 1100, 1200, 1400, 1600, 1800, 2000]

const HINT_STEPS = ['Think', 'Idea', 'Piece', 'Why', 'Move'] // one per server step (spec D4)
const PROBE_TIMEOUT_MS = 5000
const CONFETTI = ['#e63946', '#f4a261', '#2a9d8f', '#457b9d', '#ffd166', '#9b5de5']

export default function App() {
  const [game, setGame] = useState<GameView | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [probing, setProbing] = useState(true) // /opponents has not answered yet: the first game starts when it does
  const [engineFailed, setEngineFailed] = useState(false)
  const [color, setColor] = useState<'white' | 'black'>('white')
  const [level, setLevel] = useState(3)
  const [opponent, setOpponent] = useState<'stockfish' | 'maia3'>('stockfish')
  const [elo, setElo] = useState(DEFAULT_MAIA_ELO)
  const [maia, setMaia] = useState<{ min_elo: number; max_elo: number } | null>(null) // null = Maia-3 not installed on the server
  const [mode, setMode] = useState<'play' | 'practice'>('practice') // Practice first: that is where the coaching is
  const engineInFlight = useRef(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<StoredFeedback | null>(null)
  const [hint, setHint] = useState<Hint | null>(null) // never proactive: only when the player asks; one more step per press
  const [hintBusy, setHintBusy] = useState(false)
  const [hintError, setHintError] = useState<string | null>(null) // a failed hint request, shown next to the button to retry
  const [evaluation, setEvaluation] = useState<(Evaluation & { gameId: string }) | null>(null)
  const askedEval = useRef('')
  const evalRetries = useRef(0)
  const [evalRetry, setEvalRetry] = useState(0)
  const asked = useRef('')
  const [why, setWhy] = useState<{ key: string; loading: boolean; data: Why | null } | null>(null)
  const [threats, setThreats] = useState<(Threats & { gameId: string }) | null>(null)
  const askedThreats = useRef('')
  const [showThreats, setShowThreats] = useState(true) // Practice: draw the opponent's threats on the board; the player can switch it off

  // Responses can arrive out of order (the engine's reply is shown after a delay), so an
  // older snapshot must never replace a newer one or one for a game that was left behind.
  const applyGame = useCallback((g: GameView) => setGame((current) => acceptGame(current, g)), [])

  const call = useCallback(async (path: string, body?: object): Promise<GameView | null> => {
    try {
      const res = await fetch(`${API}${path}`, {
        method: body ? 'POST' : 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.message ?? data.error ?? `Request failed (${res.status})`)
        return null
      }
      setError(null)
      return data as GameView
    } catch {
      setError('Cannot reach the coach. Check that it is running, then reload the page.')
      return null
    }
  }, [])

  async function newGame(who: 'stockfish' | 'maia3' = opponent) {
    setBusy(true)
    setEngineFailed(false)
    const g = await call('/games', { color, mode, level, opponent: who, elo: who === 'maia3' ? elo : null })
    setBusy(false)
    if (g) setGame((current) => acceptGame(current, g, true)) // a new game takes over the screen
  }

  useEffect(() => {
    // Ask what the server can play first, so the very first game already uses the starting opponent.
    // The controls stay locked until it settles, so nothing the player does can be overwritten by the automatic first game.
    // The timeout keeps a hung probe from locking them for good.
    // The cleanup cancels this run's continuation (StrictMode replays the effect), including the timeout fallback.
    return probeOnce(
      () =>
        fetch(`${API}/opponents`, { signal: AbortSignal.timeout(PROBE_TIMEOUT_MS) })
          .then((r) => r.json())
          .then((o) => (o.maia3?.available ? (o.maia3 as { min_elo: number; max_elo: number }) : null)),
      (m) => {
        setMaia(m)
        const who = startingOpponent(m !== null)
        setOpponent(who)
        setProbing(false)
        void newGame(who)
      },
    )
  }, [])

  useEffect(() => {
    setSelected(null)
  }, [game?.id, game?.revision])

  // Practice only: after each move of mine, ask what was right or wrong. The verdict is shown after the move.
  useEffect(() => {
    if (!game || game.mode !== 'practice') return
    const ply = latestUserPly(game.moves, game.user_color)
    if (ply === null) return
    const moves = game.moves
    const key = `${game.id}:${moves.slice(0, ply + 1).join(' ')}`
    if (asked.current === key) return
    asked.current = key
    fetch(`${API}/games/${game.id}/feedback/${ply}`)
      .then(async (res) => (res.ok ? ((await res.json()) as Feedback) : null))
      .then((fb) => {
        if (fb && asked.current === key) {
          setFeedback(storeFeedback(fb, game.id, moves))
        }
      })
      .catch(() => {})
  }, [game])

  // Practice only: when it is my turn, warn about what the opponent threatens right now.
  useEffect(() => {
    if (!game || game.mode !== 'practice' || game.outcome || game.turn !== game.user_color) return
    const key = `${game.id}:${game.revision}`
    if (askedThreats.current === key) return
    askedThreats.current = key
    fetch(`${API}/games/${game.id}/threats`)
      .then(async (res) => (res.ok ? ((await res.json()) as Threats) : null))
      .then((t) => {
        if (t && askedThreats.current === key) setThreats({ ...t, gameId: game.id })
      })
      .catch(() => {})
  }, [game])

  // Practice only: the evaluation bar follows the position after every move, mine and the opponent's.
  useEffect(() => {
    if (!game || game.mode !== 'practice') return
    const key = `${game.id}:${game.revision}`
    if (askedEval.current === key) return
    askedEval.current = key
    const failed = () => {
      // Allow one more try a little later; the bar shows "unavailable" meanwhile, never an older position's score.
      if (askedEval.current !== key) return
      askedEval.current = ''
      if (evalRetries.current < 2) {
        evalRetries.current += 1
        setTimeout(() => setEvalRetry((n) => n + 1), 3000)
      }
    }
    fetch(`${API}/games/${game.id}/eval`)
      .then(async (res) => (res.ok ? ((await res.json()) as Evaluation) : null))
      .then((ev) => {
        if (ev && askedEval.current === key) {
          evalRetries.current = 0
          setEvaluation({ ...ev, gameId: game.id })
        } else if (!ev) failed()
      })
      .catch(failed)
  }, [game, evalRetry])

  // The hint is for the position on the board. Hide it whenever that changes (any move, takeback, new game), so it is
  // never shown for a position it was not asked for.
  const positionKey = game ? `${game.id}:${game.revision}` : null
  useEffect(() => {
    setHint(null)
    setHintError(null)
  }, [positionKey])

  const engineToMove =
    !!game && !game.outcome && hasEngineOpponent(game) && game.turn !== game.user_color

  // Whenever it is the engine's turn, ask the server for its move. The server
  // call is idempotent, so a retry can never play two moves.
  useEffect(() => {
    if (!game || !engineToMove || busy || engineFailed || engineInFlight.current) return
    engineInFlight.current = true
    setBusy(true)
    const started = Date.now()
    void call(`/games/${game.id}/engine-move`, {}).then(async (g) => {
      const wait = ENGINE_MIN_REPLY_MS - (Date.now() - started)
      if (g && wait > 0) await new Promise((resolve) => setTimeout(resolve, wait))
      engineInFlight.current = false
      setBusy(false)
      if (g) applyGame(g)
      else setEngineFailed(true)
    })
  }, [game, engineToMove, busy, engineFailed, call, applyGame])

  // Click a piece, then click where it should go. The board only ever shows the
  // server-confirmed position; legal targets come from the server's list.
  function onSquareClick({ piece, square }: { piece: { pieceType: string } | null; square: string }) {
    if (!game || game.outcome || busy || engineToMove) return
    const mine = piece !== null && piece.pieceType[0] === (game.user_color === 'white' ? 'w' : 'b')
    if (mine) {
      setSelected(square === selected ? null : square)
      return
    }
    if (!selected) return
    const candidates = game.legal_moves.filter((m) => m.startsWith(selected + square))
    if (candidates.length === 0) {
      setSelected(null) // not a legal target: clear the selection
      return
    }
    const uci = candidates.find((m) => m.endsWith('q')) ?? candidates[0] // auto-queen
    setSelected(null)
    setBusy(true)
    void call(`/games/${game.id}/moves`, {
      uci,
      expected_revision: game.revision,
      engine_reply: false, // show my move now; the engine's reply follows
    }).then((g) => {
      setBusy(false)
      if (g) applyGame(g)
    })
  }

  const highlights: Record<string, React.CSSProperties> = {}
  const fb = game ? feedbackToShow(feedback, game) : null // Practice only: nothing here may leak into Play
  // The hint is the engine's best move for the position on the board now (the next move). To fix an earlier move, Undo
  // first and then ask. It is only a suggestion; the player can play anything.
  const canHint = !!game && game.mode === 'practice' && !game.outcome && !engineToMove
  const shownHint = game && canHint ? hintToShow(hint, game) : null
  const hintFrom = shownHint?.steps.find((st) => st.kind === 'piece')?.from ?? null // step 3: which piece
  const hintUci = shownHint?.steps.find((st) => st.kind === 'move')?.uci ?? null // last step: the move itself
  const warn = game && threats && threatsAreCurrent(threats, game) ? threats : null
  const threatsOn = !!game && game.mode === 'practice' && showThreats && !!warn // Practice only (rule 4)
  if (warn && threatsOn) {
    for (const t of warn.threats) {
      if (t.square) highlights[t.square] = { background: 'rgba(220, 60, 50, 0.45)' }
    }
  }
  // After a suboptimal move: mark on the board your piece(s) that can be taken (red) and a free piece you missed (green).
  const marks = game && fb ? boardMarks(game.fen, fb) : { hanging: [], missed: [] }
  for (const sq of marks.hanging) highlights[sq] = { background: 'rgba(220, 60, 50, 0.6)' }
  for (const sq of marks.missed) highlights[sq] = { background: 'rgba(0, 220, 140, 0.75)' }
  // The badge for the player's last move, drawn on the square it was played to.
  const badge = fb ? moveBadge(fb.classification.key, fb.classification.opening) : null
  const badgeSquare = fb ? fb.played.uci.slice(2, 4) : null
  // The board library skips its own square styling when a custom square renderer returns something, so the renderer must
  // apply the square styles itself (the move dots, the red and green marks, the hint tint). `boardStyles` is the one source.
  const squareRenderer = ({ square, children }: { square: string; children?: React.ReactNode }) => (
    <div style={{ position: 'relative', width: '100%', height: '100%', ...boardStyles[square] }}>
      {children}
      {badge && square === badgeSquare && (
        <span className={`move-badge ${badge.tone}`} title={badge.label} aria-label={badge.label}>
          {badge.symbol}
        </span>
      )}
    </div>
  )
  // A suggestion only: nothing stops the player from playing anything.
  const hintArrows = [
    ...(hintUci ? [{ startSquare: hintUci.slice(0, 2), endSquare: hintUci.slice(2, 4), color: 'rgba(0, 220, 140, 0.9)' }] : []),
    ...(warn && threatsOn ? threatArrows(warn) : []),
  ]
  if (game && selected) {
    highlights[selected] = { background: 'rgba(255, 215, 0, 0.55)' }
    for (const m of game.legal_moves) {
      if (m.startsWith(selected)) {
        highlights[m.slice(2, 4)] = {
          background: 'radial-gradient(circle, rgba(0,0,0,0.28) 22%, transparent 24%)',
        }
      }
    }
  }
  const DOT = 'radial-gradient(circle, rgba(0,0,0,0.28) 22%, transparent 24%)'
  const boardStyles: Record<string, React.CSSProperties> = { ...highlights }
  if (hintFrom) {
    // The hinted piece gets its own move dots, and the suggested move is tinted green.
    for (const m of game?.legal_moves ?? []) if (m.startsWith(hintFrom)) boardStyles[m.slice(2, 4)] = { background: DOT }
    boardStyles[hintFrom] = { background: 'rgba(0, 220, 140, 0.5)' }
    if (hintUci) boardStyles[hintUci.slice(2, 4)] = { background: 'rgba(0, 220, 140, 0.7)' }
  }

  async function switchMode(next: 'play' | 'practice') {
    if (!game || game.outcome || next === game.mode) return
    if (
      next === 'practice' &&
      !window.confirm(
        'Switch to Practice? This game will be marked assisted permanently, even if you switch back.',
      )
    )
      return
    setHint(null) // leave the hint view whenever the mode changes
    const g = await call(`/games/${game.id}/mode`, { mode: next })
    if (g) applyGame(g)
  }

  async function askWhy(f: StoredFeedback) {
    const key = feedbackKey(f)
    setWhy({ key, loading: true, data: null })
    try {
      const res = await fetch(`${API}/games/${f.gameId}/coach/why`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ply: f.ply }),
      })
      const data = res.ok ? ((await res.json()) as Why) : null
      setWhy((cur) => (cur?.key === key ? { key, loading: false, data } : cur))
    } catch {
      setWhy((cur) => (cur?.key === key ? { key, loading: false, data: null } : cur))
    }
  }

  async function askHint(level: number) {
    if (!game || hintBusy) return
    const g = game
    setHintBusy(true)
    setHintError(null)
    try {
      const r = await requestHint(API, g.id, level)
      if (!r.ok) {
        setHintError(r.message)
        return
      }
      const data = r.data
      setHint({ gameId: g.id, revision: data.revision, level: data.level, maxLevel: data.max_level, steps: data.steps, hintsUsed: data.hints_used })
      setGame((cur) => (cur && cur.id === g.id && cur.revision === data.revision ? { ...cur, hints_used: data.hints_used } : cur))
    } finally {
      setHintBusy(false)
    }
  }

  async function undo() {
    if (!game || busy) return
    setEngineFailed(false)
    setHint(null)
    const g = await call(`/games/${game.id}/takeback`, {})
    if (g) applyGame(g)
  }

  // Esc hides the hint.
  useEffect(() => {
    function onEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') setHint(null)
    }
    window.addEventListener('keydown', onEsc)
    return () => window.removeEventListener('keydown', onEsc)
  }, [])

  // Left arrow = Undo (Practice only, and not while typing in a box or choosing in a menu).
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement | null
      if (!isUndoKey(e, el?.tagName ?? '', !!el?.isContentEditable)) return
      if (!game || game.mode !== 'practice' || !game.can_take_back || busy) return
      e.preventDefault()
      void undo()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  async function resign() {
    if (!game || game.outcome) return
    const g = await call(`/games/${game.id}/resign`, {})
    if (g) applyGame(g)
  }

  const mate = game ? gameEndBanner(game) : null
  const status = !game
    ? ''
    : game.outcome
      ? `Game over. ${mate?.text ?? ''}`
      : engineToMove
        ? 'Thinking…'
        : 'Your move'

  const setup = (
    <section className="setup" aria-labelledby="setup-title">
      <h3 id="setup-title">New game</h3>
      <div className="setup-fields">
        <label>
          Play as{' '}
          <select disabled={probing} value={color} onChange={(e) => setColor(e.target.value as 'white' | 'black')}>
            <option value="white">White</option>
            <option value="black">Black</option>
          </select>
        </label>
        <label>
          Mode{' '}
          <select disabled={probing} value={mode} onChange={(e) => setMode(e.target.value as 'play' | 'practice')}>
            <option value="play">Play</option>
            <option value="practice">Practice (assisted)</option>
          </select>
        </label>
        {maia && (
          <label>
            Opponent{' '}
            <select disabled={probing} value={opponent} onChange={(e) => setOpponent(e.target.value as 'stockfish' | 'maia3')}>
              <option value="stockfish">Stockfish</option>
              <option value="maia3">Maia-3 (plays like a person)</option>
            </select>
          </label>
        )}
        {opponent === 'maia3' && maia ? (
          <label>
            Plays like{' '}
            <select disabled={probing} value={elo} onChange={(e) => setElo(Number(e.target.value))}>
              {MAIA_ELOS.filter((n) => n >= maia.min_elo && n <= maia.max_elo).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <label>
            Level{' '}
            <select disabled={probing} value={level} onChange={(e) => setLevel(Number(e.target.value))}>
              {LEVELS.map((n) => (
                <option key={n} value={n}>
                  {levelName(n)}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <button className={game?.outcome ? 'primary' : ''} onClick={() => void newGame()} disabled={busy || probing}>
        Start new game
      </button>
    </section>
  )

  return (
    <main className="app play">
      <h2 className="sr-only">Play</h2>
      {game && (
        <div className="play-layout">
          <div className="board-col">
          <div className="board-row">
            {game.mode === 'practice' && (
              <EvalBar
                evaluation={evalIsCurrent(evaluation, game.id, game.revision) ? evaluation : null} // pending until this position's score arrives
                orientation={game.user_color}
              />
            )}
            <div className="board">
            {mate && (
              <div className={`mate-banner ${mate.celebrate ? 'win' : 'loss'}`} role="status">
                {mate.text}
                {mate.celebrate && (
                  <span className="confetti" aria-hidden="true">
                    {Array.from({ length: 40 }, (_, i) => (
                      <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 10) * 0.12}s`, background: CONFETTI[i % CONFETTI.length] }} />
                    ))}
                  </span>
                )}
              </div>
            )}
            <Chessboard
              options={{
                position: game.fen,
                boardOrientation: game.user_color,
                allowDragging: false,
                onSquareClick,
                squareStyles: boardStyles,
                arrows: hintArrows,
                squareRenderer,
                id: 'main-board',
              }}
            />
            </div>
          </div>
          </div>
          <aside className="side-col">
          <p className="status-line">
            <strong>{status}</strong>
            {game.assisted && (
              <span className="badge" title={game.mode === 'play' ? 'Help was used in this game, so it does not count as a test' : 'Hints and feedback are on'}>
                assisted
              </span>
            )}
            <span className="status-sub">
              {game.mode === 'play' ? 'Play' : 'Practice'} against {hasEngineOpponent(game) ? opponentLabel(game) : 'yourself'}
            </span>
          </p>
          {canHint && (
            <section className="hint-card" aria-live="polite">
              <h3>
                Need help? <span className="hint-count">{game.hints_used > 0 ? `used on ${game.hints_used} position${game.hints_used === 1 ? '' : 's'}` : 'try it yourself first'}</span>
              </h3>
              <ol className="stepper" aria-label="Hint steps">
                {HINT_STEPS.map((label, i) => {
                  const n = i + 1
                  const reached = (shownHint?.level ?? 0) >= n
                  return (
                    <li key={label} className={reached ? 'done' : n === (shownHint?.level ?? 0) + 1 ? 'next' : ''}>
                      <span>{n}</span> {label}
                    </li>
                  )
                })}
              </ol>
              {shownHint && (
                <ul className="hint-steps">
                  {shownHint.steps.map((st) => (
                    <li key={st.level}>
                      <b>{HINT_STEPS[st.level - 1]}:</b> {st.text}
                    </li>
                  ))}
                </ul>
              )}
              <div className="hint-actions">
                {(shownHint?.level ?? 0) < HINT_STEPS.length && (
                  <button className="primary" onClick={() => void askHint((shownHint?.level ?? 0) + 1)} disabled={hintBusy}>
                    {shownHint ? `Show step ${shownHint.level + 1}: ${HINT_STEPS[shownHint.level]}` : '💡 Give me a hint'}
                  </button>
                )}
                {shownHint && <button onClick={() => setHint(null)}>Hide</button>}
              </div>
              {hintError && (
                <p role="alert" className="error">
                  {hintError}
                </p>
              )}
            </section>
          )}
          {game.mode === 'practice' && fb && (
            <section className="why-box" aria-live="polite">
              {(() => {
                const mine = why && why.key === feedbackKey(fb) ? why : null
                if (mine?.loading) return <p className="fb-wait">Checking the explanation…</p>
                if (mine?.data)
                  return (
                    <div className="why">
                      <p>{mine.data.text}</p>
                      <p className="fb-wait">{mine.data.note ?? whyLabel(mine.data.status)}</p>
                    </div>
                  )
                return (
                  <button onClick={() => void askWhy(fb)}>
                    {mine ? 'Could not load it. Try again' : 'Why?'}
                  </button>
                )
              })()}
            </section>
          )}
          <div className="controls">
            <button
              onClick={() => void switchMode(game.mode === 'play' ? 'practice' : 'play')}
              disabled={!!game.outcome}
            >
              {game.mode === 'play' ? 'Switch to Practice' : 'Switch to Play'}
            </button>
            {game.mode === 'practice' && (
              <label className="threat-toggle" title="Draw the pieces the opponent can win as red arrows">
                <input type="checkbox" checked={showThreats} onChange={(e) => setShowThreats(e.target.checked)} /> Show threats
              </label>
            )}
            {game.mode === 'practice' && (
              <button onClick={() => void undo()} disabled={busy || !game.can_take_back} title="Undo (left arrow key)">
                Undo
              </button>
            )}
            <button className="quiet" onClick={() => void resign()} disabled={!!game.outcome}>
              Resign
            </button>
            <a href={`${API}/games/${game.id}/pgn`} download={`game-${game.id.slice(0, 8)}.pgn`}>
              Download this game (PGN)
            </a>
          </div>
          {setup}
          </aside>
        </div>
      )}
      {!game && setup}
      {error && (
        <p role="alert" className="error">
          {error}{' '}
          {engineFailed && (
            <button onClick={() => setEngineFailed(false)}>Retry opponent move</button>
          )}
        </p>
      )}
    </main>
  )
}
