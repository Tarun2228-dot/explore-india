'use client'

import { useState, ReactNode } from 'react'
import { cn } from '@/lib/utils/cn'

interface TabItem {
  value: string
  label: string
  icon?: ReactNode
  disabled?: boolean
  count?: number
}

interface TabsProps {
  tabs: TabItem[]
  activeTab: string
  onChange: (value: string) => void
  variant?: 'line' | 'pills' | 'enclosed'
  className?: string
  fullWidth?: boolean
}

export function Tabs({
  tabs,
  activeTab,
  onChange,
  variant = 'line',
  className,
  fullWidth = false,
}: TabsProps) {
  const variants = {
    line: 'border-b border-gray-200',
    pills: 'gap-1',
    enclosed: 'bg-gray-100 rounded-xl p-1',
  }

  return (
    <div className={cn('flex', variants[variant], fullWidth && 'w-full', className)} role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          role="tab"
          aria-selected={activeTab === tab.value}
          aria-controls={`${tab.value}-panel`}
          id={`${tab.value}-trigger`}
          onClick={() => !tab.disabled && onChange(tab.value)}
          disabled={tab.disabled}
          className={cn(
            'flex items-center justify-center gap-2 font-medium transition-all duration-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-india-saffron',
            tab.disabled && 'opacity-50 cursor-not-allowed',
            variant === 'line' &&
              'px-4 py-3 text-sm border-b-2 -mb-px ' +
                (activeTab === tab.value
                  ? 'border-india-saffron text-india-saffron'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200'),
            variant === 'pills' &&
              'px-4 py-2.5 text-sm rounded-lg ' +
                (activeTab === tab.value
                  ? 'bg-india-saffron text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'),
            variant === 'enclosed' &&
              'px-4 py-2 text-sm rounded-lg ' +
                (activeTab === tab.value
                  ? 'bg-white text-india-saffron shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'),
            fullWidth && 'flex-1'
          )}
        >
          {tab.icon && <span className="flex-shrink-0">{tab.icon}</span>}
          {tab.label}
          {tab.count !== undefined && (
            <span
              className={cn(
                'px-2 py-0.5 text-xs rounded-full',
                activeTab === tab.value
                  ? variant === 'pills' || variant === 'enclosed'
                    ? 'bg-white/20 text-white'
                    : 'bg-india-saffron/10 text-india-saffron'
                  : 'bg-gray-100 text-gray-600'
              )}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

interface TabPanelsProps {
  children: ReactNode
}

export function TabPanels({ children }: TabPanelsProps) {
  return <div className="mt-6">{children}</div>
}

interface TabPanelProps {
  value: string
  activeTab: string
  children: ReactNode
  className?: string
}

export function TabPanel({ value, activeTab, children, className }: TabPanelProps) {
  if (activeTab !== value) return null

  return (
    <div
      role="tabpanel"
      id={`${value}-panel`}
      aria-labelledby={`${value}-trigger`}
      className={cn('animate-fade-in', className)}
    >
      {children}
    </div>
  )
}