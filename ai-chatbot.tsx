"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageSquare, X, Send } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
  actions?: Array<{
    label: string
    action: string
    data?: any
  }>
}

interface CustomerInfo {
  name?: string
  email?: string
  phone?: string
  zipCode?: string
  serviceType?: string
  propertyType?: string
  preferredDate?: string
  preferredTime?: string
  squareFootage?: string
  rooms?: any
  additionalServices?: string[]
  specialInstructions?: string
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! I'm SparkleBot, your AI cleaning assistant! 🧽✨ I'm here to help you with:\n\n• Get instant quotes\n• Schedule cleaning services\n• Answer questions about our services\n• Connect you with our team\n\nHow can I help you today?",
      isBot: true,
      timestamp: new Date(),
      actions: [
        { label: "Get Quote", action: "get_quote" },
        { label: "Schedule Service", action: "schedule_service" },
        { label: "Service Areas", action: "service_areas" },
        { label: "Pricing Info", action: "pricing_info" },
      ],
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({})
  const [conversationStage, setConversationStage] = useState<string>("greeting")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const addMessage = (text: string, isBot: boolean, actions?: any[]) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      isBot,
      timestamp: new Date(),
      actions,
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const simulateTyping = async (duration = 1000) => {
    setIsTyping(true)
    await new Promise((resolve) => setTimeout(resolve, duration))
    setIsTyping(false)
  }

  const getAIResponse = async (
    userMessage: string,
    stage: string,
  ): Promise<{ text: string; actions?: any[]; newStage?: string }> => {
    const lowerMessage = userMessage.toLowerCase()

    // Handle quick actions
    if (userMessage.startsWith("ACTION:")) {
      const action = userMessage.replace("ACTION:", "")
      return handleQuickAction(action)
    }

    // Greeting and general inquiries
    if (stage === "greeting" || lowerMessage.includes("hello") || lowerMessage.includes("hi")) {
      return {
        text: "Great! I'd love to help you get started. What type of cleaning service are you interested in?",
        actions: [
          { label: "Residential Cleaning", action: "residential" },
          { label: "Deep Cleaning", action: "deep_cleaning" },
          { label: "Move-in/Move-out", action: "move_cleaning" },
          { label: "Just browsing", action: "browsing" },
        ],
        newStage: "service_type",
      }
    }

    // Service type selection
    if (stage === "service_type" || lowerMessage.includes("residential") || lowerMessage.includes("cleaning")) {
      return {
        text: "Perfect! Our residential cleaning services are very popular. To give you an accurate quote, I'll need a few details. What's your ZIP code?",
        newStage: "collect_zip",
      }
    }

    // ZIP code collection
    if (stage === "collect_zip" || /\d{5}/.test(userMessage)) {
      const zipMatch = userMessage.match(/\d{5}/)
      if (zipMatch) {
        const zip = zipMatch[0]
        setCustomerInfo((prev) => ({ ...prev, zipCode: zip }))

        // Check if we serve this area
        const serviceAreas = [
          "77001",
          "77002",
          "77003",
          "77004",
          "77005",
          "77006",
          "77007",
          "77008",
          "75201",
          "75202",
          "78701",
          "78702",
          "78201",
          "78202",
        ]
        const isServiceArea = serviceAreas.some((area) => zip.startsWith(area.substring(0, 3)))

        if (isServiceArea) {
          return {
            text: `Great! We serve the ${zip} area. What type of property do you have?`,
            actions: [
              { label: "Single Family Home", action: "single_family" },
              { label: "Townhouse", action: "townhouse" },
              { label: "Apartment", action: "apartment" },
              { label: "Condo", action: "condo" },
            ],
            newStage: "property_type",
          }
        } else {
          return {
            text: `I'm sorry, we don't currently serve the ${zip} area. However, we're expanding! Would you like me to notify you when we start serving your area?`,
            actions: [
              { label: "Yes, notify me", action: "notify_expansion" },
              { label: "See current areas", action: "service_areas" },
            ],
          }
        }
      }
      return {
        text: "I need a valid 5-digit ZIP code to check if we serve your area. Could you please provide your ZIP code?",
      }
    }

    // Property type selection
    if (stage === "property_type") {
      return {
        text: "Perfect! Now, approximately how many square feet is your home? (This helps us give you a more accurate estimate)",
        newStage: "square_footage",
      }
    }

    // Square footage collection
    if (stage === "square_footage" || /\d+/.test(userMessage)) {
      const sqftMatch = userMessage.match(/\d+/)
      if (sqftMatch) {
        const sqft = sqftMatch[0]
        setCustomerInfo((prev) => ({ ...prev, squareFootage: sqft }))

        // Calculate rough estimate
        const basePrice = 118 // Single family base
        const sqftFactor = 0.4
        const estimate = Math.round(basePrice + (Number.parseInt(sqft) / 1000) * sqftFactor * 100)

        return {
          text: `Based on a ${sqft} sq ft home in your area, your estimated cleaning cost would be around $${estimate}. This includes basic cleaning of all rooms.\n\nWould you like to:\n• Get a detailed quote\n• Schedule a service\n• Learn about add-on services`,
          actions: [
            { label: "Get Detailed Quote", action: "detailed_quote" },
            { label: "Schedule Now", action: "schedule_now" },
            { label: "Add-on Services", action: "addon_services" },
          ],
          newStage: "quote_ready",
        }
      }
      return {
        text: "Could you please tell me the approximate square footage of your home? (e.g., 1500, 2000, 2500)",
      }
    }

    // Pricing inquiries
    if (lowerMessage.includes("price") || lowerMessage.includes("cost") || lowerMessage.includes("quote")) {
      return {
        text: "I'd be happy to help with pricing! Our rates vary based on:\n\n• Property type and size\n• Location\n• Services requested\n• Cleaning frequency\n\nTo give you an accurate quote, I'll need a few details. What's your ZIP code?",
        newStage: "collect_zip",
      }
    }

    // Service areas inquiry
    if (lowerMessage.includes("area") || lowerMessage.includes("location") || lowerMessage.includes("serve")) {
      return {
        text: "We currently serve these areas:\n\n🏙️ **Houston Area:**\n• Richmond, Katy, Sugar Land\n• Rosenberg, Missouri City, Fulshear\n\n🏙️ **Dallas Area:**\n• Downtown, Uptown, Deep Ellum\n• Oak Cliff, Bishop Arts District\n\n🏙️ **Austin Area:**\n• Downtown, South Austin, East Austin\n• Westlake, Cedar Park\n\n🏙️ **San Antonio Area:**\n• Downtown, Southtown, Pearl District\n• Stone Oak, The Dominion\n\nIs your location in one of these areas?",
        actions: [
          { label: "Yes, get quote", action: "get_quote" },
          { label: "No, notify when available", action: "notify_expansion" },
        ],
      }
    }

    // Contact information
    if (lowerMessage.includes("contact") || lowerMessage.includes("phone") || lowerMessage.includes("call")) {
      return {
        text: "Here's how you can reach us:\n\n📞 **Phone:** (281) 555-7890\n📧 **Email:** info@sparkleclean.com\n🕒 **Hours:** Mon-Fri 8am-6pm, Sat 9am-3pm\n\nWould you like me to:\n• Schedule a callback\n• Connect you with a manager\n• Continue helping you here",
        actions: [
          { label: "Schedule Callback", action: "schedule_callback" },
          { label: "Talk to Manager", action: "connect_manager" },
          { label: "Continue Chat", action: "continue_chat" },
        ],
      }
    }

    // Services inquiry
    if (lowerMessage.includes("service") || lowerMessage.includes("clean")) {
      return {
        text: "We offer comprehensive cleaning services:\n\n🏠 **Residential Services:**\n• Regular house cleaning\n• Deep cleaning\n• Move-in/move-out cleaning\n• Post-construction cleanup\n\n✨ **Add-on Services:**\n• Oven & refrigerator cleaning\n• Window cleaning (interior)\n• Carpet cleaning\n• Garage cleaning\n\nWhat type of cleaning are you interested in?",
        actions: [
          { label: "Regular Cleaning", action: "regular_cleaning" },
          { label: "Deep Cleaning", action: "deep_cleaning" },
          { label: "Move-in/out", action: "move_cleaning" },
          { label: "Get Quote", action: "get_quote" },
        ],
      }
    }

    // Default AI response for other queries
    return {
      text: "I understand you're asking about that. Let me help you with the most common requests:\n\n• **Pricing & Quotes** - I can calculate estimates instantly\n• **Scheduling** - Book your cleaning service\n• **Service Areas** - Check if we serve your location\n• **Services** - Learn about our cleaning options\n\nWhat would you like to know more about?",
      actions: [
        { label: "Get Quote", action: "get_quote" },
        { label: "Schedule Service", action: "schedule_service" },
        { label: "Service Areas", action: "service_areas" },
        { label: "Talk to Human", action: "connect_manager" },
      ],
    }
  }

  const handleQuickAction = async (action: string): Promise<{ text: string; actions?: any[]; newStage?: string }> => {
    switch (action) {
      case "get_quote":
        return {
          text: "Perfect! I'll help you get a personalized quote. First, what's your ZIP code so I can check our service area?",
          newStage: "collect_zip",
        }

      case "schedule_service":
        return {
          text: "Great! I'd love to help you schedule a cleaning. To get started, what's your ZIP code?",
          newStage: "collect_zip",
        }

      case "service_areas":
        return handleQuickAction("area")

      case "pricing_info":
        return {
          text: "Our pricing is based on several factors:\n\n💰 **Base Rates:**\n• Single Family: $118+\n• Townhouse: $102+\n• Apartment: $94+\n• Condo: $98+\n\n📏 **Additional factors:**\n• Square footage\n• Number of rooms\n• Add-on services\n• Cleaning frequency\n\nWould you like a personalized quote?",
          actions: [
            { label: "Yes, get my quote", action: "get_quote" },
            { label: "Learn about add-ons", action: "addon_services" },
          ],
        }

      case "addon_services":
        return {
          text: "Popular add-on services:\n\n🔥 **Kitchen Deep Clean:**\n• Oven cleaning: +$26\n• Refrigerator cleaning: +$20\n\n🪟 **Additional Services:**\n• Interior windows: +$30\n• Carpet cleaning: +$39\n\nWant to add any of these to your service?",
          actions: [
            { label: "Add oven cleaning", action: "add_oven" },
            { label: "Add all kitchen", action: "add_kitchen" },
            { label: "Get full quote", action: "detailed_quote" },
          ],
        }

      case "connect_manager":
        // Send notification to manager
        await sendManagerNotification()
        return {
          text: "I've notified our manager about your request! They'll contact you within 15 minutes during business hours.\n\nIn the meantime, can I get your contact information?\n\n📞 Phone: \n📧 Email: ",
          newStage: "collect_contact",
        }

      case "schedule_callback":
        return {
          text: "I'll arrange a callback for you! What's the best phone number to reach you, and what time works best?",
          newStage: "collect_callback",
        }

      default:
        return {
          text: "I'm here to help! What would you like to know about our cleaning services?",
          actions: [
            { label: "Get Quote", action: "get_quote" },
            { label: "Schedule Service", action: "schedule_service" },
            { label: "Contact Info", action: "contact" },
          ],
        }
    }
  }

  const sendManagerNotification = async () => {
    // In a real app, this would send an actual notification
    console.log("🔔 Manager Notification Sent:", {
      type: "chat_escalation",
      customerInfo,
      timestamp: new Date(),
      messages: messages.slice(-5), // Last 5 messages for context
    })
  }

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage = input.trim()
    addMessage(userMessage, false)
    setInput("")

    await simulateTyping()

    try {
      const response = await getAIResponse(userMessage, conversationStage)
      addMessage(response.text, true, response.actions)

      if (response.newStage) {
        setConversationStage(response.newStage)
      }
    } catch (error) {
      addMessage(
        "I apologize, but I'm having trouble processing your request. Let me connect you with a human representative who can help you better.",
        true,
        [
          { label: "Talk to Human", action: "connect_manager" },
          { label: "Try Again", action: "restart" },
        ],
      )
    }
  }

  const handleQuickActionClick = async (action: string) => {
    addMessage(`ACTION:${action}`, false)
    await simulateTyping()

    const response = await handleQuickAction(action)
    addMessage(response.text, true, response.actions)

    if (response.newStage) {
      setConversationStage(response.newStage)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Chat Button */}
      <Button
        className="fixed bottom-6 right-6 rounded-full h-16 w-16 shadow-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white z-50 transition-all duration-300 hover:scale-110"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-lg shadow-2xl overflow-hidden z-50 flex flex-col border border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-4">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
                <MessageSquare className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold">SparkleBot AI</h3>
                <p className="text-white/90 text-sm">Your cleaning assistant</p>
              </div>
              <div className="ml-auto">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  Online
                </Badge>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 h-96 overflow-y-auto bg-gray-50">
            {messages.map((msg) => (
              <div key={msg.id} className={`mb-4 ${msg.isBot ? "text-left" : "text-right"}`}>
                <div
                  className={`inline-block p-3 rounded-lg max-w-[85%] ${
                    msg.isBot
                      ? "bg-white text-gray-800 shadow-sm border border-gray-200"
                      : "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                  }`}
                >
                  <div className="whitespace-pre-wrap text-sm">{msg.text}</div>
                  {msg.actions && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {msg.actions.map((action, index) => (
                        <Button
                          key={index}
                          size="sm"
                          variant="outline"
                          className="text-xs h-7 bg-white hover:bg-gray-50 border-gray-300"
                          onClick={() => handleQuickActionClick(action.action)}
                        >
                          {action.label}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
                <div className={`text-xs text-gray-500 mt-1 ${msg.isBot ? "text-left" : "text-right"}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="text-left mb-4">
                <div className="inline-block p-3 rounded-lg bg-white shadow-sm border border-gray-200">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t p-3 bg-white">
            <div className="flex space-x-2">
              <Input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 border-gray-300 focus:ring-cyan-500 focus:border-cyan-500"
                onKeyPress={handleKeyPress}
                disabled={isTyping}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!input.trim() || isTyping}
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-4"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex justify-center mt-2">
              <p className="text-xs text-gray-500">Powered by SparkleClean AI</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
