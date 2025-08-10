import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Check,
  Clock,
  DollarSign,
  Home,
  Building2,
  Sparkles,
  Truck,
  HardHat,
  Scissors,
  Star,
  Users,
  Calendar,
  Phone,
} from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] w-full">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-90"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')",
          }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center z-10">
          <Sparkles className="h-16 w-16 text-white mb-4" />
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-center">Our Cleaning Services</h1>
          <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl text-center">
            Professional cleaning solutions tailored to your specific needs. From regular home maintenance to
            specialized commercial cleaning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/booking">
              <Button size="lg" className="bg-white text-cyan-600 hover:bg-gray-100">
                Book Service Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-cyan-600 bg-transparent">
                Get Free Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview Stats */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-cyan-100 p-4 rounded-full mb-4">
                <Users className="h-8 w-8 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">500+</h3>
              <p className="text-gray-600">Happy Customers</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-cyan-100 p-4 rounded-full mb-4">
                <Star className="h-8 w-8 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">4.9/5</h3>
              <p className="text-gray-600">Average Rating</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-cyan-100 p-4 rounded-full mb-4">
                <Calendar className="h-8 w-8 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">2000+</h3>
              <p className="text-gray-600">Cleanings Completed</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-cyan-100 p-4 rounded-full mb-4">
                <Phone className="h-8 w-8 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">24/7</h3>
              <p className="text-gray-600">Customer Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Complete Service Range</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer comprehensive cleaning solutions for every need. Each service is designed with specific
              requirements in mind, ensuring you get exactly what you need for your space.
            </p>
          </div>

          {/* Residential Cleaning */}
          <div id="residential" className="mb-16">
            <Card className="overflow-hidden shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12">
                  <CardHeader className="p-0 mb-8">
                    <div className="flex items-center mb-6">
                      <div className="bg-cyan-100 p-3 rounded-full mr-4">
                        <Home className="h-8 w-8 text-cyan-600" />
                      </div>
                      <div>
                        <CardTitle className="text-3xl mb-2">Residential Cleaning</CardTitle>
                        <CardDescription className="text-lg">Your home, perfectly maintained</CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 mb-6">
                      <Badge className="bg-green-100 text-green-800 px-3 py-1">Most Popular</Badge>
                      <Badge variant="outline" className="px-3 py-1">
                        <DollarSign className="h-4 w-4 mr-1" />
                        $120-180/visit
                      </Badge>
                      <Badge variant="outline" className="px-3 py-1">
                        <Clock className="h-4 w-4 mr-1" />
                        2-4 hours
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">What's Included:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-cyan-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Dusting all surfaces and furniture</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-cyan-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Vacuuming carpets and rugs</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-cyan-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Mopping all hard floors</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-cyan-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Kitchen deep cleaning</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-cyan-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Bathroom sanitization</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-cyan-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Trash removal and bed making</span>
                        </div>
                      </div>
                    </div>
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Perfect For:</h4>
                      <p className="text-gray-600 leading-relaxed">
                        Busy families, working professionals, elderly residents, or anyone who wants to maintain a clean
                        home without the time commitment. Ideal for regular maintenance with flexible scheduling
                        options.
                      </p>
                    </div>
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Frequency Options:</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Weekly (15% discount)</Badge>
                        <Badge variant="outline">Bi-weekly (10% discount)</Badge>
                        <Badge variant="outline">Monthly</Badge>
                        <Badge variant="outline">One-time</Badge>
                      </div>
                    </div>
                    <Link href="/booking?service=residential">
                      <Button className="w-full lg:w-auto bg-cyan-500 hover:bg-cyan-600">
                        Book Residential Cleaning
                      </Button>
                    </Link>
                  </CardContent>
                </div>
                <div
                  className="bg-cover bg-center min-h-[400px] lg:min-h-full"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')",
                  }}
                />
              </div>
            </Card>
          </div>

          <Separator className="my-16" />

          {/* Deep Cleaning */}
          <div id="deep-cleaning" className="mb-16">
            <Card className="overflow-hidden shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div
                  className="bg-cover bg-center min-h-[400px] lg:min-h-full order-2 lg:order-1"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80')",
                  }}
                />
                <div className="p-8 lg:p-12 order-1 lg:order-2">
                  <CardHeader className="p-0 mb-8">
                    <div className="flex items-center mb-6">
                      <div className="bg-blue-100 p-3 rounded-full mr-4">
                        <Sparkles className="h-8 w-8 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-3xl mb-2">Deep Cleaning</CardTitle>
                        <CardDescription className="text-lg">Intensive, thorough cleaning</CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 mb-6">
                      <Badge className="bg-blue-100 text-blue-800 px-3 py-1">Seasonal Favorite</Badge>
                      <Badge variant="outline" className="px-3 py-1">
                        <DollarSign className="h-4 w-4 mr-1" />
                        $200-350/visit
                      </Badge>
                      <Badge variant="outline" className="px-3 py-1">
                        <Clock className="h-4 w-4 mr-1" />
                        4-8 hours
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Everything in Residential PLUS:</h4>
                      <div className="grid grid-cols-1 gap-3">
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Behind and under furniture cleaning</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Baseboards, door frames, and light fixtures</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Interior window cleaning</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Inside appliances (oven, refrigerator, microwave)</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Cabinet fronts and inside drawers</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Detailed bathroom grout cleaning</span>
                        </div>
                      </div>
                    </div>
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Perfect For:</h4>
                      <p className="text-gray-600 leading-relaxed">
                        Spring cleaning, preparing for special events, after illness recovery, seasonal maintenance, or
                        when starting a new regular cleaning schedule. Ideal for homes that haven't been professionally
                        cleaned in months.
                      </p>
                    </div>
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Recommended Schedule:</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Quarterly</Badge>
                        <Badge variant="outline">Bi-annually</Badge>
                        <Badge variant="outline">Before special events</Badge>
                        <Badge variant="outline">Seasonal cleaning</Badge>
                      </div>
                    </div>
                    <Link href="/booking?service=deep-cleaning">
                      <Button className="w-full lg:w-auto bg-blue-500 hover:bg-blue-600">Book Deep Cleaning</Button>
                    </Link>
                  </CardContent>
                </div>
              </div>
            </Card>
          </div>

          <Separator className="my-16" />

          {/* Move In/Out Cleaning */}
          <div id="move-in-out" className="mb-16">
            <Card className="overflow-hidden shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12">
                  <CardHeader className="p-0 mb-8">
                    <div className="flex items-center mb-6">
                      <div className="bg-purple-100 p-3 rounded-full mr-4">
                        <Truck className="h-8 w-8 text-purple-600" />
                      </div>
                      <div>
                        <CardTitle className="text-3xl mb-2">Move In/Out Cleaning</CardTitle>
                        <CardDescription className="text-lg">Complete cleaning for relocations</CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 mb-6">
                      <Badge className="bg-purple-100 text-purple-800 px-3 py-1">Comprehensive</Badge>
                      <Badge variant="outline" className="px-3 py-1">
                        <DollarSign className="h-4 w-4 mr-1" />
                        $300-500/visit
                      </Badge>
                      <Badge variant="outline" className="px-3 py-1">
                        <Clock className="h-4 w-4 mr-1" />
                        6-10 hours
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Everything in Deep Cleaning PLUS:</h4>
                      <div className="grid grid-cols-1 gap-3">
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Inside all cabinets and closets</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Wall washing and spot cleaning</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Light fixture deep cleaning</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Garage/basement sweeping</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Patio/deck cleaning</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Window sill and track cleaning</span>
                        </div>
                      </div>
                    </div>
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Perfect For:</h4>
                      <p className="text-gray-600 leading-relaxed">
                        Moving into a new home, preparing to sell your current home, end-of-lease cleaning for renters,
                        or ensuring you get your security deposit back. Essential for real estate transactions and
                        relocations.
                      </p>
                    </div>
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Special Guarantees:</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Move-in Ready</Badge>
                        <Badge variant="outline">Deposit Protection</Badge>
                        <Badge variant="outline">Real Estate Approved</Badge>
                        <Badge variant="outline">48hr Guarantee</Badge>
                      </div>
                    </div>
                    <Link href="/booking?service=move-in-out">
                      <Button className="w-full lg:w-auto bg-purple-500 hover:bg-purple-600">
                        Book Move In/Out Cleaning
                      </Button>
                    </Link>
                  </CardContent>
                </div>
                <div
                  className="bg-cover bg-center min-h-[400px] lg:min-h-full"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80')",
                  }}
                />
              </div>
            </Card>
          </div>

          <Separator className="my-16" />

          {/* Commercial Cleaning */}
          <div id="commercial" className="mb-16">
            <Card className="overflow-hidden shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div
                  className="bg-cover bg-center min-h-[400px] lg:min-h-full order-2 lg:order-1"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80')",
                  }}
                />
                <div className="p-8 lg:p-12 order-1 lg:order-2">
                  <CardHeader className="p-0 mb-8">
                    <div className="flex items-center mb-6">
                      <div className="bg-orange-100 p-3 rounded-full mr-4">
                        <Building2 className="h-8 w-8 text-orange-600" />
                      </div>
                      <div>
                        <CardTitle className="text-3xl mb-2">Commercial Cleaning</CardTitle>
                        <CardDescription className="text-lg">Professional workplace cleaning</CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 mb-6">
                      <Badge className="bg-orange-100 text-orange-800 px-3 py-1">Business Focus</Badge>
                      <Badge variant="outline" className="px-3 py-1">
                        <DollarSign className="h-4 w-4 mr-1" />
                        Custom Pricing
                      </Badge>
                      <Badge variant="outline" className="px-3 py-1">
                        <Clock className="h-4 w-4 mr-1" />
                        After Hours Available
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Commercial Services Include:</h4>
                      <div className="grid grid-cols-1 gap-3">
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Workstation and desk cleaning</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Conference room sanitization</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Restroom deep cleaning and restocking</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Break room and kitchen areas</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Floor care (vacuum, mop, polish)</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Trash removal and recycling</span>
                        </div>
                      </div>
                    </div>
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Perfect For:</h4>
                      <p className="text-gray-600 leading-relaxed">
                        Offices, retail stores, medical facilities, restaurants, and other commercial spaces. We work
                        around your business hours to minimize disruption to operations and maintain professional
                        standards.
                      </p>
                    </div>
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Flexible Scheduling:</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Daily Service</Badge>
                        <Badge variant="outline">Weekly Service</Badge>
                        <Badge variant="outline">After Hours</Badge>
                        <Badge variant="outline">Weekend Service</Badge>
                      </div>
                    </div>
                    <Link href="/contact?service=commercial">
                      <Button className="w-full lg:w-auto bg-orange-500 hover:bg-orange-600">
                        Get Commercial Quote
                      </Button>
                    </Link>
                  </CardContent>
                </div>
              </div>
            </Card>
          </div>

          <Separator className="my-16" />

          {/* Post-Construction Cleaning */}
          <div id="post-construction" className="mb-16">
            <Card className="overflow-hidden shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12">
                  <CardHeader className="p-0 mb-8">
                    <div className="flex items-center mb-6">
                      <div className="bg-red-100 p-3 rounded-full mr-4">
                        <HardHat className="h-8 w-8 text-red-600" />
                      </div>
                      <div>
                        <CardTitle className="text-3xl mb-2">Post-Construction Cleaning</CardTitle>
                        <CardDescription className="text-lg">Specialized cleanup after construction</CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 mb-6">
                      <Badge className="bg-red-100 text-red-800 px-3 py-1">Specialized</Badge>
                      <Badge variant="outline" className="px-3 py-1">
                        <DollarSign className="h-4 w-4 mr-1" />
                        $400-800/visit
                      </Badge>
                      <Badge variant="outline" className="px-3 py-1">
                        <Clock className="h-4 w-4 mr-1" />
                        8-12 hours
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Specialized Services Include:</h4>
                      <div className="grid grid-cols-1 gap-3">
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Construction dust removal from all surfaces</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Paint splatter and adhesive removal</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Window and glass deep cleaning</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Floor cleaning and polishing</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Fixture and cabinet cleaning</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Debris removal and disposal</span>
                        </div>
                      </div>
                    </div>
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Perfect For:</h4>
                      <p className="text-gray-600 leading-relaxed">
                        New construction, renovations, remodeling projects, or any construction work. We make your space
                        move-in ready by removing all construction-related mess and debris with specialized equipment.
                      </p>
                    </div>
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Special Equipment:</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">HEPA Vacuums</Badge>
                        <Badge variant="outline">Specialized Tools</Badge>
                        <Badge variant="outline">Safety Equipment</Badge>
                        <Badge variant="outline">Industrial Grade</Badge>
                      </div>
                    </div>
                    <Link href="/contact?service=post-construction">
                      <Button className="w-full lg:w-auto bg-red-500 hover:bg-red-600">Get Construction Quote</Button>
                    </Link>
                  </CardContent>
                </div>
                <div
                  className="bg-cover bg-center min-h-[400px] lg:min-h-full"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1631&q=80')",
                  }}
                />
              </div>
            </Card>
          </div>

          <Separator className="my-16" />

          {/* Specialized Services */}
          <div id="specialized" className="mb-16">
            <Card className="overflow-hidden shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div
                  className="bg-cover bg-center min-h-[400px] lg:min-h-full order-2 lg:order-1"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1563453392212-326f5e854473?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')",
                  }}
                />
                <div className="p-8 lg:p-12 order-1 lg:order-2">
                  <CardHeader className="p-0 mb-8">
                    <div className="flex items-center mb-6">
                      <div className="bg-yellow-100 p-3 rounded-full mr-4">
                        <Scissors className="h-8 w-8 text-yellow-600" />
                      </div>
                      <div>
                        <CardTitle className="text-3xl mb-2">Specialized Services</CardTitle>
                        <CardDescription className="text-lg">Targeted cleaning solutions</CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 mb-6">
                      <Badge className="bg-yellow-100 text-yellow-800 px-3 py-1">Add-On Services</Badge>
                      <Badge variant="outline" className="px-3 py-1">
                        <DollarSign className="h-4 w-4 mr-1" />
                        Varies by Service
                      </Badge>
                      <Badge variant="outline" className="px-3 py-1">
                        <Clock className="h-4 w-4 mr-1" />
                        1-4 hours
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Available Services:</h4>
                      <div className="grid grid-cols-1 gap-3">
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Carpet and upholstery cleaning</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Window washing (interior & exterior)</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Hardwood floor cleaning and polishing</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Tile and grout restoration</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Pressure washing (driveways, patios)</span>
                        </div>
                        <div className="flex items-start">
                          <Check className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Chandelier and light fixture cleaning</span>
                        </div>
                      </div>
                    </div>
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Perfect For:</h4>
                      <p className="text-gray-600 leading-relaxed">
                        Specific cleaning needs that require specialized equipment or expertise. Can be added to any
                        regular cleaning service or booked as standalone services for targeted solutions.
                      </p>
                    </div>
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">Sample Pricing:</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Carpet cleaning:</span>
                          <span className="font-semibold">$0.25-0.50/sq ft</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Window washing:</span>
                          <span className="font-semibold">$8-15/window</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Pressure washing:</span>
                          <span className="font-semibold">$0.15-0.30/sq ft</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Upholstery cleaning:</span>
                          <span className="font-semibold">$75-150/piece</span>
                        </div>
                      </div>
                    </div>
                    <Link href="/contact?service=specialized">
                      <Button className="w-full lg:w-auto bg-yellow-500 hover:bg-yellow-600">
                        Get Specialized Quote
                      </Button>
                    </Link>
                  </CardContent>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Comparison Table */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Service Comparison at a Glance</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Quick comparison to help you choose the right service for your specific needs and budget.
            </p>
          </div>

          <div className="overflow-x-auto shadow-lg rounded-lg">
            <table className="w-full bg-white">
              <thead className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                <tr>
                  <th className="p-4 text-left font-semibold">Service Type</th>
                  <th className="p-4 text-center font-semibold">Duration</th>
                  <th className="p-4 text-center font-semibold">Price Range</th>
                  <th className="p-4 text-center font-semibold">Best Frequency</th>
                  <th className="p-4 text-center font-semibold">Ideal For</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-semibold text-cyan-600">Residential Cleaning</td>
                  <td className="p-4 text-center">2-4 hours</td>
                  <td className="p-4 text-center font-semibold">$120-180</td>
                  <td className="p-4 text-center">Weekly/Bi-weekly</td>
                  <td className="p-4 text-center">Regular maintenance</td>
                </tr>
                <tr className="border-b bg-gray-50 hover:bg-gray-100 transition-colors">
                  <td className="p-4 font-semibold text-blue-600">Deep Cleaning</td>
                  <td className="p-4 text-center">4-8 hours</td>
                  <td className="p-4 text-center font-semibold">$200-350</td>
                  <td className="p-4 text-center">Quarterly</td>
                  <td className="p-4 text-center">Seasonal/thorough</td>
                </tr>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-semibold text-purple-600">Move In/Out</td>
                  <td className="p-4 text-center">6-10 hours</td>
                  <td className="p-4 text-center font-semibold">$300-500</td>
                  <td className="p-4 text-center">One-time</td>
                  <td className="p-4 text-center">Relocations</td>
                </tr>
                <tr className="border-b bg-gray-50 hover:bg-gray-100 transition-colors">
                  <td className="p-4 font-semibold text-orange-600">Commercial</td>
                  <td className="p-4 text-center">Varies</td>
                  <td className="p-4 text-center font-semibold">Custom Quote</td>
                  <td className="p-4 text-center">Daily/Weekly</td>
                  <td className="p-4 text-center">Businesses</td>
                </tr>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-semibold text-red-600">Post-Construction</td>
                  <td className="p-4 text-center">8-12 hours</td>
                  <td className="p-4 text-center font-semibold">$400-800</td>
                  <td className="p-4 text-center">One-time</td>
                  <td className="p-4 text-center">After construction</td>
                </tr>
                <tr className="bg-gray-50 hover:bg-gray-100 transition-colors">
                  <td className="p-4 font-semibold text-yellow-600">Specialized</td>
                  <td className="p-4 text-center">1-4 hours</td>
                  <td className="p-4 text-center font-semibold">Varies</td>
                  <td className="p-4 text-center">As needed</td>
                  <td className="p-4 text-center">Specific needs</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose SparkleClean Services?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to providing exceptional cleaning services that exceed your expectations every time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="bg-cyan-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Star className="h-8 w-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality Guaranteed</h3>
              <p className="text-gray-600">
                100% satisfaction guarantee on all our services. Not happy? We'll make it right.
              </p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="bg-cyan-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Trained Professionals</h3>
              <p className="text-gray-600">
                All our cleaners are thoroughly vetted, trained, and insured for your peace of mind.
              </p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="bg-cyan-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Calendar className="h-8 w-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Flexible Scheduling</h3>
              <p className="text-gray-600">
                Book online 24/7 with flexible scheduling that works around your busy life.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-cyan-500 to-blue-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Experience the SparkleClean Difference?</h2>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            Choose from our comprehensive range of cleaning services and let us take care of the cleaning while you
            focus on what matters most to you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/booking">
              <Button size="lg" className="bg-white text-cyan-600 hover:bg-gray-100 px-8 py-3">
                Book Your Service Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-cyan-600 bg-transparent px-8 py-3"
              >
                Get Free Estimate
              </Button>
            </Link>
          </div>
          <p className="text-cyan-100 mt-6">
            Questions? Call us at <span className="font-semibold">(555) 123-4567</span> or chat with us online!
          </p>
        </div>
      </section>
    </div>
  )
}
