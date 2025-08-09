"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MapPin, CheckCircle, XCircle } from 'lucide-react'
import { checkServiceArea } from "../lib/location"

interface ZipCodeModalProps {
  isOpen: boolean
  onClose: () => void
  onZipCodeSubmit: (zipCode: string) => void
}

export default function ZipCodeModal({ isOpen, onClose, onZipCodeSubmit }: ZipCodeModalProps) {
  const [zipCode, setZipCode] = useState("")
  const [isChecking, setIsChecking] = useState(false)
  const [serviceResult, setServiceResult] = useState<{
    checked: boolean
    inServiceArea: boolean
    areaName?: string
  }>({ checked: false, inServiceArea: false })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!zipCode || zipCode.length !== 5) return

    setIsChecking(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const result = checkServiceArea(zipCode)
    setServiceResult({
      checked: true,
      inServiceArea: result.inServiceArea,
      areaName: result.areaName
    })
    
    setIsChecking(false)

    if (result.inServiceArea) {
      onZipCodeSubmit(zipCode)
      setTimeout(() => {
        onClose()
        setServiceResult({ checked: false, inServiceArea: false })
        setZipCode("")
      }, 2000)
    }
  }

  const handleClose = () => {
    onClose()
    setServiceResult({ checked: false, inServiceArea: false })
    setZipCode("")
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <MapPin className="h-5 w-5 mr-2 text-cyan-600" />
            Check Service Area
          </DialogTitle>
          <DialogDescription>
            Enter your ZIP code to see if we service your area and get started with booking.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="zipcode">ZIP Code</Label>
            <Input
              id="zipcode"
              type="text"
              placeholder="Enter 5-digit ZIP code"
              value={zipCode}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 5)
                setZipCode(value)
              }}
              maxLength={5}
              className="text-center text-lg"
            />
          </div>

          {!serviceResult.checked && (
            <Button 
              type="submit" 
              className="w-full" 
              disabled={zipCode.length !== 5 || isChecking}
            >
              {isChecking ? "Checking..." : "Check Service Area"}
            </Button>
          )}

          {serviceResult.checked && (
            <div className={`p-4 rounded-lg border ${
              serviceResult.inServiceArea 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-center">
                {serviceResult.inServiceArea ? (
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600 mr-2" />
                )}
                <div>
                  <p className={`font-medium ${
                    serviceResult.inServiceArea ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {serviceResult.inServiceArea 
                      ? `Great! We service ${serviceResult.areaName}` 
                      : "Sorry, we don't service this area yet"
                    }
                  </p>
                  <p className={`text-sm ${
                    serviceResult.inServiceArea ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {serviceResult.inServiceArea 
                      ? "Redirecting you to booking..." 
                      : "We're expanding soon! Contact us for updates."
                    }
                  </p>
                </div>
              </div>
            </div>
          )}

          {serviceResult.checked && !serviceResult.inServiceArea && (
            <div className="space-y-2">
              <Button 
                type="button" 
                variant="outline" 
                className="w-full"
                onClick={() => window.open('tel:+12819259873')}
              >
                Call Us: (281) 925-9873
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                className="w-full"
                onClick={handleClose}
              >
                Close
              </Button>
            </div>
          )}
        </form>

        <div className="text-xs text-gray-500 text-center">
          Current service areas: Houston, Dallas-Fort Worth, Austin, San Antonio
        </div>
      </DialogContent>
    </Dialog>
  )
}
