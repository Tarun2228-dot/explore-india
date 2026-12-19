'use client'

import { useState, useCallback, useEffect, ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface CarouselProps {
  children: ReactNode[]
  className?: string
  autoplay?: boolean
  autoplayInterval?: number
  showArrows?: boolean
  showDots?: boolean
  infinite?: boolean
}

export function Carousel({
  children,
  className,
  autoplay = false,
  autoplayInterval = 5000,
  showArrows = true,
  showDots = true,
  infinite = true,
}: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const next = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => {
      const nextIndex = prev + 1
      if (nextIndex >= children.length) {
        return infinite ? 0 : prev
      }
      return nextIndex
    })
    setTimeout(() => setIsAnimating(false), 300)
  }, [children.length, infinite, isAnimating])

  const prev = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => {
      const prevIndex = prev - 1
      if (prevIndex < 0) {
        return infinite ? children.length - 1 : 0
      }
      return prevIndex
    })
    setTimeout(() => setIsAnimating(false), 300)
  }, [children.length, infinite, isAnimating])

  const goTo = useCallback((index: number) => {
    if (isAnimating || index === currentIndex) return
    if (index < 0 || index >= children.length) return
    setIsAnimating(true)
    setCurrentIndex(index)
    setTimeout(() => setIsAnimating(false), 300)
  }, [currentIndex, children.length, isAnimating])

  useEffect(() => {
    if (!autoplay) return
    const interval = setInterval(next, autoplayInterval)
    return () => clearInterval(interval)
  }, [autoplay, autoplayInterval, next])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') prev()
    if (e.key === 'ArrowRight') next()
  }

  return (
    <div
      className={cn('relative overflow-hidden', className)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Carousel"
    >
      <div
        className="flex transition-transform duration-300 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {children.map((child, index) => (
          <div key={index} className="w-full flex-shrink-0" style={{ width: '100%' }}>
            {child}
          </div>
        ))}
      </div>

      {showArrows && children.length > 1 && (
        <>
          <button
            onClick={prev}
            disabled={!infinite && currentIndex === 0}
            className={cn(
              'absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 backdrop-blur-sm',
              'text-india-navy shadow-lg hover:bg-white transition-all',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-india-saffron',
              !infinite && currentIndex === 0 && 'opacity-30 pointer-events-none'
            )}
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            disabled={!infinite && currentIndex === children.length - 1}
            className={cn(
              'absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 backdrop-blur-sm',
              'text-india-navy shadow-lg hover:bg-white transition-all',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-india-saffron',
              !infinite && currentIndex === children.length - 1 && 'opacity-30 pointer-events-none'
            )}
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {showDots && children.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2" role="tablist">
          {children.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={cn(
                'w-2 h-2 rounded-full transition-all duration-200',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-india-saffron',
                index === currentIndex
                  ? 'bg-india-saffron w-6'
                  : 'bg-white/70 hover:bg-white'
              )}
              role="tab"
              aria-selected={index === currentIndex}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

interface ImageCarouselProps {
  images: { url: string; alt: string; caption?: string }[]
  className?: string
  height?: string
  autoplay?: boolean
}

export function ImageCarousel({ images, className, height = '500px', autoplay = false }: ImageCarouselProps) {
  if (images.length === 0) {
    return (
      <div className={cn('bg-gray-100 rounded-2xl flex items-center justify-center', className)} style={{ height }}>
        <span className="text-gray-400">No images available</span>
      </div>
    )
  }

  return (
    <Carousel className={className} autoplay={autoplay} showArrows={images.length > 1} showDots={images.length > 1}>
      {images.map((image) => (
        <div key={image.url} className="relative">
          <img
            src={image.url}
            alt={image.alt}
            className="w-full h-full object-cover"
            style={{ height }}
          />
          {image.caption && (
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white">
              <p className="text-sm">{image.caption}</p>
            </div>
          )}
        </div>
      ))}
    </Carousel>
  )
}