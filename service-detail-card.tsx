import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface ServiceDetailCardProps {
  title: string
  description: string
  features: string[]
  imageUrl: string
  reversed?: boolean
}

export default function ServiceDetailCard({
  title,
  description,
  features,
  imageUrl,
  reversed = false,
}: ServiceDetailCardProps) {
  return (
    <div className="flex flex-col md:flex-row items-center gap-12">
      <div className={`md:w-1/2 ${reversed ? "md:order-2" : ""}`}>
        <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>
        <p className="text-lg text-gray-600 mb-6">{description}</p>
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <Check className="h-5 w-5 text-cyan-500 mr-2 mt-0.5" />
              <span className="text-gray-600">{feature}</span>
            </li>
          ))}
        </ul>
        <Link href="/booking">
          <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">Book This Service</Button>
        </Link>
      </div>
      <div className={`md:w-1/2 ${reversed ? "md:order-1" : ""}`}>
        <img src={imageUrl || "/placeholder.svg"} alt={title} className="rounded-lg shadow-lg w-full h-auto" />
      </div>
    </div>
  )
}
