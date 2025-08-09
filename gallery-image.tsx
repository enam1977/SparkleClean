"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface GalleryImageProps {
  title: string
  beforeImage: string
  afterImage: string
  description: string
}

export default function GalleryImage({ title, beforeImage, afterImage, description }: GalleryImageProps) {
  const [showAfter, setShowAfter] = useState(false)

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="relative">
        <img
          src={showAfter ? afterImage : beforeImage}
          alt={showAfter ? "After cleaning" : "Before cleaning"}
          className="w-full h-64 object-cover transition-opacity duration-300"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Button
            variant="outline"
            className="bg-white/80 hover:bg-white text-cyan-600 border-cyan-600"
            onClick={() => setShowAfter(!showAfter)}
          >
            {showAfter ? "View Before" : "View After"}
          </Button>
        </div>
        <div className="absolute top-2 right-2 bg-cyan-500 text-white text-xs font-bold px-2 py-1 rounded">
          {showAfter ? "AFTER" : "BEFORE"}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  )
}
