import { DestinationCategory, VerificationStatus, StateType, UserRole } from '@prisma/client'

export interface Destination {
  id: string
  name: string
  slug: string
  category: DestinationCategory
  subCategory: string | null
  stateId: string
  state: State
  districtId: string
  district: District
  cityId: string | null
  city: City | null
  address: string | null
  latitude: number
  longitude: number
  shortDescription: string
  fullDescription: string | null
  history: string | null
  significance: string | null
  bestTimeToVisit: string | null
  visitDuration: string | null
  visitingHours: string | null
  entryFee: string | null
  entryFeeVerified: boolean
  howToReachRoad: string | null
  nearestRailway: string | null
  nearestAirport: string | null
  localTransport: string | null
  facilities: string[]
  accessibility: string | null
  accommodation: string | null
  foodOptions: string | null
  images: DestinationImage[]
  nearbyDestinations: DestinationNearby[]
  travelTips: string | null
  safetyInfo: string | null
  officialWebsite: string | null
  sourceReferences: string[]
  lastVerifiedDate: Date | null
  verificationStatus: VerificationStatus
  metaTitle: string | null
  metaDescription: string | null
  keywords: string[]
  viewCount: number
  saveCount: number
  isFeatured: boolean
  isHiddenGem: boolean
  isPublished: boolean
  publishedAt: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface State {
  id: string
  name: string
  slug: string
  code: string
  type: StateType
  countryId: string
  country: Country
  districts: District[]
  destinations: Destination[]
  description: string | null
  shortIntro: string | null
  heroImage: string | null
  destinationCount: number
  isLaunched: boolean
  sortOrder: number
  createdAt: Date
  updatedAt: Date
}

export interface District {
  id: string
  name: string
  slug: string
  stateId: string
  state: State
  cities: City[]
  destinations: Destination[]
  description: string | null
  heroImage: string | null
  destinationCount: number
  latitude: number | null
  longitude: number | null
  createdAt: Date
  updatedAt: Date
}

export interface City {
  id: string
  name: string
  slug: string
  districtId: string
  district: District
  destinations: Destination[]
  latitude: number | null
  longitude: number | null
  createdAt: Date
  updatedAt: Date
}

export interface Country {
  id: string
  name: string
  code: string
  states: State[]
  createdAt: Date
  updatedAt: Date
}

export interface DestinationImage {
  id: string
  destinationId: string
  url: string
  altText: string
  caption: string | null
  isPrimary: boolean
  sortOrder: number
  credit: string | null
  license: string | null
  createdAt: Date
}

export interface DestinationNearby {
  id: string
  destinationId: string
  destination: Destination
  nearbyDestinationId: string
  nearbyDestination: Destination
  distanceKm: number
  travelTimeMinutes: number | null
  transportMode: string | null
}

export interface Itinerary {
  id: string
  userId: string
  name: string
  description: string | null
  startDate: Date
  endDate: Date
  startLocation: string | null
  startLat: number | null
  startLng: number | null
  isPublic: boolean
  totalDistanceKm: number | null
  estimatedCost: string | null
  createdAt: Date
  updatedAt: Date
  days: ItineraryDay[]
}

export interface ItineraryDay {
  id: string
  itineraryId: string
  dayNumber: number
  date: Date
  notes: string | null
  stops: ItineraryStop[]
}

export interface ItineraryStop {
  id: string
  dayId: string
  destinationId: string | null
  destination: Destination | null
  customName: string | null
  latitude: number | null
  longitude: number | null
  address: string | null
  startTime: string | null
  endTime: string | null
  durationMinutes: number | null
  travelFromPreviousKm: number | null
  travelFromPreviousMin: number | null
  transportMode: string | null
  notes: string | null
  sortOrder: number
}

export interface User {
  id: string
  email: string
  name: string | null
  image: string | null
  role: UserRole
  favorites: Favorite[]
  itineraries: Itinerary[]
  recentlyViewed: RecentlyViewed[]
  preferences: UserPreferences | null
  createdAt: Date
  updatedAt: Date
}

export interface Favorite {
  id: string
  userId: string
  destinationId: string
  destination: Destination
  createdAt: Date
}

export interface RecentlyViewed {
  id: string
  userId: string
  destinationId: string
  destination: Destination
  viewedAt: Date
}

export interface UserPreferences {
  id: string
  userId: string
  preferredCategories: DestinationCategory[]
  travelStyle: string | null
  budgetRange: string | null
  accessibilityNeeds: boolean
  notifications: boolean
  createdAt: Date
  updatedAt: Date
}

export interface TravelGuide {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string | null
  authorId: string
  author: User
  stateId: string | null
  state: State | null
  tags: string[]
  isPublished: boolean
  publishedAt: Date | null
  viewCount: number
  createdAt: Date
  updatedAt: Date
}

export interface HomepageSection {
  id: string
  key: string
  title: string
  content: string
  isActive: boolean
  sortOrder: number
  updatedAt: Date
}

export interface VerificationLog {
  id: string
  destinationId: string
  fieldName: string
  oldValue: string | null
  newValue: string
  sourceUrl: string | null
  sourceType: SourceType
  verifiedBy: string
  verifiedAt: Date
  notes: string | null
}

export type SourceType = 
  | 'OFFICIAL_WEBSITE'
  | 'GOVERNMENT_PORTAL'
  | 'TOURISM_BOARD'
  | 'UNESCO'
  | 'ASI'
  | 'FIELD_VISIT'
  | 'USER_REPORT'
  | 'OTHER'

export interface SearchFilters {
  q?: string
  state?: string
  district?: string
  category?: string
  subCategory?: string
  minBudget?: number
  maxBudget?: number
  familyFriendly?: boolean
  adventure?: boolean
  religious?: boolean
  nature?: boolean
  duration?: 'few-hours' | 'half-day' | 'full-day' | 'multi-day'
  accessibility?: string
  sort?: 'popularity' | 'name' | 'recent' | 'distance'
  lat?: number
  lng?: number
  radius?: number
  page?: number
  limit?: number
}

export interface SearchResult {
  destinations: Destination[]
  total: number
  page: number
  totalPages: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface MapBounds {
  north: number
  south: number
  east: number
  west: number
}

export interface Coordinates {
  lat: number
  lng: number
}

export interface PlaceSuggestion {
  id: string
  name: string
  type: 'destination' | 'state' | 'district' | 'city' | 'temple'
  slug: string
  state?: string
  district?: string
  category?: string
}