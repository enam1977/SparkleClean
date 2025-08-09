"use client"

import { Minus, Plus } from "lucide-react"

interface RoomCardProps {
  id: string
  name: string
  image: string
  countable: boolean
  included: boolean
  count?: number
  onCountChange?: (increment: boolean) => void
}

export default function RoomCard({ id, name, image, countable, included, count = 0, onCountChange }: RoomCardProps) {
  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="h-48 relative">
        <img src={image || "/placeholder.svg"} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className={`p-3 text-center font-medium ${included ? "bg-blue-500 text-white" : "bg-white text-gray-800"}`}>
        {name}
        {!countable && <div className="text-sm mt-1">Included</div>}
        {countable && (
          <div className="flex items-center justify-center mt-2">
            <button
              type="button"
              className={`h-8 w-8 rounded-full flex items-center justify-center ${included ? "bg-white text-blue-500" : "border border-blue-500 text-blue-500"}`}
              onClick={() => onCountChange && onCountChange(false)}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className={`mx-4 ${included ? "text-white" : "text-gray-800"}`}>{count}</span>
            <button
              type="button"
              className={`h-8 w-8 rounded-full flex items-center justify-center ${included ? "bg-white text-blue-500" : "border border-blue-500 text-blue-500"}`}
              onClick={() => onCountChange && onCountChange(true)}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
