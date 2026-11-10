import type { AgentAssessment } from '../types'

function asRecord(value: unknown): Record<string, unknown> | null {
  if (value instanceof Map) {
    return Object.fromEntries(value.entries()) as Record<string, unknown>
  }
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>
  }
  return null
}

function asNumber(value: unknown, fallback = 0): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

export function normalizeAssessment(raw: unknown): AgentAssessment | null {
  const record = asRecord(raw)
  if (!record) return null
  const agentId = String(record.agent_id ?? record.agentId ?? '')
  if (!agentId) return null

  return {
    publisher: String(record.publisher ?? ''),
    agentId,
    agentCardUrl: String(record.agent_card_url ?? record.agentCardUrl ?? ''),
    policyUrl: String(record.policy_url ?? record.policyUrl ?? ''),
    requiredCapabilities: asNumber(
      record.required_capabilities ?? record.requiredCapabilities,
    ),
    requireAuth: Boolean(record.require_auth ?? record.requireAuth),
    state: asNumber(record.state),
    decision: asNumber(record.decision),
    capabilityMask: asNumber(
      record.capability_mask ?? record.capabilityMask,
    ),
    missingCapabilities: asNumber(
      record.missing_capabilities ?? record.missingCapabilities,
    ),
    authScheme: String(record.auth_scheme ?? record.authScheme ?? 'none'),
    transportSecure: Boolean(record.transport_secure ?? record.transportSecure),
    sourceConsistency: String(
      record.source_consistency ?? record.sourceConsistency ?? 'insufficient',
    ),
    summary: String(record.summary ?? ''),
    round: asNumber(record.round),
  }
}
