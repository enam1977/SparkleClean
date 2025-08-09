"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MapPin } from "lucide-react"
import ZipCodeModal from "./zip-code-modal"

interface ZipCodeDisplayProps {
  zipCode: string
  onZipCodeChange: (zipCode: string) => void
}

export default function ZipCodeDisplay({ zipCode, onZipCodeChange }: ZipCodeDisplayProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleZipCodeSubmit = (newZipCode: string) => {
    onZipCodeChange(newZipCode)
    setIsModalOpen(false)
  }

  return (
    <>
      <div className="flex items-center">
        <MapPin className="h-4 w-4 mr-1 text-cyan-500" />
        <span className="text-sm mr-2">Serving: {zipCode}</span>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs text-cyan-600 hover:text-cyan-700 p-0 h-auto"
          onClick={() => setIsModalOpen(true)}
        >
          Change
        </Button>
      </div>

      <ZipCodeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleZipCodeSubmit} />
    </>
  )
}
