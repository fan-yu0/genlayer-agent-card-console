import {
  AlertTriangle,
  BadgeCheck,
  BookOpen,
  Check,
  CircleDashed,
  ExternalLink,
  FileText,
  ShieldAlert,
  X,
} from 'lucide-react'
import {
  CONTRACT_URL,
  DECISION_META,
  capabilityLabel,
  keysFromMask,
} from '../config'
import type { AgentAssessment } from '../types'

function shorten(value: string, start = 8, end = 6) {
  if (!value) return 'Unknown'
  if (value.length <= start + end + 3) return value
  return value.slice(0, start) + '...' + value.slice(-end)
}

function DecisionIcon({ decision }: { decision: number }) {
  if (decision === 1) return <BadgeCheck size={28} aria-hidden="true" />
  if (decision === 2 || decision === 4)
    return <AlertTriangle size={28} aria-hidden="true" />
  if (decision === 3) return <ShieldAlert size={28} aria-hidden="true" />
  return <CircleDashed size={28} aria-hidden="true" />
}

export function AssessmentResult({
  result,
  reading,
}: {
  result: AgentAssessment | null
  reading: boolean
}) {
  if (reading) {
    return (
      <section className="result-panel loading-state" aria-live="polite">
        <CircleDashed className="spin" size={24} aria-hidden="true" />
        Reading the accepted contract state.
      </section>
    )
  }

  if (!result) {
    return (
      <section className="result-panel empty-state">
        <div className="empty-icon">
          <FileText size={26} aria-hidden="true" />
        </div>
        <div>
          <h2>No assessment loaded</h2>
          <p>
            Read an existing agent ID or run the live sample to inspect the
            deployed contract.
          </p>
        </div>
      </section>
    )
  }

  const decision =
    DECISION_META[result.decision as keyof typeof DECISION_META] ??
    DECISION_META[0]
  const consistencyTone =
    result.sourceConsistency === 'consistent' ? 'ok' : 'warn'
  const required = keysFromMask(result.requiredCapabilities)
  const declared = new Set(keysFromMask(result.capabilityMask))
  const missing = new Set(keysFromMask(result.missingCapabilities))

  return (
    <section
      className={'result-panel decision-' + decision.tone}
      aria-labelledby="result-title"
    >
      <div className="decision-hero">
        <div className="decision-icon">
          <DecisionIcon decision={result.decision} />
        </div>
        <div className="decision-copy">
          <p className="eyebrow">On-chain assessment</p>
          <h2 id="result-title">{decision.label}</h2>
          <p>{result.summary || decision.description}</p>
        </div>
        <div className="decision-release">
          <span>{result.transportSecure ? 'HTTPS' : 'Insecure transport'}</span>
          <strong>{result.authScheme}</strong>
          <code>{result.agentId}</code>
        </div>
      </div>

      <div className="metric-strip">
        <div>
          <span>Transport</span>
          <strong className={result.transportSecure ? 'metric-ok' : 'metric-warn'}>
            {result.transportSecure ? 'Secure' : 'Insecure'}
          </strong>
          <small>declared endpoint</small>
        </div>
        <div>
          <span>Required</span>
          <strong>{required.length}</strong>
          <small>capabilities</small>
        </div>
        <div>
          <span>Declared</span>
          <strong className="metric-ok">{declared.size}</strong>
          <small>found in card</small>
        </div>
        <div>
          <span>Missing</span>
          <strong className={missing.size ? 'metric-warn' : 'metric-ok'}>
            {missing.size}
          </strong>
          <small>gaps</small>
        </div>
        <div>
          <span>Source</span>
          <strong className={consistencyTone}>{result.sourceConsistency}</strong>
          <small>consistency</small>
        </div>
        <div>
          <span>Round</span>
          <strong>{result.round}</strong>
          <small>latest assessment</small>
        </div>
      </div>

      <div className="result-grid">
        <div className="result-section">
          <div className="section-title-row">
            <h3>Required capabilities</h3>
            <span>{required.length} in policy</span>
          </div>
          {required.length > 0 ? (
            <div className="obligation-list">
              {required.map((key) => {
                const present = declared.has(key) && !missing.has(key)
                return (
                  <span
                    className={'obligation-chip ' + (present ? 'chip-ok' : 'chip-missing')}
                    key={key}
                  >
                    {present ? (
                      <Check size={13} aria-hidden="true" />
                    ) : (
                      <X size={13} aria-hidden="true" />
                    )}
                    {capabilityLabel(key)}
                  </span>
                )
              })}
            </div>
          ) : (
            <p className="muted-copy">No capabilities required by policy.</p>
          )}
          <p className="result-note">
            This is a public admission signal, not a security audit or
            certification.
          </p>
        </div>

        <div className="result-section">
          <div className="section-title-row">
            <h3>Evidence checks</h3>
            <span>Policy inputs</span>
          </div>
          <dl className="evidence-list">
            <div>
              <dt>Auth required</dt>
              <dd>{result.requireAuth ? 'Yes' : 'No'}</dd>
            </div>
            <div>
              <dt>Source consistency</dt>
              <dd className={consistencyTone}>{result.sourceConsistency}</dd>
            </div>
            <div>
              <dt>Publisher</dt>
              <dd title={result.publisher}>{shorten(result.publisher)}</dd>
            </div>
            <div>
              <dt>Capability mask</dt>
              <dd>
                {result.capabilityMask} / {result.requiredCapabilities}
              </dd>
            </div>
          </dl>
          <div className="result-links">
            <a href={result.agentCardUrl} target="_blank" rel="noreferrer">
              <BookOpen size={14} aria-hidden="true" />
              Agent card
              <ExternalLink size={13} aria-hidden="true" />
            </a>
            <a href={result.policyUrl} target="_blank" rel="noreferrer">
              Policy
              <ExternalLink size={13} aria-hidden="true" />
            </a>
            <a href={CONTRACT_URL} target="_blank" rel="noreferrer">
              Contract
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
