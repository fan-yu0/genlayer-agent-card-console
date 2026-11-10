import { Bot, RotateCcw, ShieldPlus } from 'lucide-react'
import type { FormErrors } from '../lib/validation'
import { CAPABILITIES } from '../config'
import type { AgentForm } from '../types'
import { Field } from './Field'

interface RegisterPanelProps {
  form: AgentForm
  errors: FormErrors
  busy: boolean
  connected: boolean
  onChange: (field: keyof AgentForm, value: string | boolean) => void
  onToggleCapability: (key: string, checked: boolean) => void
  onReset: () => void
  onSubmit: () => void
}

export function RegisterPanel({
  form,
  errors,
  busy,
  connected,
  onChange,
  onToggleCapability,
  onReset,
  onSubmit,
}: RegisterPanelProps) {
  return (
    <section className="tool-panel register-panel" aria-labelledby="register-title">
      <div className="panel-heading">
        <div className="panel-icon">
          <Bot size={19} aria-hidden="true" />
        </div>
        <div>
          <p className="eyebrow">Publisher action</p>
          <h2 id="register-title">Register an agent</h2>
        </div>
        <button className="text-button" type="button" onClick={onReset}>
          <RotateCcw size={14} aria-hidden="true" />
          Sample
        </button>
      </div>

      <div className="form-stack">
        <Field label="Agent ID" htmlFor="agent-id" hint="Unique key" error={errors.agentId}>
          <input
            id="agent-id"
            value={form.agentId}
            onChange={(event) => onChange('agentId', event.target.value)}
            placeholder="triage-agent"
            autoComplete="off"
          />
        </Field>

        <Field label="Agent card URL" htmlFor="agent-card-url" hint="HTTPS only" error={errors.agentCardUrl}>
          <input
            id="agent-card-url"
            value={form.agentCardUrl}
            onChange={(event) => onChange('agentCardUrl', event.target.value)}
            placeholder="https://agents.example.com/agent-card.json"
            inputMode="url"
          />
        </Field>

        <Field label="Registry policy URL" htmlFor="policy-url" hint="HTTPS only" error={errors.policyUrl}>
          <input
            id="policy-url"
            value={form.policyUrl}
            onChange={(event) => onChange('policyUrl', event.target.value)}
            placeholder="https://registry.example.com/policy"
            inputMode="url"
          />
        </Field>

        <Field
          label="Required capabilities"
          htmlFor="capabilities"
          hint="Policy mask"
          error={errors.requiredCapabilities}
        >
          <div className="disclosure-grid" id="capabilities">
            {CAPABILITIES.map((item) => (
              <label key={item.key} className="disclosure-item">
                <input
                  type="checkbox"
                  checked={form.requiredCapabilities.includes(item.key)}
                  onChange={(event) =>
                    onToggleCapability(item.key, event.target.checked)
                  }
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </Field>

        <Field label="Authentication" htmlFor="require-auth" hint="Policy flag" error={errors.requireAuth}>
          <label className="disclosure-item" id="require-auth">
            <input
              type="checkbox"
              checked={form.requireAuth}
              onChange={(event) => onChange('requireAuth', event.target.checked)}
            />
            <span>Require authentication</span>
          </label>
        </Field>
      </div>

      <button
        className="primary-button full-width"
        type="button"
        onClick={onSubmit}
        disabled={busy || !connected}
      >
        <ShieldPlus size={17} aria-hidden="true" />
        {connected ? 'Register on GenLayer' : 'Connect wallet to register'}
      </button>
    </section>
  )
}
