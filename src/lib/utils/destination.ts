// Legacy exports for backward compatibility
export const CATEGORY_LABELS = {
  TEMPLE: 'Temples',
  HISTORICAL_MONUMENT: 'Historical Monuments',
  WATERFALL: 'Waterfalls',
  LAKE: 'Lakes',
  BEACH: 'Beaches',
  MOUNTAIN_HILL: 'Mountains & Hills',
  FOREST_WILDLIFE: 'Wildlife & Forests',
  CULTURAL_HERITAGE: 'Cultural Heritage',
  ADVENTURE: 'Adventure',
  FOOD_EXPERIENCE: 'Food Experiences',
  HIDDEN_GEM: 'Hidden Gems',
  RELIGIOUS_OTHER: 'Religious Sites',
  MUSEUM: 'Museums',
  FORT: 'Forts',
  PALACE: 'Palaces',
  CAVE: 'Caves',
  ISLAND: 'Islands',
  RIVER: 'Rivers',
  DAM_RESERVOIR: 'Dams & Reservoirs',
  VIEWPOINT: 'Viewpoints',
  PARK_GARDEN: 'Parks & Gardens',
  OTHER: 'Other',
}

export const CATEGORY_ICONS = {
  TEMPLE: '🕉️',
  HISTORICAL_MONUMENT: '🏛️',
  WATERFALL: '💧',
  LAKE: '🌊',
  BEACH: '🏖️',
  MOUNTAIN_HILL: '🏔️',
  FOREST_WILDLIFE: '🌳',
  CULTURAL_HERITAGE: '🎭',
  ADVENTURE: '🧗',
  FOOD_EXPERIENCE: '🍛',
  HIDDEN_GEM: '✨',
  RELIGIOUS_OTHER: '⛪',
  MUSEUM: '🏛️',
  FORT: '🏰',
  PALACE: '🏯',
  CAVE: '🕳️',
  ISLAND: '🏝️',
  RIVER: '🌊',
  DAM_RESERVOIR: '🚧',
  VIEWPOINT: '🌅',
  PARK_GARDEN: '🌸',
  OTHER: '📍',
}

export const CATEGORY_COLORS = {
  TEMPLE: 'bg-amber-100 text-amber-700 border-amber-200',
  HISTORICAL_MONUMENT: 'bg-orange-100 text-orange-700 border-orange-200',
  WATERFALL: 'bg-blue-100 text-blue-700 border-blue-200',
  LAKE: 'bg-cyan-100 text-cyan-700 border-cyan-200',
  BEACH: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  MOUNTAIN_HILL: 'bg-green-100 text-green-700 border-green-200',
  FOREST_WILDLIFE: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  CULTURAL_HERITAGE: 'bg-purple-100 text-purple-700 border-purple-200',
  ADVENTURE: 'bg-red-100 text-red-700 border-red-200',
  FOOD_EXPERIENCE: 'bg-pink-100 text-pink-700 border-pink-200',
  HIDDEN_GEM: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  RELIGIOUS_OTHER: 'bg-violet-100 text-violet-700 border-violet-200',
  MUSEUM: 'bg-gray-100 text-gray-700 border-gray-200',
  FORT: 'bg-stone-100 text-stone-700 border-stone-200',
  PALACE: 'bg-rose-100 text-rose-700 border-rose-200',
  CAVE: 'bg-slate-100 text-slate-700 border-slate-200',
  ISLAND: 'bg-teal-100 text-teal-700 border-teal-200',
  RIVER: 'bg-sky-100 text-sky-700 border-sky-200',
  DAM_RESERVOIR: 'bg-gray-100 text-gray-700 border-gray-200',
  VIEWPOINT: 'bg-lime-100 text-lime-700 border-lime-200',
  PARK_GARDEN: 'bg-light-green-100 text-light-green-700 border-light-green-200',
  OTHER: 'bg-gray-100 text-gray-700 border-gray-200',
}

// New naming convention exports (aliases for backward compatibility)
export const destinationCategoryLabels: Record<string, string> = CATEGORY_LABELS
export const destinationCategoryIcons: Record<string, string> = CATEGORY_ICONS
export const destinationCategoryColors: Record<string, string> = CATEGORY_COLORS

export function formatVerificationStatus(status: string): string {
  switch (status) {
    case 'VERIFIED':
      return 'Verified'
    case 'UNVERIFIED':
      return 'Unverified'
    case 'OUTDATED':
      return 'Outdated'
    case 'PENDING':
      return 'Pending'
    default:
      return status
  }
}

// Alias for backward compatibility
export const getVerificationStatusLabel = formatVerificationStatus

export function getVerificationStatusColor(status: string): 'default' | 'secondary' | 'outline' | 'destructive' {
  switch (status) {
    case 'VERIFIED':
      return 'default'
    case 'UNVERIFIED':
      return 'secondary'
    case 'OUTDATED':
      return 'destructive'
    case 'PENDING':
      return 'outline'
    default:
      return 'outline'
  }
}

export function getCategoryColor(category: string): string {
  return destinationCategoryColors[category] || 'bg-gray-100 text-gray-700 border-gray-200'
}

export function getCategoryIcon(category: string): string {
  return destinationCategoryIcons[category] || '📍'
}

export function getCategoryLabel(category: string): string {
  return destinationCategoryLabels[category] || category
}

// Alias for backward compatibility
export const getCategoryLabelLegacy = getCategoryLabel

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`
  }
  return `${km.toFixed(1)} km`
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (mins === 0) {
    return `${hours}h`
  }
  return `${hours}h ${mins}m`
}