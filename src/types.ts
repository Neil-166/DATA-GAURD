export type Sensitivity = 'low' | 'medium' | 'high' | 'critical'
export type Necessity = 'required' | 'optional' | 'excessive'
export type ScenarioId = 'finance' | 'health' | 'shopping' | 'education'
export type RequestStatus = 'review' | 'active' | 'denied' | 'revoked'
export type PrivacyMode = 'flexible' | 'balanced' | 'strict'

export interface DataAsset {
  id: string
  label: string
  category: 'financial' | 'personal' | 'digital' | 'health' | 'education'
  sensitivity: Sensitivity
  icon: string
  rawValue: string
  transformedValue: string
  description: string
}

export interface RequestedField {
  assetId: string
  necessity: Necessity
  reason: string
  recommendedForm: string
  defaultShare: boolean
}

export interface Scenario {
  id: ScenarioId
  name: string
  requester: string
  requesterInitials: string
  purpose: string
  accent: string
  duration: number
  thirdPartySharing: boolean
  requestedFields: RequestedField[]
}

export interface RiskResult {
  score: number
  level: 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL'
  requiredFields: RequestedField[]
  optionalFields: RequestedField[]
  excessiveFields: RequestedField[]
  breakdown: { label: string; value: number; tone: string }[]
  recommendations: string[]
}

export interface AuditEvent {
  id: string
  time: string
  title: string
  detail: string
  type: 'request' | 'analysis' | 'approval' | 'revoke' | 'share'
}
