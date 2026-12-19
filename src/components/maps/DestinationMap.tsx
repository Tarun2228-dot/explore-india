'use client'

import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapPin, Navigation } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { CATEGORY_COLORS } from '@/lib/utils/destination'

// Fix for Leaflet default marker icons - run only on client side
if (typeof window !== 'undefined') {
  delete (L.Icon.Default.prototype as any)._getIconUrl
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  })
}

interface MapMarker {
  id: string
  position: [number, number]
  name: string
  category: string
  slug: string
  image?: string
  distance?: number
  isSelected?: boolean
}

interface DestinationMapProps {
  center: [number, number]
  zoom?: number
  markers: MapMarker[]
  selectedMarkerId?: string
  onMarkerClick?: (marker: MapMarker) => void
  onMapClick?: (lat: number, lng: number) => void
  height?: string
  className?: string
  showZoomControl?: boolean
  showAttribution?: boolean
  interactive?: boolean
}

const CategoryMarker = ({ category, isSelected }: { category: string; isSelected?: boolean }) => {
  const color = CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS] || 'bg-gray-500'
  const bgColor = color.split(' ')[0].replace('bg-', '')
  const textColor = color.split(' ')[1].replace('text-', '')
  
  return (
    <div
      className={cn(
        'w-10 h-10 rounded-full border-3 border-white shadow-lg',
        'flex items-center justify-center',
        'transition-transform duration-200',
        isSelected ? 'scale-125' : 'hover:scale-110',
        bgColor.replace('500', isSelected ? '600' : '500')
      )}
      style={{ 
        backgroundColor: getCategoryBgColor(category),
        borderColor: '#ffffff'
      }}
    >
      <MapPin className="w-5 h-5 text-white" strokeWidth={2.5} />
    </div>
  )
}

function getCategoryBgColor(category: string): string {
  const colors: Record<string, string> = {
    TEMPLE: '#FF9933',
    HISTORICAL_MONUMENT: '#8B4513',
    WATERFALL: '#4A90D9',
    LAKE: '#009688',
    BEACH: '#FF6B35',
    MOUNTAIN_HILL: '#2E5D3A',
    FOREST_WILDLIFE: '#228B22',
    CULTURAL_HERITAGE: '#FFD700',
    ADVENTURE: '#FF6B35',
    FOOD_EXPERIENCE: '#D97A5A',
    HIDDEN_GEM: '#9B59B6',
    RELIGIOUS_OTHER: '#FF9933',
    MUSEUM: '#0B1D3A',
    FORT: '#C65D3A',
    PALACE: '#FFD700',
    CAVE: '#6B7280',
    ISLAND: '#26A69A',
    RIVER: '#4A90D9',
    DAM_RESERVOIR: '#1A3C6E',
    VIEWPOINT: '#FF6B35',
    PARK_GARDEN: '#138808',
  }
  return colors[category] || '#6B7280'
}

function MapInteractions({ 
  onMapClick, 
  markers,
  selectedMarkerId,
  onMarkerClick 
}: { 
  onMapClick?: (lat: number, lng: number) => void
  markers: MapMarker[]
  selectedMarkerId?: string
  onMarkerClick?: (marker: MapMarker) => void
}) {
  const map = useMapEvents({
    click(e) {
      if (onMapClick) {
        onMapClick(e.latlng.lat, e.latlng.lng)
      }
    },
  })

  return null
}

export function DestinationMap({
  center,
  zoom = 12,
  markers = [],
  selectedMarkerId,
  onMarkerClick,
  onMapClick,
  height = '500px',
  className,
  showZoomControl = true,
  showAttribution = true,
  interactive = true,
}: DestinationMapProps) {
  const mapRef = useRef<L.Map | null>(null)

  const handleMarkerClick = (marker: MapMarker, event: L.LeafletMouseEvent) => {
    event.originalEvent?.stopPropagation()
    onMarkerClick?.(marker)
  }

  return (
    <div className={cn('rounded-2xl overflow-hidden', className)} style={{ height }}>
      <MapContainer
        center={center}
        zoom={zoom}
        zoomControl={showZoomControl}
        attributionControl={showAttribution}
        className="w-full h-full"
        ref={mapRef}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {interactive && <MapInteractions 
          onMapClick={onMapClick} 
          markers={markers}
          selectedMarkerId={selectedMarkerId}
          onMarkerClick={onMarkerClick}
        />}

        {markers.map((marker) => (
          <Marker
            key={marker.id}
            position={marker.position}
            icon={L.divIcon({
              className: 'custom-div-icon',
              html: `
                <div class="${cn(
                  'w-10 h-10 rounded-full border-3 border-white shadow-lg',
                  'flex items-center justify-center',
                  'transition-transform duration-200',
                  marker.isSelected ? 'scale-125' : 'hover:scale-110'
                )}" style="background-color: ${getCategoryBgColor(marker.category)}; border-color: #ffffff;">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              `,
              iconSize: [40, 40],
              iconAnchor: [20, 40],
              popupAnchor: [0, -40],
            })}
          >
            <Popup
              className="custom-popup"
              offset={[0, -15]}
              closeButton={false}
            >
              <div className="p-2 min-w-[200px]">
                <div className="flex items-start gap-2">
                  {marker.image && (
                    <img 
                      src={marker.image} 
                      alt={marker.name}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 truncate">{marker.name}</h3>
                    <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-india-saffron/10 text-india-saffron">
                      {marker.category.replace(/_/g, ' ').toLowerCase()}
                    </span>
                    {marker.distance && (
                      <p className="mt-1 text-sm text-gray-500">
                        {marker.distance.toFixed(1)} km away
                      </p>
                    )}
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleMarkerClick(marker, e as any)
                  }}
                  className="mt-3 w-full py-2 px-3 bg-india-saffron text-white text-sm font-medium rounded-lg hover:bg-india-saffron-dark transition-colors"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

interface SimpleMapProps {
  latitude: number
  longitude: number
  zoom?: number
  height?: string
  className?: string
  markerTitle?: string
  markerCategory?: string
  showPopup?: boolean
}

export function SimpleMap({
  latitude,
  longitude,
  zoom = 15,
  height = '400px',
  className,
  markerTitle,
  markerCategory,
  showPopup = true,
}: SimpleMapProps) {
  const markers: MapMarker[] = [{
    id: 'main',
    position: [latitude, longitude],
    name: markerTitle || 'Location',
    category: markerCategory || 'OTHER',
    slug: '',
    isSelected: true,
  }]

  return (
    <DestinationMap
      center={[latitude, longitude]}
      zoom={zoom}
      markers={markers}
      height={height}
      className={className}
      interactive={false}
    />
  )
}

interface MapPickerProps {
  latitude: number
  longitude: number
  zoom?: number
  height?: string
  onSelect: (lat: number, lng: number) => void
  className?: string
}

export function MapPicker({
  latitude,
  longitude,
  zoom = 12,
  height = '500px',
  onSelect,
  className,
}: MapPickerProps) {
  const [markerPosition, setMarkerPosition] = useState<[number, number]>([latitude, longitude])

  const handleMapClick = (lat: number, lng: number) => {
    setMarkerPosition([lat, lng])
    onSelect(lat, lng)
  }

  const markers: MapMarker[] = [{
    id: 'picker',
    position: markerPosition,
    name: 'Selected Location',
    category: 'OTHER',
    slug: '',
    isSelected: true,
  }]

  return (
    <DestinationMap
      center={markerPosition}
      zoom={zoom}
      markers={markers}
      height={height}
      className={className}
      onMapClick={handleMapClick}
      interactive={true}
    />
  )
}