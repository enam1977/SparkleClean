"use client"

interface PropertyTypeCardProps {
  id: string
  name: string
  image: string
  selected: boolean
  onClick: () => void
}

export default function PropertyTypeCard({ id, name, image, selected, onClick }: PropertyTypeCardProps) {
  return (
    <div
      className={`border rounded-lg overflow-hidden cursor-pointer transition-all ${selected ? "border-blue-500 shadow-md" : "border-gray-200 hover:border-blue-300"}`}
      onClick={onClick}
    >
      <div className="h-48 relative">
        <img src={image || "/placeholder.svg"} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className={`p-3 text-center font-medium ${selected ? "bg-blue-500 text-white" : "bg-white text-gray-800"}`}>
        {name}
      </div>
    </div>
  )
}
