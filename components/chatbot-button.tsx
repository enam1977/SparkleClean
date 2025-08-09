"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, X } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ChatbotButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Floating Chat Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-cyan-600 hover:bg-cyan-700 shadow-lg z-50"
        size="icon"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </Button>

      {/* Chat Widget */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 z-40">
          <Card className="h-full shadow-xl">
            <CardHeader className="bg-cyan-600 text-white rounded-t-lg">
              <CardTitle className="text-lg">SparkleClean Assistant</CardTitle>
              <p className="text-sm text-cyan-100">How can we help you today?</p>
            </CardHeader>
            <CardContent className="p-4 h-full flex flex-col">
              <div className="flex-1 space-y-4 mb-4">
                <div className="bg-gray-100 p-3 rounded-lg">
                  <p className="text-sm">
                    Hi! I'm here to help you with:
                  </p>
                  <ul className="text-sm mt-2 space-y-1">
                    <li>• Booking a cleaning service</li>
                    <li>• Getting a quote</li>
                    <li>• Service area questions</li>
                    <li>• General inquiries</li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-2">
                <Button 
                  className="w-full text-left justify-start" 
                  variant="outline"
                  onClick={() => window.location.href = '/booking'}
                >
                  📅 Book a Service
                </Button>
                <Button 
                  className="w-full text-left justify-start" 
                  variant="outline"
                  onClick={() => window.location.href = '/contact'}
                >
                  💬 Get a Quote
                </Button>
                <Button 
                  className="w-full text-left justify-start" 
                  variant="outline"
                  onClick={() => window.open('tel:+12819259873')}
                >
                  📞 Call Us Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
