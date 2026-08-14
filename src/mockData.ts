import type { DataAsset, Scenario } from './types'

export const dataAssets: DataAsset[] = [
  { id: 'name', label: 'Name', category: 'personal', sensitivity: 'medium', icon: 'ID', rawValue: 'Aarav Mehta', transformedValue: 'Not shared', description: 'Your direct identity.' },
  { id: 'age', label: 'Age', category: 'personal', sensitivity: 'medium', icon: '21', rawValue: '21 years', transformedValue: '18–25', description: 'Can usually be shared as a range.' },
  { id: 'income', label: 'Income', category: 'financial', sensitivity: 'high', icon: '₹', rawValue: '₹87,430 / month', transformedValue: '₹75K–₹1L', description: 'Financial capacity and earning data.' },
  { id: 'transactions', label: 'Transaction history', category: 'financial', sensitivity: 'critical', icon: '↗', rawValue: 'Raw merchant-level history', transformedValue: 'Category patterns only', description: 'Spending patterns can reveal highly personal behavior.' },
  { id: 'purchase-history', label: 'Purchase history', category: 'financial', sensitivity: 'high', icon: '▣', rawValue: 'Merchant receipts', transformedValue: 'Spend categories', description: 'Can reveal routines, interests and needs.' },
  { id: 'email', label: 'Email', category: 'personal', sensitivity: 'medium', icon: '@', rawValue: 'aarav@example.com', transformedValue: 'Not shared', description: 'A direct contact identifier.' },
  { id: 'phone', label: 'Phone number', category: 'personal', sensitivity: 'high', icon: '☎', rawValue: '+91 98••••••42', transformedValue: 'Not shared', description: 'A persistent direct identifier.' },
  { id: 'address', label: 'Home address', category: 'personal', sensitivity: 'critical', icon: '⌂', rawValue: '14 Lake View Road, Delhi', transformedValue: 'Not shared', description: 'Your precise physical address.' },
  { id: 'employer', label: 'Employer', category: 'personal', sensitivity: 'medium', icon: '▤', rawValue: 'Studio North', transformedValue: 'Not shared', description: 'Workplace and employment information.' },
  { id: 'contacts', label: 'Contact list', category: 'digital', sensitivity: 'critical', icon: '◌', rawValue: '486 contacts', transformedValue: 'Not shared', description: 'Also exposes information about other people.' },
  { id: 'location', label: 'Location history', category: 'digital', sensitivity: 'critical', icon: '⌖', rawValue: '28.6139, 77.2090', transformedValue: 'Delhi', description: 'A map of where you go and when.' },
  { id: 'device', label: 'Device information', category: 'digital', sensitivity: 'medium', icon: '▱', rawValue: 'Device fingerprint', transformedValue: 'Basic compatibility signal', description: 'Technical device identifiers.' },
  { id: 'medical', label: 'Medical records', category: 'health', sensitivity: 'critical', icon: '+', rawValue: 'Clinical record', transformedValue: 'Relevant wellness signal', description: 'Sensitive health information.' },
  { id: 'lifestyle', label: 'Lifestyle information', category: 'health', sensitivity: 'high', icon: '◒', rawValue: 'Sleep, diet and activity', transformedValue: 'Wellness preferences', description: 'Personal behavior and health context.' },
  { id: 'grades', label: 'Grades', category: 'education', sensitivity: 'high', icon: 'A', rawValue: 'Academic records', transformedValue: 'Skill level', description: 'Academic performance information.' },
  { id: 'learning', label: 'Learning behavior', category: 'education', sensitivity: 'medium', icon: '⌁', rawValue: 'Session behavior', transformedValue: 'Learning pace', description: 'Patterns in how you learn.' },
]

const field = (assetId: string, necessity: 'required' | 'optional' | 'excessive', reason: string, recommendedForm: string, defaultShare = false) => ({ assetId, necessity, reason, recommendedForm, defaultShare })

export const scenarios: Scenario[] = [
  {
    id: 'finance', name: 'Financial AI', requester: 'AI Financial Assistant', requesterInitials: 'FA', purpose: 'Personalized financial recommendations', accent: '#81f4d5', duration: 30, thirdPartySharing: true,
    requestedFields: [
      field('age', 'required', 'Supports age-appropriate financial guidance.', 'Age range 18–25', true),
      field('income', 'required', 'Helps calculate an affordable savings plan.', 'Income range ₹75K–₹1L', true),
      field('transactions', 'required', 'Needed to identify spending patterns and recurring costs.', 'Transaction category patterns', true),
      field('purchase-history', 'required', 'Can improve budget category accuracy.', 'Spend categories only'),
      field('email', 'required', 'Provides account alerts and sign-in recovery.', 'Alias email'),
      field('phone', 'optional', 'May be used for security notifications.', 'Do not share'),
      field('employer', 'optional', 'May help tailor workplace benefit suggestions.', 'Industry only'),
      field('device', 'optional', 'Used to optimize app compatibility.', 'Basic compatibility signal'),
      field('contacts', 'excessive', 'The requester does not explain why contacts are needed.', 'Do not share'),
      field('location', 'excessive', 'Local offers do not require your location history.', 'City-level location'),
      field('address', 'excessive', 'A home address is not required for recommendations.', 'Do not share'),
    ],
  },
  {
    id: 'health', name: 'Healthcare AI', requester: 'CarePath AI', requesterInitials: 'CA', purpose: 'Personalized wellness insights', accent: '#c7a6ff', duration: 14, thirdPartySharing: false,
    requestedFields: [
      field('age', 'required', 'Age affects general wellness guidance.', 'Age range 18–25', true),
      field('medical', 'required', 'Relevant history supports safer guidance.', 'Relevant wellness signal', true),
      field('lifestyle', 'required', 'Lifestyle context is needed for recommendations.', 'Wellness preferences', true),
      field('location', 'optional', 'Can suggest nearby facilities.', 'City-level location'),
      field('email', 'optional', 'Can deliver reports.', 'Alias email'),
      field('contacts', 'excessive', 'Your contacts do not affect wellness insights.', 'Do not share'),
      field('address', 'excessive', 'A precise address is not needed.', 'Do not share'),
    ],
  },
  {
    id: 'shopping', name: 'Shopping AI', requester: 'Curate AI', requesterInitials: 'CU', purpose: 'More relevant product discovery', accent: '#f8be72', duration: 7, thirdPartySharing: true,
    requestedFields: [
      field('purchase-history', 'required', 'Past categories help surface useful products.', 'Spend categories', true),
      field('location', 'required', 'City is useful for local availability.', 'Delhi', true),
      field('age', 'optional', 'May adjust age-restricted products.', 'Age range 18–25'),
      field('email', 'optional', 'May send a wishlist.', 'Alias email'),
      field('income', 'excessive', 'Exact income is not needed to recommend products.', 'Do not share'),
      field('contacts', 'excessive', 'Contacts are unrelated to product discovery.', 'Do not share'),
    ],
  },
  {
    id: 'education', name: 'Education AI', requester: 'LearnLoop AI', requesterInitials: 'LL', purpose: 'Adaptive study planning', accent: '#78baff', duration: 60, thirdPartySharing: false,
    requestedFields: [
      field('grades', 'required', 'Current ability level helps set an appropriate plan.', 'Skill level', true),
      field('learning', 'required', 'Learning pace improves adaptive activities.', 'Learning pace', true),
      field('age', 'required', 'Supports age-appropriate content.', 'Age range 18–25', true),
      field('email', 'optional', 'May save plan reminders.', 'Alias email'),
      field('location', 'excessive', 'Location does not affect study planning.', 'Do not share'),
      field('contacts', 'excessive', 'Contacts are not needed for study planning.', 'Do not share'),
    ],
  },
]

export const getAsset = (id: string) => dataAssets.find(asset => asset.id === id)!
