'use client'

import { useState } from 'react'
import { MapPin, Plus, Trash2, GripVertical, Calendar, Clock, Map, Save, Share2, Download } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/utils/cn'

interface ItineraryStop {
  id: string
  destinationId?: string
  name: string
  latitude?: number
  longitude?: number
  address?: string
  startTime: string
  endTime: string
  durationMinutes: number
  travelFromPreviousMin?: number
  travelFromPreviousKm?: number
  transportMode?: string
  notes?: string
  sortOrder: number
}

interface ItineraryDay {
  id: string
  dayNumber: number
  date: Date
  notes: string
  stops: ItineraryStop[]
}

interface Itinerary {
  id: string
  name: string
  description: string
  startDate: Date
  endDate: Date
  startLocation: string
  startLat: number
  startLng: number
  days: ItineraryDay[]
}

const mockDestinations = [
  { id: '1', name: 'Ramappa Temple', latitude: 18.2556, longitude: 79.9432, address: 'Palampet, Mulugu' },
  { id: '2', name: 'Golconda Fort', latitude: 17.3833, longitude: 78.4011, address: 'Hyderabad' },
  { id: '3', name: 'Warangal Fort', latitude: 17.9689, longitude: 79.5941, address: 'Warangal' },
  { id: '4', name: 'Laknavaram Lake', latitude: 18.1892, longitude: 80.0678, address: 'Mulugu' },
  { id: '5', name: 'Bogatha Waterfalls', latitude: 18.3722, longitude: 80.1234, address: 'Jayashankar Bhupalpally' },
  { id: '6', name: 'Yadadri Temple', latitude: 17.5833, longitude: 78.9333, address: 'Yadadri Bhuvanagiri' },
  { id: '7', name: 'Thousand Pillar Temple', latitude: 18.0000, longitude: 79.5833, address: 'Hanumakonda' },
  { id: '8', name: 'Bhadrachalam Temple', latitude: 17.6667, longitude: 80.6333, address: 'Bhadradri Kothagudem' },
  { id: '9', name: 'Ethipothala Falls', latitude: 16.55, longitude: 79.3, address: 'Nalgonda' },
  { id: '10', name: 'Kuntala Waterfalls', latitude: 19.5, longitude: 78.5, address: 'Adilabad' },
]

export default function PlannerPage() {
  const [itinerary, setItinerary] = useState<Itinerary>({
    id: 'new',
    name: '',
    description: '',
    startDate: new Date(),
    endDate: new Date(Date.now() + 86400000),
    startLocation: 'Hyderabad, Telangana',
    startLat: 17.3850,
    startLng: 78.4867,
    days: [
      {
        id: 'day-1',
        dayNumber: 1,
        date: new Date(),
        notes: '',
        stops: [],
      },
    ],
  })
  const [activeDay, setActiveDay] = useState(0)
  const [showDestinationModal, setShowDestinationModal] = useState(false)
  const [selectedStopIndex, setSelectedStopIndex] = useState<number | null>(null)

  const addDay = () => {
    const newDay: ItineraryDay = {
      id: `day-${Date.now()}`,
      dayNumber: itinerary.days.length + 1,
      date: new Date(itinerary.days[itinerary.days.length - 1].date.getTime() + 86400000),
      notes: '',
      stops: [],
    }
    setItinerary({ ...itinerary, days: [...itinerary.days, newDay] })
  }

  const removeDay = (dayId: string) => {
    if (itinerary.days.length <= 1) return
    setItinerary({
      ...itinerary,
      days: itinerary.days.filter(d => d.id !== dayId).map((d, i) => ({ ...d, dayNumber: i + 1 })),
    })
  }

  const addStop = (dayIndex: number) => {
    const newStop: ItineraryStop = {
      id: `stop-${Date.now()}`,
      name: '',
      startTime: '09:00',
      endTime: '10:00',
      durationMinutes: 60,
      sortOrder: itinerary.days[dayIndex].stops.length,
    }
    const newDays = [...itinerary.days]
    newDays[dayIndex] = {
      ...newDays[dayIndex],
      stops: [...newDays[dayIndex].stops, newStop],
    }
    setItinerary({ ...itinerary, days: newDays })
    setShowDestinationModal(true)
    setSelectedStopIndex(newDays[dayIndex].stops.length)
  }

  const updateStop = (dayIndex: number, stopIndex: number, updates: Partial<ItineraryStop>) => {
    const newDays = [...itinerary.days]
    newDays[dayIndex] = {
      ...newDays[dayIndex],
      stops: newDays[dayIndex].stops.map((stop, i) => (i === stopIndex ? { ...stop, ...updates } : stop)),
    }
    setItinerary({ ...itinerary, days: newDays })
  }

  const removeStop = (dayIndex: number, stopIndex: number) => {
    const newDays = [...itinerary.days]
    newDays[dayIndex] = {
      ...newDays[dayIndex],
      stops: newDays[dayIndex].stops.filter((_, i) => i !== stopIndex).map((s, i) => ({ ...s, sortOrder: i })),
    }
    setItinerary({ ...itinerary, days: newDays })
  }

  const selectDestination = (dest: typeof mockDestinations[0]) => {
    if (selectedStopIndex !== null && activeDay < itinerary.days.length) {
      updateStop(activeDay, selectedStopIndex, {
        destinationId: dest.id,
        name: dest.name,
        latitude: dest.latitude,
        longitude: dest.longitude,
        address: dest.address,
      })
    }
    setShowDestinationModal(false)
    setSelectedStopIndex(null)
  }

  const handleSave = () => {
    // Save to localStorage or API
    const saved = localStorage.getItem('savedItineraries') || '[]'
    const itineraries = JSON.parse(saved)
    const newItinerary = { ...itinerary, id: `itin-${Date.now()}`, createdAt: new Date().toISOString() }
    itineraries.push(newItinerary)
    localStorage.setItem('savedItineraries', JSON.stringify(itineraries))
    alert('Itinerary saved!')
  }

  const handleExport = () => {
    const dataStr = JSON.stringify(itinerary, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${itinerary.name || 'itinerary'}.json`
    link.click()
  }

  const totalDuration = itinerary.days.reduce((sum, day) =>
    sum + day.stops.reduce((s, stop) => s + stop.durationMinutes, 0), 0
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold text-india-navy">Travel Planner</h1>
              <p className="text-sm text-gray-500">Create your perfect multi-day itinerary</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" icon={<Download className="w-4 h-4" />}>Export</Button>
              <Button variant="outline" icon={<Share2 className="w-4 h-4" />}>Share</Button>
              <Button onClick={handleSave} icon={<Save className="w-4 h-4" />}>Save Itinerary</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Itinerary Header Form */}
        <Card className="mb-6 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Input
              label="Trip Name"
              placeholder="e.g., Telangana Heritage Tour"
              value={itinerary.name}
              onChange={(e) => setItinerary({ ...itinerary, name: e.target.value })}
            />
            <Input
              label="Start Date"
              type="date"
              value={itinerary.startDate.toISOString().split('T')[0]}
              onChange={(e) => setItinerary({ ...itinerary, startDate: new Date(e.target.value) })}
            />
            <Input
              label="End Date"
              type="date"
              value={itinerary.endDate.toISOString().split('T')[0]}
              onChange={(e) => setItinerary({ ...itinerary, endDate: new Date(e.target.value) })}
            />
            <Input
              label="Starting From"
              placeholder="e.g., Hyderabad, Telangana"
              value={itinerary.startLocation}
              onChange={(e) => setItinerary({ ...itinerary, startLocation: e.target.value })}
            />
          </div>
          <Input
            label="Description"
            placeholder="Brief description of your trip..."
            value={itinerary.description}
            onChange={(e) => setItinerary({ ...itinerary, description: e.target.value })}
            className="mt-4"
          />
        </Card>

        {/* Days Tabs */}
        <div className="mb-6 overflow-x-auto">
          <div className="flex gap-2 min-w-max" role="tablist">
            {itinerary.days.map((day, index) => (
              <button
                key={day.id}
                onClick={() => setActiveDay(index)}
                role="tab"
                aria-selected={activeDay === index}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors',
                  activeDay === index
                    ? 'bg-india-saffron text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-100'
                )}
              >
                Day {day.dayNumber} - {day.date.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}
                {itinerary.days.length > 1 && (
                  <button
                    onClick={(e) => { e.stopPropagation(); removeDay(day.id) }}
                    className="ml-2 text-white/70 hover:text-white"
                    aria-label="Remove day"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </button>
            ))}
            <button
              onClick={addDay}
              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-india-saffron hover:bg-gray-100 transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4 mr-1" /> Add Day
            </button>
          </div>
        </div>

        {/* Active Day Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Stops List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-india-navy">
                Day {itinerary.days[activeDay]?.dayNumber} - {itinerary.days[activeDay]?.date.toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              </h2>
              <Button size="sm" onClick={() => addStop(activeDay)} icon={<Plus className="w-4 h-4" />}>
                Add Stop
              </Button>
            </div>

            <Input
              label="Day Notes"
              placeholder="Notes for this day..."
              value={itinerary.days[activeDay]?.notes || ''}
              onChange={(e) => {
                const newDays = [...itinerary.days]
                newDays[activeDay] = { ...newDays[activeDay]!, notes: e.target.value }
                setItinerary({ ...itinerary, days: newDays })
              }}
              className="mb-4"
            />

            {itinerary.days[activeDay]?.stops.length === 0 ? (
              <Card className="p-8 text-center">
                <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-india-navy mb-2">No stops planned yet</h3>
                <p className="text-gray-500 mb-4">Add destinations, restaurants, or activities to build your day</p>
                <Button onClick={() => addStop(activeDay)} icon={<Plus className="w-4 h-4" />}>
                  Add First Stop
                </Button>
              </Card>
            ) : (
              <div className="space-y-3">
                {itinerary.days[activeDay]?.stops.map((stop, stopIndex) => (
                  <Card key={stop.id} className="p-4 relative">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-india-saffron/10 flex items-center justify-center text-india-saffron font-bold text-sm">
                        {stopIndex + 1}
                      </div>
                      <div className="flex-1 space-y-3">
                        {/* Destination Selector */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <Input
                            label="Destination / Place"
                            placeholder="Select or type a place..."
                            value={stop.name}
                            onChange={(e) => updateStop(activeDay, stopIndex, { name: e.target.value })}
                          />
                          <Input
                            label="Start Time"
                            type="time"
                            value={stop.startTime}
                            onChange={(e) => updateStop(activeDay, stopIndex, { startTime: e.target.value })}
                          />
                          <Input
                            label="End Time"
                            type="time"
                            value={stop.endTime}
                            onChange={(e) => updateStop(activeDay, stopIndex, { endTime: e.target.value })}
                          />
                        </div>

                        {/* Duration & Transport */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                          <Input
                            label="Duration (min)"
                            type="number"
                            value={stop.durationMinutes}
                            onChange={(e) => updateStop(activeDay, stopIndex, { durationMinutes: parseInt(e.target.value) || 0 })}
                          />
                          <Input
                            label="Travel Time (min)"
                            type="number"
                            value={stop.travelFromPreviousMin || 0}
                            onChange={(e) => updateStop(activeDay, stopIndex, { travelFromPreviousMin: parseInt(e.target.value) || 0 })}
                          />
                          <Input
                            label="Distance (km)"
                            type="number"
                            step="0.1"
                            value={stop.travelFromPreviousKm || 0}
                            onChange={(e) => updateStop(activeDay, stopIndex, { travelFromPreviousKm: parseFloat(e.target.value) || 0 })}
                          />
                          <Input
                            label="Transport"
                            placeholder="car, bus, walk..."
                            value={stop.transportMode || ''}
                            onChange={(e) => updateStop(activeDay, stopIndex, { transportMode: e.target.value })}
                          />
                        </div>

                        {/* Address & Notes */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <Input
                            label="Address"
                            placeholder="Address or landmark"
                            value={stop.address || ''}
                            onChange={(e) => updateStop(activeDay, stopIndex, { address: e.target.value })}
                          />
                          <Input
                            label="Notes"
                            placeholder="Additional notes..."
                            value={stop.notes || ''}
                            onChange={(e) => updateStop(activeDay, stopIndex, { notes: e.target.value })}
                          />
                        </div>

                        {/* Quick Add from Suggestions */}
                        <div className="pt-2 border-t">
                          <p className="text-sm text-gray-500 mb-2">Quick add from Telangana destinations:</p>
                          <div className="flex flex-wrap gap-2">
                            {mockDestinations.slice(0, 6).map((dest) => (
                              <button
                                key={dest.id}
                                onClick={() => selectDestination(dest)}
                                className="px-3 py-1 text-xs bg-gray-100 hover:bg-india-saffron/10 hover:text-india-saffron rounded-full transition-colors"
                              >
                                {dest.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => removeStop(activeDay, stopIndex)}
                        className="text-gray-400 hover:text-red-500 p-2"
                        aria-label="Remove stop"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Map & Summary Sidebar */}
          <div className="space-y-6">
            {/* Map Placeholder */}
            <Card className="p-6">
              <h3 className="font-semibold text-india-navy mb-4 flex items-center gap-2">
                <Map className="w-5 h-5" />
                Route Map
              </h3>
              <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <MapPin className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p>Interactive map coming soon</p>
                  <p className="text-sm">Shows route between stops</p>
                </div>
              </div>
            </Card>

            {/* Trip Summary */}
            <Card className="p-6">
              <h3 className="font-semibold text-india-navy mb-4">Trip Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Total Days</span>
                  <span className="font-medium text-india-navy">{itinerary.days.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Total Stops</span>
                  <span className="font-medium text-india-navy">
                    {itinerary.days.reduce((sum, day) => sum + day.stops.length, 0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Total Duration</span>
                  <span className="font-medium text-india-navy">
                    {Math.floor(totalDuration / 60)}h {totalDuration % 60}m
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Start Location</span>
                  <span className="font-medium text-india-navy text-right max-w-[150px] truncate block">
                    {itinerary.startLocation}
                  </span>
                </div>
              </div>
            </Card>

            {/* Saved Itineraries */}
            <Card className="p-6">
              <h3 className="font-semibold text-india-navy mb-4">Saved Itineraries</h3>
              <div className="space-y-2">
                {(() => {
                  try {
                    const saved = JSON.parse(localStorage.getItem('savedItineraries') || '[]')
                    return saved.slice(-5).reverse().map((itin: any) => (
                      <button
                        key={itin.id}
                        onClick={() => {
                          setItinerary({
                            ...itin,
                            startDate: new Date(itin.startDate),
                            endDate: new Date(itin.endDate),
                            days: itin.days.map((d: any) => ({
                              ...d,
                              date: new Date(d.date),
                              stops: d.stops.map((s: any) => ({ ...s }))
                            }))
                          })
                        }}
                        className="w-full text-left p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                      >
                        <p className="font-medium text-india-navy text-sm">{itin.name}</p>
                        <p className="text-xs text-gray-500">{itin.days.length} days • {new Date(itin.createdAt).toLocaleDateString()}</p>
                      </button>
                    ))
                  } catch {
                    return []
                  }
                })()}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Destination Selection Modal */}
      {showDestinationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-xl font-bold text-india-navy">Select Destination</h3>
                <button onClick={() => setShowDestinationModal(false)} className="text-gray-400 hover:text-gray-600">
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
              <Input
                placeholder="Search destinations..."
                className="mb-4"
                onChange={(e) => {}}
              />
              <div className="grid gap-2 max-h-96 overflow-y-auto">
                {mockDestinations.map((dest) => (
                  <button
                    key={dest.id}
                    onClick={() => selectDestination(dest)}
                    className="p-3 text-left rounded-lg border border-gray-200 hover:border-india-saffron/50 hover:bg-india-saffron/5 transition-colors"
                  >
                    <p className="font-medium text-india-navy">{dest.name}</p>
                    <p className="text-sm text-gray-500">{dest.address}</p>
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}