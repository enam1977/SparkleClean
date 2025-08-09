import { Star } from "lucide-react"

interface TestimonialCardProps {
  name: string
  location: string
  rating: number
  testimonial: string
  imageUrl: string
}

export default function TestimonialCard({ name, location, rating, testimonial, imageUrl }: TestimonialCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center mb-4">
        <img src={imageUrl || "/placeholder.svg"} alt={name} className="h-12 w-12 rounded-full object-cover mr-4" />
        <div>
          <h3 className="font-semibold text-gray-800">{name}</h3>
          <p className="text-gray-500 text-sm">{location}</p>
        </div>
      </div>
      <div className="flex mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`h-5 w-5 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
        ))}
      </div>
      <p className="text-gray-600 italic">"{testimonial}"</p>
    </div>
  )
}
