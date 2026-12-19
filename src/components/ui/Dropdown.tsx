'use client'

import { useState, useRef, useEffect, ReactNode } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface DropdownOption {
  value: string
  label: string
  icon?: ReactNode
  disabled?: boolean
}

interface DropdownProps {
  options: DropdownOption[]
  value?: string
  placeholder?: string
  onChange: (value: string) => void
  disabled?: boolean
  className?: string
  searchable?: boolean
  multiSelect?: boolean
  maxHeight?: string
}

export function Dropdown({
  options,
  value,
  placeholder = 'Select an option',
  onChange,
  disabled = false,
  className,
  searchable = false,
  multiSelect = false,
  maxHeight = '280px',
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filteredOptions = searchable
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : options

  const handleSelect = (optionValue: string) => {
    if (multiSelect) {
      // For multi-select, we'd need array value - simplified for now
      onChange(optionValue)
    } else {
      onChange(optionValue)
      setIsOpen(false)
    }
  }

  const displayValue = value
    ? options.find((opt) => opt.value === value)?.label
    : placeholder

  return (
    <div ref={dropdownRef} className={cn('relative w-full', className)}>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={cn(
          'w-full px-4 py-3 rounded-xl border bg-white text-left',
          'transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-india-saffron focus:border-transparent',
          disabled
            ? 'bg-gray-50 text-gray-500 cursor-not-allowed border-gray-200'
            : 'text-india-navy border-gray-200 hover:border-gray-300',
          className
        )}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="flex items-center justify-between">
          <span className={cn(value ? 'text-india-navy' : 'text-gray-400')}>
            {displayValue}
          </span>
          <ChevronDown
            className={cn(
              'w-5 h-5 text-gray-400 transition-transform',
              isOpen && 'rotate-180'
            )}
          />
        </div>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white rounded-xl border border-gray-200 shadow-lg overflow-hidden">
          {searchable && (
            <div className="p-3 border-b border-gray-100">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-india-saffron"
                autoFocus
              />
            </div>
          )}
          <div className="max-h-[280px] overflow-y-auto" style={{ maxHeight }}>
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-6 text-center text-gray-500">
                {searchable ? 'No matching options' : 'No options available'}
              </div>
            ) : (
              <ul role="listbox" className="py-1">
                {filteredOptions.map((option) => (
                  <li key={option.value} role="option" aria-selected={value === option.value}>
                    <button
                      type="button"
                      onClick={() => !option.disabled && handleSelect(option.value)}
                      disabled={option.disabled}
                      className={cn(
                        'w-full px-4 py-3 text-left flex items-center gap-3',
                        'transition-colors',
                        option.disabled
                          ? 'text-gray-400 cursor-not-allowed'
                          : value === option.value
                          ? 'bg-india-saffron/10 text-india-saffron-dark'
                          : 'text-gray-700 hover:bg-gray-50'
                      )}
                    >
                      {option.icon && <span className="flex-shrink-0">{option.icon}</span>}
                      <span className="flex-1">{option.label}</span>
                      {value === option.value && !multiSelect && (
                        <Check className="w-4 h-4 text-india-saffron flex-shrink-0" />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

interface SimpleDropdownProps {
  trigger: ReactNode
  children: ReactNode
  align?: 'left' | 'right'
}

export function SimpleDropdown({ trigger, children, align = 'left' }: SimpleDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={dropdownRef} className="relative inline-block">
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>
      {isOpen && (
        <div
          className={cn(
            'absolute top-full z-50 mt-2 w-48 bg-white rounded-xl border border-gray-200 shadow-lg overflow-hidden animate-scale-in',
            align === 'right' ? 'right-0' : 'left-0'
          )}
        >
          <div className="py-1">{children}</div>
        </div>
      )}
    </div>
  )
}

export function DropdownItem({
  children,
  onClick,
  className,
  danger = false,
  icon,
}: {
  children: ReactNode
  onClick: () => void
  className?: string
  danger?: boolean
  icon?: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'w-full px-4 py-2.5 text-left flex items-center gap-3 text-sm',
        'transition-colors',
        danger
          ? 'text-red-600 hover:bg-red-50'
          : 'text-gray-700 hover:bg-gray-50',
        className
      )}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  )
}

export function DropdownDivider() {
  return <hr className="my-1 border-gray-100" />
}