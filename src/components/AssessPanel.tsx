import { RefreshCw, Search, Sparkles, Bot } from 'lucide-react'
import type { AgentAssessment } from '../types'
import { Field } from './Field'

interface AssessPanelProps {
  agentId: string
  error?: string
  busy: boolean
  reading: boolean
  connected: boolean
  result: AgentAssessment | null
  onChange: (value: string) => void
  onRead: () => void
  onAssess: () => void
  onSample: () => void
}

export function AssessPanel({
  agentId,
  error,
  busy,
  reading,
  connected,
  result,
  onChange,
  onRead,
  onAssess,
  onSample,
}: AssessPanelProps) {
  return (
    <section className="tool-panel screen-panel" aria-labelledby="assess-title">
      <div className="panel-heading">
        <div className="panel-icon secondary">
          <Bot size={19} aria-hidden="true" />
        </div>
        <div>
          <p className="eyebrow">Public verification</p>
          <h2 id="assess-title">Assess or inspect</h2>
        </div>
        <button className="text-button" type="button" onClick={onSample}>
          <Sparkles size={14} aria-hidden="true" />
          Live sample
        </button>
      </div>

      <Field label="Agent ID" htmlFor="assess-agent-id" hint="Case-insensitive" error={error}>
        <input
          id="assess-agent-id"
          value={agentId}
          onChange={(event) => onChange(event.target.value)}
          placeholder="triage-agent"
          onKeyDown={(event) => {
            if (event.key === 'Enter') onRead()
          }}
        />
      </Field>

      <div className="screen-actions">
        <button className="secondary-button" type="button" onClick={onRead} disabled={reading}>
          {reading ? (
            <RefreshCw className="spin" size={16} aria-hidden="true" />
          ) : (
            <Search size={16} aria-hidden="true" />
          )}
          {reading ? 'Reading' : 'Read record'}
        </button>
        <button className="primary-button" type="button" onClick={onAssess} disabled={busy || !connected}>
          <Bot size={16} aria-hidden="true" />
          {connected ? 'Run assessment' : 'Wallet required'}
        </button>
      </div>

      <div className="read-only-note">
        <Search size={15} aria-hidden="true" />
        Reads are public. Assessment requires a wallet because it submits a
        consensus transaction.
      </div>

      <div className="sample-note">
        <span className={result ? 'sample-live' : 'sample-dot'} />
        {result
          ? 'Loaded ' + result.agentId + ' from the deployed contract'
          : 'No on-chain record loaded yet'}
      </div>
    </section>
  )
}
