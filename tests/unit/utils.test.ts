import { cn } from '@/lib/utils/cn'
import { formatDistance, formatDuration, getVerificationStatusColor, getVerificationStatusLabel, CATEGORY_LABELS, CATEGORY_COLORS } from '@/lib/utils/destination'

describe('cn utility', () => {
  test('joins class names', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c')
  })

  test('handles conditional classes', () => {
    expect(cn('base', true && 'conditional', false && 'not-included')).toBe('base conditional')
  })

  test('merges tailwind classes', () => {
    expect(cn('px-4 py-2', 'px-6')).toBe('py-2 px-6')
  })

  test('handles empty input', () => {
    expect(cn()).toBe('')
  })
})

describe('formatDistance', () => {
  test('formats meters for distances < 1km', () => {
    expect(formatDistance(0.5)).toBe('500 m')
    expect(formatDistance(0.001)).toBe('1 m')
  })

  test('formats kilometers with 1 decimal for < 10km', () => {
    expect(formatDistance(1)).toBe('1.0 km')
    expect(formatDistance(5.5)).toBe('5.5 km')
    expect(formatDistance(9.9)).toBe('9.9 km')
  })

  test('formats kilometers as whole numbers for >= 10km', () => {
    expect(formatDistance(10)).toBe('10 km')
    expect(formatDistance(100.7)).toBe('101 km')
    expect(formatDistance(500)).toBe('500 km')
  })
})

describe('formatDuration', () => {
  test('formats minutes for < 60 min', () => {
    expect(formatDuration(30)).toBe('30 min')
    expect(formatDuration(59)).toBe('59 min')
  })

  test('formats hours for exact hours', () => {
    expect(formatDuration(60)).toBe('1h')
    expect(formatDuration(120)).toBe('2h')
    expect(formatDuration(180)).toBe('3h')
  })

  test('formats hours and minutes', () => {
    expect(formatDuration(90)).toBe('1h 30m')
    expect(formatDuration(150)).toBe('2h 30m')
    expect(formatDuration(75)).toBe('1h 15m')
  })
})

describe('Verification Status', () => {
  test('getVerificationStatusColor returns correct colors', () => {
    expect(getVerificationStatusColor('VERIFIED')).toContain('green')
    expect(getVerificationStatusColor('UNVERIFIED')).toContain('red')
    expect(getVerificationStatusColor('OUTDATED')).toContain('yellow')
    expect(getVerificationStatusColor('PENDING')).toContain('gray')
    expect(getVerificationStatusColor('UNKNOWN')).toContain('gray')
  })

  test('getVerificationStatusLabel returns correct labels', () => {
    expect(getVerificationStatusLabel('VERIFIED')).toBe('Verified')
    expect(getVerificationStatusLabel('UNVERIFIED')).toBe('Not Verified')
    expect(getVerificationStatusLabel('OUTDATED')).toBe('Outdated')
    expect(getVerificationStatusLabel('PENDING')).toBe('Pending Verification')
    expect(getVerificationStatusLabel('UNKNOWN')).toBe('Pending Verification')
  })
})

describe('Category Labels', () => {
  test('all categories have labels', () => {
    expect(CATEGORY_LABELS.TEMPLE).toBe('Temples')
    expect(CATEGORY_LABELS.HISTORICAL_MONUMENT).toBe('Historical Monuments')
    expect(CATEGORY_LABELS.WATERFALL).toBe('Waterfalls')
    expect(CATEGORY_LABELS.LAKE).toBe('Lakes')
    expect(CATEGORY_LABELS.BEACH).toBe('Beaches')
    expect(CATEGORY_LABELS.MOUNTAIN_HILL).toBe('Mountains & Hills')
    expect(CATEGORY_LABELS.FOREST_WILDLIFE).toBe('Forests & Wildlife')
    expect(CATEGORY_LABELS.CULTURAL_HERITAGE).toBe('Cultural Heritage')
    expect(CATEGORY_LABELS.ADVENTURE).toBe('Adventure')
    expect(CATEGORY_LABELS.FOOD_EXPERIENCE).toBe('Food Experiences')
    expect(CATEGORY_LABELS.HIDDEN_GEM).toBe('Hidden Gems')
    expect(CATEGORY_LABELS.RELIGIOUS_OTHER).toBe('Religious Sites')
    expect(CATEGORY_LABELS.MUSEUM).toBe('Museums')
    expect(CATEGORY_LABELS.FORT).toBe('Forts')
    expect(CATEGORY_LABELS.PALACE).toBe('Palaces')
    expect(CATEGORY_LABELS.CAVE).toBe('Caves')
    expect(CATEGORY_LABELS.ISLAND).toBe('Islands')
    expect(CATEGORY_LABELS.RIVER).toBe('Rivers')
    expect(CATEGORY_LABELS.DAM_RESERVOIR).toBe('Dams & Reservoirs')
    expect(CATEGORY_LABELS.VIEWPOINT).toBe('Viewpoints')
    expect(CATEGORY_LABELS.PARK_GARDEN).toBe('Parks & Gardens')
    expect(CATEGORY_LABELS.OTHER).toBe('Other')
  })

  test('all categories have colors', () => {
    expect(CATEGORY_COLORS.TEMPLE).toContain('saffron')
    expect(CATEGORY_COLORS.WATERFALL).toContain('monsoon')
    expect(CATEGORY_COLORS.FOREST_WILDLIFE).toContain('green')
    expect(CATEGORY_COLORS.BEACH).toContain('sunset')
    expect(CATEGORY_COLORS.HIDDEN_GEM).toContain('purple')
  })
})

describe('CATEGORY_LABELS completeness', () => {
  test('has all DestinationCategory enum values', () => {
    const categories = [
      'TEMPLE', 'HISTORICAL_MONUMENT', 'WATERFALL', 'LAKE', 'BEACH',
      'MOUNTAIN_HILL', 'FOREST_WILDLIFE', 'CULTURAL_HERITAGE', 'ADVENTURE',
      'FOOD_EXPERIENCE', 'HIDDEN_GEM', 'RELIGIOUS_OTHER', 'MUSEUM',
      'FORT', 'PALACE', 'CAVE', 'ISLAND', 'RIVER', 'DAM_RESERVOIR',
      'VIEWPOINT', 'PARK_GARDEN', 'OTHER'
    ]

    categories.forEach(cat => {
      expect(CATEGORY_LABELS[cat as keyof typeof CATEGORY_LABELS]).toBeDefined()
      expect(CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS]).toBeDefined()
    })
  })
})