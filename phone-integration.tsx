"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Phone, PhoneCall } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function PhoneIntegration() {
  const [isCallbackOpen, setIsCallbackOpen] = useState(false)
  const [callbackForm, setCallbackForm] = useState({
    name: "",
    phone: "",
    preferredTime: "",
    reason: "",
    urgency: "normal",
  })

  useEffect(() => {
    // Add click-to-call functionality
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]')
    phoneLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        // Track phone call clicks for analytics
        console.log('Phone call initiated:', (e.target as HTMLElement).textContent)
      })
    })

    // Add SMS functionality
    const smsLinks = document.querySelectorAll('a[href^="sms:"]')
    smsLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        // Track SMS clicks for analytics
        console.log('SMS initiated:', (e.target as HTMLElement).textContent)
      })
    })
  }, [])

  const handleCallbackRequest = async (e: React.FormEvent) => {
    e.preventDefault()

    // Send callback request to manager/owner
    console.log("📞 Callback Request:", {
      ...callbackForm,
      timestamp: new Date(),
      source: "website_contact",
    })

    // In a real app, this would integrate with a phone system or CRM
    alert(`Callback scheduled! We'll call you at ${callbackForm.phone} during your preferred time.`)
    setIsCallbackOpen(false)
    setCallbackForm({ name: "", phone: "", preferredTime: "", reason: "", urgency: "normal" })
  }

  const handleCallClick = () => {
    window.location.href = 'tel:+12819259873'
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Direct Call Button */}
      <Button onClick={handleCallClick} className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2">
        <Phone className="h-4 w-4" />
        Call Now
      </Button>

      {/* Callback Request Button */}
      <Dialog open={isCallbackOpen} onOpenChange={setIsCallbackOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <PhoneCall className="h-4 w-4" />
            Request Callback
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Schedule a Callback</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCallbackRequest} className="space-y-4">
            <div>
              <Label htmlFor="callback-name">Your Name</Label>
              <Input
                id="callback-name"
                value={callbackForm.name}
                onChange={(e) => setCallbackForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="John Doe"
                required
              />
            </div>

            <div>
              <Label htmlFor="callback-phone">Phone Number</Label>
              <Input
                id="callback-phone"
                type="tel"
                value={callbackForm.phone}
                onChange={(e) => setCallbackForm((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="(555) 123-4567"
                required
              />
            </div>

            <div>
              <Label htmlFor="callback-time">Preferred Time</Label>
              <Select onValueChange={(value) => setCallbackForm((prev) => ({ ...prev, preferredTime: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select preferred time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Morning (8am-12pm)</SelectItem>
                  <SelectItem value="afternoon">Afternoon (12pm-5pm)</SelectItem>
                  <SelectItem value="evening">Evening (5pm-7pm)</SelectItem>
                  <SelectItem value="anytime">Anytime during business hours</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="callback-reason">Reason for Call</Label>
              <Select onValueChange={(value) => setCallbackForm((prev) => ({ ...prev, reason: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select reason" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="quote">Get a Quote</SelectItem>
                  <SelectItem value="schedule">Schedule Service</SelectItem>
                  <SelectItem value="questions">General Questions</SelectItem>
                  <SelectItem value="complaint">Service Issue</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="callback-urgency">Urgency</Label>
              <Select onValueChange={(value) => setCallbackForm((prev) => ({ ...prev, urgency: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Normal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low - Within 24 hours</SelectItem>
                  <SelectItem value="normal">Normal - Within 4 hours</SelectItem>
                  <SelectItem value="high">High - Within 1 hour</SelectItem>
                  <SelectItem value="urgent">Urgent - ASAP</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsCallbackOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-cyan-500 hover:bg-cyan-600">
                Schedule Callback
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Floating Call Button */}
      <button
        onClick={handleCallClick}
        className="fixed bottom-6 left-6 h-14 w-14 rounded-full shadow-lg bg-green-500 hover:bg-green-600 text-white z-50 transition-all duration-200 hover:scale-110 flex items-center justify-center"
        aria-label="Call SparkleClean"
      >
        <Phone className="h-6 w-6" />
      </button>
    </div>
  )
}
