'use client'

import { ChevronRight, Home } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils/cn'

interface BreadcrumbItem {
  label: string
  href?: string
  isCurrent?: boolean
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
  className?: string
  separator?: React.ReactNode
}

export function Breadcrumb({ items, className, separator = <ChevronRight className="w-4 h-4" /> }: BreadcrumbProps) {
  return (
    <nav className={cn('flex items-center gap-2 text-sm', className)} aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 flex-wrap" role="list">
        <li>
          <Link
            href="/"
            className="flex items-center gap-1.5 text-gray-500 hover:text-india-saffron transition-colors"
            aria-label="Home"
          >
            <Home className="w-4 h-4" />
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {index < items.length - 1 || !item.isCurrent ? (
              <>
                <span className="text-gray-300" aria-hidden="true">{separator}</span>
                {item.href ? (
                  <Link
                    href={item.href}
                    className="text-gray-500 hover:text-india-saffron transition-colors font-medium"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-gray-500 font-medium">{item.label}</span>
                )}
              </>
            ) : (
              <>
                <span className="text-gray-300" aria-hidden="true">{separator}</span>
                <span
                  className="text-india-navy font-medium"
                  aria-current="page"
                >
                  {item.label}
                </span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function generateBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const segments = pathname.split('/').filter(Boolean)
  const items: BreadcrumbItem[] = []
  
  let currentPath = ''
  segments.forEach((segment, index) => {
    currentPath += `/${segment}`
    const isLast = index === segments.length - 1
    
    // Decode and format the segment
    const label = decodeURIComponent(segment)
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
    
    items.push({
      label,
      href: isLast ? undefined : currentPath,
      isCurrent: isLast,
    })
  })
  
  return items
}