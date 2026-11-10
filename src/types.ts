export interface AgentForm {
  agentId: string
  agentCardUrl: string
  policyUrl: string
  requiredCapabilities: string[]
  requireAuth: boolean
}

export interface AgentAssessment {
  publisher: string
  agentId: string
  agentCardUrl: string
  policyUrl: string
  requiredCapabilities: number
  requireAuth: boolean
  state: number
  decision: number
  capabilityMask: number
  missingCapabilities: number
  authScheme: string
  transportSecure: boolean
  sourceConsistency: string
  summary: string
  round: number
}

export type TransactionPhase =
  | 'idle'
  | 'preparing'
  | 'signing'
  | 'submitted'
  | 'finalized'
  | 'error'

export interface TransactionState {
  phase: TransactionPhase
  action?: 'register' | 'assess'
  hash?: string
  message?: string
}

export interface Notice {
  tone: 'success' | 'error' | 'info'
  message: string
}
