import { describe, expect, it } from 'vitest'
import { hasErrors, validateAgentForm, validateAgentId } from './validation'
import type { AgentForm } from '../types'

const valid: AgentForm = {
  agentId: 'triage-agent',
  agentCardUrl: 'https://agents.example.com/agent-card.json',
  policyUrl: 'https://registry.example.com/policy',
  requiredCapabilities: ['streaming', 'state_transition_history'],
  requireAuth: true,
}

describe('validateAgentForm', () => {
  it('accepts a complete form', () => {
    expect(hasErrors(validateAgentForm(valid))).toBe(false)
  })

  it('requires an agent id', () => {
    expect(validateAgentForm({ ...valid, agentId: '   ' }).agentId).toMatch(
      /required/i,
    )
  })

  it('rejects non-HTTPS card urls', () => {
    expect(
      validateAgentForm({ ...valid, agentCardUrl: 'http://x.com' })
        .agentCardUrl,
    ).toMatch(/HTTPS/i)
  })

  it('rejects non-HTTPS policy urls', () => {
    expect(validateAgentForm({ ...valid, policyUrl: 'http://x.com' }).policyUrl).toMatch(
      /HTTPS/i,
    )
  })

  it('rejects identical card and policy urls', () => {
    expect(validateAgentForm({ ...valid, policyUrl: valid.agentCardUrl }).policyUrl).toMatch(
      /different/i,
    )
  })

  it('requires at least one capability', () => {
    expect(
      validateAgentForm({ ...valid, requiredCapabilities: [] })
        .requiredCapabilities,
    ).toMatch(/at least one/i)
  })

  it('rejects an overlong agent id', () => {
    expect(validateAgentForm({ ...valid, agentId: 'a'.repeat(201) }).agentId).toMatch(
      /200/,
    )
  })
})

describe('validateAgentId', () => {
  it('accepts a normal id', () => {
    expect(validateAgentId('triage-agent')).toBeNull()
  })

  it('rejects an empty id', () => {
    expect(validateAgentId('   ')).toMatch(/Enter/)
  })
})
