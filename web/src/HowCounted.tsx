import type { ReactNode } from 'react'

/** Caveats wait one tap away: the method and its limits, folded under the result they qualify. */
export default function HowCounted({ children, label = 'How this is counted' }: { children: ReactNode; label?: string }) {
  return (
    <details className="how-counted">
      <summary>{label}</summary>
      <div className="note small">{children}</div>
    </details>
  )
}
