"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Home, Building, Sparkles, Truck, Hammer, Zap } from 'lucide-react'
import Link from "next/link"

interface ServiceCardProps {
  title: string
  description: string
  icon: string
  imageUrl: string
}

const iconMap = {
  Home,
  Building,
  Sparkles,
  Truck,
  Hammer,
  Zap,
}

export default function ServiceCard({ title, description, icon, imageUrl }: ServiceCardProps) {
  const IconComponent = iconMap[icon as keyof typeof iconMap] || Home

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute top-4 left-4 h-12 w-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
          <IconComponent className="h-6 w-6 text-cyan-600" />
        </div>
      </div>
      
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-cyan-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 mb-4 leading-relaxed">
          {description}
        </p>
        <Link href="/services">
          <Button
            variant="outline"
            className="text-cyan-600 border-cyan-600 hover:bg-cyan-50 rounded-full bg-transparent group-hover:bg-cyan-600 group-hover:text-white transition-all duration-200"
          >
            Learn More <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
