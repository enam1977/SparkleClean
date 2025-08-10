import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Home,
  Sparkles,
  Truck,
  Building2,
  HardHat,
  Wrench,
  Clock,
  DollarSign,
  CheckCircle,
  Star,
  Users,
  Shield,
  Phone,
  Calendar,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function ServicesPage() {
  const services = [
    {
      id: "residential",
      title: "Residential Cleaning",
      icon: Home,
      price: "$120 - $180",
      duration: "2-4 hours",
      image: "/placeholder.svg?height=300&width=400&text=Clean+Home+Interior",
      description: "Regular maintenance cleaning for your home with attention to detail and consistency.",
      features: [
        "Kitchen deep clean (counters, appliances, sink)",
        "Bathroom sanitization (toilet, shower, mirrors)",
        "Dusting all surfaces and furniture",
        "Vacuuming carpets and mopping floors",
        "Bed making and trash removal",
        "Window sill and baseboard cleaning",
      ],
      perfectFor: ["Busy Families", "Working Professionals", "Regular Maintenance"],
      frequency: "Weekly, Bi-weekly, or Monthly",
    },
    {
      id: "deep-cleaning",
      title: "Deep Cleaning",
      icon: Sparkles,
      price: "$200 - $350",
      duration: "4-8 hours",
      image: "/placeholder.svg?height=300&width=400&text=Deep+Cleaning+Service",
      description: "Comprehensive, intensive cleaning that reaches every corner of your home.",
      features: [
        "Everything in residential cleaning PLUS:",
        "Inside appliances (oven, refrigerator, microwave)",
        "Cabinet fronts and interior shelving",
        "Light fixtures and ceiling fans",
        "Baseboards and door frames",
        "Behind and under furniture",
        "Detailed grout and tile cleaning",
        "Window cleaning (interior)",
      ],
      perfectFor: ["Spring Cleaning", "First-Time Service", "Special Occasions"],
      frequency: "Seasonal or As Needed",
    },
    {
      id: "move-in-out",
      title: "Move In/Out Cleaning",
      icon: Truck,
      price: "$300 - $500",
      duration: "6-10 hours",
      image: "/placeholder.svg?height=300&width=400&text=Move+Out+Cleaning",
      description: "Complete cleaning service for relocations, ensuring your space is move-in ready.",
      features: [
        "Complete deep cleaning of all rooms",
        "Inside all appliances and cabinets",
        "Closet and storage area cleaning",
        "Light fixture and fan cleaning",
        "All baseboards and trim work",
        "Interior window and sill cleaning",
        "Garage and utility room cleaning",
        "Final walkthrough inspection",
      ],
      perfectFor: ["Real Estate Transactions", "Rental Properties", "New Home Prep"],
      frequency: "One-Time Service",
    },
    {
      id: "commercial",
      title: "Commercial Cleaning",
      icon: Building2,
      price: "Custom Quote",
      duration: "Varies",
      image: "/placeholder.svg?height=300&width=400&text=Office+Cleaning",
      description: "Professional workplace cleaning services tailored to your business needs.",
      features: [
        "Office and workspace cleaning",
        "Restroom sanitization",
        "Break room and kitchen areas",
        "Trash removal and recycling",
        "Floor care (vacuum, mop, polish)",
        "Window and glass cleaning",
        "Disinfection of high-touch surfaces",
        "Flexible scheduling options",
      ],
      perfectFor: ["Offices", "Retail Spaces", "Medical Facilities"],
      frequency: "Daily, Weekly, or Monthly",
    },
    {
      id: "post-construction",
      title: "Post-Construction Cleanup",
      icon: HardHat,
      price: "$400 - $800",
      duration: "8-12 hours",
      image: "/placeholder.svg?height=300&width=400&text=Construction+Cleanup",
      description: "Specialized cleaning service to remove construction debris and prepare your space.",
      features: [
        "Dust and debris removal",
        "Paint splatter and adhesive removal",
        "Window and glass cleaning",
        "Floor deep cleaning and polishing",
        "Fixture and appliance cleaning",
        "Air vent and duct cleaning",
        "Safety equipment and protective gear",
        "Disposal of construction materials",
      ],
      perfectFor: ["New Construction", "Renovations", "Remodeling Projects"],
      frequency: "One-Time Service",
    },
    {
      id: "specialized",
      title: "Specialized Services",
      icon: Wrench,
      price: "Varies",
      duration: "2-6 hours",
      image: "/placeholder.svg?height=300&width=400&text=Specialized+Cleaning",
      description: "Additional services to complement your regular cleaning routine.",
      features: [
        "Carpet and upholstery cleaning",
        "Window washing (interior/exterior)",
        "Pressure washing (driveways, patios)",
        "Tile and grout restoration",
        "Appliance deep cleaning",
        "Garage and basement cleaning",
        "Holiday decoration setup/removal",
        "Organization services",
      ],
      perfectFor: ["Seasonal Maintenance", "Special Projects", "Add-On Services"],
      frequency: "As Needed",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Professional Cleaning Services</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            From regular maintenance to specialized deep cleaning, we provide comprehensive solutions for every need
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Shield className="h-5 w-5 mr-2" />
              Licensed & Insured
            </Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Star className="h-5 w-5 mr-2" />
              5-Star Rated
            </Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Users className="h-5 w-5 mr-2" />
              1000+ Happy Customers
            </Badge>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/booking">
                <Calendar className="h-5 w-5 mr-2" />
                Book Now
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              asChild
            >
              <Link href="tel:+12819259873">
                <Phone className="h-5 w-5 mr-2" />
                Call (281) 925-9873
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Complete Service Menu</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Professional cleaning solutions tailored to your specific needs and schedule
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const IconComponent = service.icon
              return (
                <Card key={service.id} className="h-full hover:shadow-lg transition-shadow duration-300">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-cyan-600 text-white">
                        <IconComponent className="h-4 w-4 mr-1" />
                        {service.title}
                      </Badge>
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-xl text-gray-800">{service.title}</CardTitle>
                      <div className="text-right">
                        <div className="flex items-center text-green-600 font-bold">
                          <DollarSign className="h-4 w-4" />
                          {service.price}
                        </div>
                        <div className="flex items-center text-gray-500 text-sm">
                          <Clock className="h-3 w-3 mr-1" />
                          {service.duration}
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-gray-600">{service.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">What's Included:</h4>
                      <ul className="space-y-1">
                        {service.features.map((feature, index) => (
                          <li key={index} className="flex items-start text-sm">
                            <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Perfect For:</h4>
                      <div className="flex flex-wrap gap-1">
                        {service.perfectFor.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <p className="text-sm text-gray-600">
                        <strong>Frequency:</strong> {service.frequency}
                      </p>
                    </div>

                    <Button className="w-full" asChild>
                      <Link href={`/booking?service=${service.id}`}>Book {service.title}</Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Service Comparison Table */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Service Comparison</h2>
            <p className="text-xl text-gray-600">Compare our services to find the perfect fit for your needs</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white rounded-lg shadow-lg overflow-hidden">
              <thead className="bg-cyan-600 text-white">
                <tr>
                  <th className="p-4 text-left">Service</th>
                  <th className="p-4 text-center">Duration</th>
                  <th className="p-4 text-center">Price Range</th>
                  <th className="p-4 text-center">Frequency</th>
                  <th className="p-4 text-center">Ideal For</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service, index) => (
                  <tr key={service.id} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="p-4 font-semibold text-gray-800">{service.title}</td>
                    <td className="p-4 text-center text-gray-600">{service.duration}</td>
                    <td className="p-4 text-center font-semibold text-green-600">{service.price}</td>
                    <td className="p-4 text-center text-gray-600">{service.frequency}</td>
                    <td className="p-4 text-center text-gray-600">{service.perfectFor[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose SparkleClean?</h2>
            <p className="text-xl max-w-2xl mx-auto">
              We're committed to providing exceptional service with every cleaning
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <Shield className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Licensed & Insured</h3>
              <p className="text-cyan-100">Fully bonded with comprehensive coverage for your peace of mind</p>
            </div>
            <div className="text-center">
              <Star className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Satisfaction Guarantee</h3>
              <p className="text-cyan-100">Not happy? We'll return within 24 hours to make it right</p>
            </div>
            <div className="text-center">
              <Users className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Trained Professionals</h3>
              <p className="text-cyan-100">Background-checked staff with ongoing training and certification</p>
            </div>
            <div className="text-center">
              <CheckCircle className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Eco-Friendly</h3>
              <p className="text-cyan-100">Safe, green cleaning products that protect your family and pets</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-cyan-600 mb-2">1000+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-600 mb-2">5★</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-600 mb-2">5+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-600 mb-2">100%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Experience the SparkleClean Difference?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Book your service today and discover why thousands of customers trust us with their cleaning needs
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700" asChild>
              <Link href="/booking">
                <Calendar className="h-5 w-5 mr-2" />
                Book Your Service
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent"
              asChild
            >
              <Link href="/contact">Get Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
