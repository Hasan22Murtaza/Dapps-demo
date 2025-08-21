"use client"

import * as React from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface FilterModalProps {
  isOpen: boolean
  onClose: () => void
  onApply: (filters: FilterData) => void
  position: { top: number; left: number }
}

interface FilterData {
  volume: { min: string; max: string }
  marketCap: { min: string; max: string }
  participants: { min: string; max: string }
}

const FilterModal = ({ isOpen, onClose, onApply, position }: FilterModalProps) => {
  const [filters, setFilters] = React.useState<FilterData>({
    volume: { min: "", max: "" },
    marketCap: { min: "", max: "" },
    participants: { min: "", max: "" }
  })

  const handleInputChange = (category: keyof FilterData, type: 'min' | 'max', value: string) => {
    setFilters(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [type]: value
      }
    }))
  }

  const handleApply = () => {
    onApply(filters)
    onClose()
  }

  const handleCancel = () => {
    setFilters({
      volume: { min: "", max: "" },
      marketCap: { min: "", max: "" },
      participants: { min: "", max: "" }
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="absolute inset-0 z-50" onClick={onClose}>
      <div 
        className="absolute bg-white rounded-2xl shadow-2xl w-80 px-6 py-4 border  border-gray-200" 
        style={{ 
          top: `${position.top}px`, 
          left: `${position.left}px`,
          zIndex: 1000
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-black">Filter</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5 cursor-pointer" />
          </button>
        </div>

        {/* Volume Filter */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-black mb-3">Volume</h3>
          <div className="flex items-center space-x-3">
            <Input
              placeholder="$ min"
              value={filters.volume.min}
              onChange={(e) => handleInputChange('volume', 'min', e.target.value)}
              className="flex-1 text-black"
            />
            <span className="text-gray-500 text-sm">to</span>
            <Input
              placeholder="$ max"
              value={filters.volume.max}
              onChange={(e) => handleInputChange('volume', 'max', e.target.value)}
              className="flex-1 text-black"
            />
          </div>
        </div>

        {/* Market Cap Filter */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-black mb-3">Market Cap</h3>
          <div className="flex items-center space-x-3">
            <Input
              placeholder="$ min"
              value={filters.marketCap.min}
              onChange={(e) => handleInputChange('marketCap', 'min', e.target.value)}
              className="flex-1 text-black"
            />
            <span className="text-gray-500 text-sm">to</span>
            <Input
              placeholder="$ max"
              value={filters.marketCap.max}
              onChange={(e) => handleInputChange('marketCap', 'max', e.target.value)}
              className="flex-1 text-black"
            />
          </div>
        </div>

        {/* Participants Filter */}
        <div className="mb-8">
          <h3 className="text-sm font-medium text-black mb-3">Participants</h3>
          <div className="flex items-center space-x-3">
            <Input
              placeholder="min"
              value={filters.participants.min}
              onChange={(e) => handleInputChange('participants', 'min', e.target.value)}
              className="flex-1 text-black"
            />
            <span className="text-gray-500 text-sm">to</span>
            <Input
              placeholder="$ max"
              value={filters.participants.max}
              onChange={(e) => handleInputChange('participants', 'max', e.target.value)}
              className="flex-1 text-black  "
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Button
            onClick={handleCancel}
            
            className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 text-black"
          >
            Cancel
          </Button>
          <Button
            onClick={handleApply}
            className="flex-1 bg-orange-500 text-white hover:bg-orange-600"
          >
            Apply
          </Button>
        </div>
      </div>
    </div>
  )
}

export { FilterModal }
export type { FilterData }
