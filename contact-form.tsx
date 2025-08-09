"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, this would send the form data to a server
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center p-6 bg-green-50 rounded-lg">
        <h3 className="text-xl font-bold text-green-600 mb-2">Message Sent!</h3>
        <p className="text-gray-700 mb-4">
          Thank you for contacting SparkleClean. We've received your message and will get back to you shortly.
        </p>
        <Button onClick={() => setSubmitted(false)} className="bg-cyan-500 hover:bg-cyan-600 text-white">
          Send Another Message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-gray-700">
            Full Name
          </Label>
          <Input id="name" placeholder="John Doe" className="mt-1" required />
        </div>

        <div>
          <Label htmlFor="email" className="text-gray-700">
            Email Address
          </Label>
          <Input id="email" type="email" placeholder="john@example.com" className="mt-1" required />
        </div>

        <div>
          <Label htmlFor="phone" className="text-gray-700">
            Phone Number
          </Label>
          <Input id="phone" placeholder="(555) 123-4567" className="mt-1" required />
        </div>

        <div>
          <Label htmlFor="subject" className="text-gray-700">
            Subject
          </Label>
          <Select>
            <SelectTrigger id="subject" className="mt-1">
              <SelectValue placeholder="Select a subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="quote">Request a Quote</SelectItem>
              <SelectItem value="booking">Booking Inquiry</SelectItem>
              <SelectItem value="feedback">Feedback</SelectItem>
              <SelectItem value="support">Customer Support</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="message" className="text-gray-700">
            Message
          </Label>
          <Textarea id="message" placeholder="How can we help you?" className="mt-1" rows={5} required />
        </div>

        <Button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
          Send Message
        </Button>
      </div>
    </form>
  )
}
