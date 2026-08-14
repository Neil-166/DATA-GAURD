import { getAsset } from './mockData'
import type { PrivacyMode, RequestedField, RiskResult, Scenario } from './types'

const sensitivityWeight = { low: 2, medium: 5, high: 8, critical: 11 }

export function analyzeRequest(scenario: Scenario, selectedIds: string[], mode: PrivacyMode): RiskResult {
  const fields = scenario.requestedFields.filter(field => selectedIds.includes(field.assetId))
  const requiredFields = scenario.requestedFields.filter(field => field.necessity === 'required')
  const optionalFields = scenario.requestedFields.filter(field => field.necessity === 'optional')
  const excessiveFields = scenario.requestedFields.filter(field => field.necessity === 'excessive')
  const sensitivity = fields.reduce((sum, field) => sum + sensitivityWeight[getAsset(field.assetId).sensitivity], 0)
  const criticalCount = fields.filter(field => getAsset(field.assetId).sensitivity === 'critical').length
  const normalizedSensitivity = Math.min(20, Math.round(fields.length * 1.8 + criticalCount * 1.5))
  const excess = fields.filter(field => field.necessity === 'excessive').length * 7 + fields.filter(field => field.necessity === 'optional').length * 3
  const duration = Math.min(16, Math.round(scenario.duration / 4))
  const usingDefaultMinimum = selectedIds.length <= minimizedSelection(scenario).length
  const sharing = scenario.thirdPartySharing ? (usingDefaultMinimum ? 4 : 11) : (usingDefaultMinimum ? 2 : 3)
  const consentScope = usingDefaultMinimum ? 7 : 9
  const modePenalty = mode === 'flexible' ? 5 : mode === 'strict' ? -4 : 0
  const score = Math.max(8, Math.min(96, normalizedSensitivity + excess + duration + sharing + consentScope + modePenalty))
  const level = score >= 76 ? 'CRITICAL' : score >= 55 ? 'HIGH' : score >= 30 ? 'MODERATE' : 'LOW'
  const recommendations: string[] = []
  if (fields.some(field => field.necessity === 'excessive')) recommendations.push('Remove fields that are not connected to the stated purpose.')
  if (fields.some(field => field.necessity === 'optional')) recommendations.push('Use a minimized representation for optional context fields.')
  if (scenario.duration > 30) recommendations.push('Shorten the access window before approving.')
  if (scenario.thirdPartySharing) recommendations.push('Limit onward sharing to approved processors only.')
  return {
    score, level, requiredFields, optionalFields, excessiveFields,
    breakdown: [
      { label: 'Data sensitivity', value: normalizedSensitivity, tone: 'cyan' },
      { label: 'Excessive collection', value: Math.min(26, excess), tone: 'violet' },
      { label: 'Access duration', value: duration, tone: 'amber' },
      { label: 'Third-party sharing', value: sharing, tone: 'rose' },
    ],
    recommendations,
  }
}

export function minimizedSelection(scenario: Scenario): string[] {
  return scenario.requestedFields.filter(field => field.defaultShare).map(field => field.assetId)
}

export function fieldStatus(field: RequestedField) {
  return field.necessity === 'required' ? 'NECESSARY' : field.necessity === 'optional' ? 'OPTIONAL' : 'EXCESSIVE'
}
