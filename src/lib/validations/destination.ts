import { z } from 'zod'

export const destinationCreateSchema = z.object({
  name: z.string().min(2).max(200),
  slug: z.string().min(2).max(200).regex(/^[a-z0-9-]+$/),
  category: z.enum([
    'TEMPLE', 'HISTORICAL_MONUMENT', 'WATERFALL', 'LAKE', 'BEACH',
    'MOUNTAIN_HILL', 'FOREST_WILDLIFE', 'CULTURAL_HERITAGE', 'ADVENTURE',
    'FOOD_EXPERIENCE', 'HIDDEN_GEM', 'RELIGIOUS_OTHER', 'MUSEUM',
    'FORT', 'PALACE', 'CAVE', 'ISLAND', 'RIVER', 'DAM_RESERVOIR',
    'VIEWPOINT', 'PARK_GARDEN', 'OTHER'
  ]),
  subCategory: z.string().optional(),
  stateId: z.string().cuid(),
  districtId: z.string().cuid(),
  cityId: z.string().cuid().optional(),
  address: z.string().max(500).optional(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  shortDescription: z.string().min(10).max(500),
  fullDescription: z.string().optional(),
  history: z.string().optional(),
  significance: z.string().optional(),
  bestTimeToVisit: z.string().optional(),
  visitDuration: z.string().optional(),
  visitingHours: z.string().optional(),
  entryFee: z.string().optional(),
  howToReachRoad: z.string().optional(),
  nearestRailway: z.string().optional(),
  nearestAirport: z.string().optional(),
  localTransport: z.string().optional(),
  facilities: z.array(z.string()).optional(),
  accessibility: z.string().optional(),
  accommodation: z.string().optional(),
  foodOptions: z.string().optional(),
  travelTips: z.string().optional(),
  safetyInfo: z.string().optional(),
  officialWebsite: z.string().url().optional().or(z.literal('')),
  sourceReferences: z.array(z.string().url()).optional(),
  metaTitle: z.string().max(60).optional(),
  metaDescription: z.string().max(160).optional(),
  keywords: z.array(z.string()).optional(),
})

export const destinationUpdateSchema = destinationCreateSchema.partial()

export const searchFiltersSchema = z.object({
  q: z.string().optional(),
  state: z.string().optional(),
  district: z.string().optional(),
  category: z.string().optional(),
  subCategory: z.string().optional(),
  minBudget: z.coerce.number().optional(),
  maxBudget: z.coerce.number().optional(),
  familyFriendly: z.coerce.boolean().optional(),
  adventure: z.coerce.boolean().optional(),
  religious: z.coerce.boolean().optional(),
  nature: z.coerce.boolean().optional(),
  duration: z.enum(['few-hours', 'half-day', 'full-day', 'multi-day']).optional(),
  accessibility: z.string().optional(),
  sort: z.enum(['popular', 'popularity', 'name', 'recent', 'distance']).optional(),
  lat: z.coerce.number().optional(),
  lng: z.coerce.number().optional(),
  radius: z.coerce.number().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(20),
})

export const itineraryCreateSchema = z.object({
  name: z.string().min(2).max(100),
  description: z.string().optional(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  startLocation: z.string().optional(),
  startLat: z.number().optional(),
  startLng: z.number().optional(),
  isPublic: z.boolean().default(false),
})

export const itineraryStopSchema = z.object({
  destinationId: z.string().cuid().optional(),
  customName: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  address: z.string().optional(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  durationMinutes: z.number().int().positive().optional(),
  transportMode: z.string().optional(),
  notes: z.string().optional(),
  sortOrder: z.number().int().default(0),
})

export type DestinationCreateInput = z.infer<typeof destinationCreateSchema>
export type DestinationUpdateInput = z.infer<typeof destinationUpdateSchema>
export type SearchFiltersInput = z.infer<typeof searchFiltersSchema>
export type ItineraryCreateInput = z.infer<typeof itineraryCreateSchema>
export type ItineraryStopInput = z.infer<typeof itineraryStopSchema>