import { describe, expect, it } from 'vitest'
import { normalizeAssessment } from './normalize'

describe('normalizeAssessment', () => {
  it('maps the snake_case contract response', () => {
    const result = normalizeAssessment({
      publisher: '0xabc',
      agent_id: 'triage-agent',
      agent_card_url: 'https://agents.example.com/agent-card.json',
      policy_url: 'https://registry.example.com/policy',
      required_capabilities: 13,
      require_auth: true,
      state: 1,
      decision: 1,
      capability_mask: 13,
      missing_capabilities: 0,
      auth_scheme: 'oauth2',
      transport_secure: true,
      source_consistency: 'consistent',
      summary: 'Approved.',
      round: 1,
    })

    expect(result).toMatchObject({
      agentId: 'triage-agent',
      decision: 1,
      capabilityMask: 13,
      missingCapabilities: 0,
      authScheme: 'oauth2',
      transportSecure: true,
      sourceConsistency: 'consistent',
      round: 1,
    })
  })

  it('maps camelCase fields', () => {
    const result = normalizeAssessment({
      agentId: 'camel-agent',
      capabilityMask: 5,
      transportSecure: true,
      sourceConsistency: 'consistent',
      round: 2,
    })

    expect(result).toMatchObject({
      agentId: 'camel-agent',
      capabilityMask: 5,
      round: 2,
    })
  })

  it('returns null without an agent id', () => {
    expect(normalizeAssessment({ decision: 1 })).toBeNull()
  })
})
