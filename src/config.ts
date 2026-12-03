import type { AgentForm } from './types'

export const CONTRACT_ADDRESS =
  import.meta.env.VITE_CONTRACT_ADDRESS ||
  '0xF6313760bfb797CB05c5879Ebb6076054B938a3a'

export const GENLAYER_RPC_URL =
  import.meta.env.VITE_GENLAYER_RPC_URL || 'https://studio.genlayer.com/api'

export const EXPLORER_URL = 'https://explorer-studio.genlayer.com'
export const CONTRACT_URL = EXPLORER_URL + '/address/' + CONTRACT_ADDRESS
export const SOURCE_URL =
  'https://github.com/fan-yu0/genlayer-agent-card-console/blob/master/contracts/agent_card_gate.py'
export const POLICY_REFERENCE_URL =
  'https://a2a-protocol.org/latest/specification/'

export const SAMPLE_AGENT_ID = 'triage-agent'

export const SAMPLE_FORM: AgentForm = {
  agentId: SAMPLE_AGENT_ID,
  agentCardUrl:
    'https://raw.githubusercontent.com/fan-yu0/genlayer-agent-card-console/master/examples/agent-card.json',
  policyUrl:
    'https://raw.githubusercontent.com/fan-yu0/genlayer-agent-card-console/master/examples/registry-policy.md',
  requiredCapabilities: ['streaming', 'state_transition_history'],
  requireAuth: true,
}

export interface Capability {
  key: string
  bit: number
  label: string
}

export const CAPABILITIES: Capability[] = [
  { key: 'streaming', bit: 1, label: 'Streaming' },
  { key: 'push_notifications', bit: 2, label: 'Push notifications' },
  { key: 'state_transition_history', bit: 4, label: 'State history' },
  { key: 'authentication', bit: 8, label: 'Authentication' },
]

export const ALL_CAPABILITIES_MASK = 15

export function maskFromKeys(keys: string[]): number {
  return keys.reduce((mask, key) => {
    const item = CAPABILITIES.find((entry) => entry.key === key)
    return item ? mask | item.bit : mask
  }, 0)
}

export function keysFromMask(mask: number): string[] {
  return CAPABILITIES.filter((entry) => (mask & entry.bit) !== 0).map(
    (entry) => entry.key,
  )
}

export function capabilityLabel(key: string): string {
  return (
    CAPABILITIES.find((entry) => entry.key === key)?.label ||
    key.replace(/_/g, ' ')
  )
}

export const DECISION_META = {
  0: {
    label: 'Not assessed',
    tone: 'neutral',
    description: 'This agent has no completed assessment yet.',
  },
  1: {
    label: 'Approved',
    tone: 'clear',
    description: 'Required capabilities are present with a secure transport.',
  },
  2: {
    label: 'Conditional',
    tone: 'review',
    description:
      'Some required capabilities are missing; complete them before use.',
  },
  3: {
    label: 'Blocked',
    tone: 'blocked',
    description:
      'The endpoint is insecure, authentication is missing, or evidence is invalid.',
  },
  4: {
    label: 'Review required',
    tone: 'review',
    description: 'Sources conflict or required facts are missing.',
  },
} as const
