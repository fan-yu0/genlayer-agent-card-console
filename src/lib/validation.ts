import type { AgentForm } from '../types'
import { ALL_CAPABILITIES_MASK, maskFromKeys } from '../config'

export type FormErrors = Partial<
  Record<keyof AgentForm | 'requiredCapabilities', string>
>

export function validateAgentForm(form: AgentForm): FormErrors {
  const errors: FormErrors = {}
  const agentId = form.agentId.trim()
  const cardUrl = form.agentCardUrl.trim()
  const policyUrl = form.policyUrl.trim()

  if (!agentId) errors.agentId = 'Agent ID is required.'
  else if (agentId.length > 200)
    errors.agentId = 'Agent ID must be 200 characters or fewer.'

  if (!cardUrl.startsWith('https://'))
    errors.agentCardUrl = 'Use an HTTPS agent card URL.'
  else if (cardUrl.length > 500)
    errors.agentCardUrl = 'URL must be 500 characters or fewer.'

  if (!policyUrl.startsWith('https://'))
    errors.policyUrl = 'Use an HTTPS policy URL.'
  else if (policyUrl.length > 500)
    errors.policyUrl = 'URL must be 500 characters or fewer.'

  if (cardUrl && policyUrl && cardUrl === policyUrl)
    errors.policyUrl = 'Use a different policy URL.'

  const mask = maskFromKeys(form.requiredCapabilities)
  if (mask < 1 || mask > ALL_CAPABILITIES_MASK)
    errors.requiredCapabilities = 'Select at least one required capability.'

  return errors
}

export function validateAgentId(agentId: string): string | null {
  const normalized = agentId.trim()
  if (!normalized) return 'Enter an agent ID to inspect.'
  if (normalized.length > 200) return 'Agent ID is too long.'
  return null
}

export function hasErrors(errors: FormErrors): boolean {
  return Object.keys(errors).length > 0
}
