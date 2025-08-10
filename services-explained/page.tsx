import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Home, Building2, Sparkles, Truck, HardHat, Scissors, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function ServicesExplainedPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] w-full">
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
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Our Services Explained</h1>
          <p className="text-xl text-white mb-8 max-w-2xl text-center">
            Understanding the differences between our cleaning services to help you choose the perfect solution.
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Service Types & Differences</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Each of our cleaning services is designed for specific needs and situations. Here's a detailed breakdown
              of what makes each service unique and when you should choose each one.
            </p>
          </div>

          <div className="space-y-12">
            {/* Residential Cleaning */}
            <Card className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8">
                  <CardHeader className="p-0 mb-6">
                    <div className="flex items-center mb-4">
                      <Home className="h-8 w-8 text-cyan-500 mr-3" />
                      <div>
                        <CardTitle className="text-2xl">Residential Cleaning</CardTitle>
                        <CardDescription className="text-lg">Regular home maintenance cleaning</CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2 mb-4">
                      <Badge variant="secondary">$120-180/visit</Badge>
                      <Badge variant="outline">2-4 hours</Badge>
                      <Badge className="bg-green-100 text-green-800">Most Popular</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Dusting all surfaces and furniture</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Vacuuming carpets and mopping floors</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Kitchen cleaning (counters, sink, appliances)</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Bathroom sanitization and cleaning</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Trash removal and bed making</span>
                        </li>
                      </ul>
                    </div>
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">Best For:</h4>
                      <p className="text-sm text-gray-600">
                        Busy families, working professionals, elderly residents, or anyone who wants to maintain a clean
                        home without the time commitment. Perfect for weekly, bi-weekly, or monthly schedules.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">Frequency Options:</h4>
                      <div className="flex gap-2">
                        <Badge variant="outline">Weekly</Badge>
                        <Badge variant="outline">Bi-weekly</Badge>
                        <Badge variant="outline">Monthly</Badge>
                        <Badge variant="outline">One-time</Badge>
                      </div>
                    </div>
                  </CardContent>
                </div>
                <div
                  className="bg-cover bg-center min-h-[300px] lg:min-h-full"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')",
                  }}
                />
              </div>
            </Card>

            {/* Deep Cleaning */}
            <Card className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div
                  className="bg-cover bg-center min-h-[300px] lg:min-h-full order-2 lg:order-1"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80')",
                  }}
                />
                <div className="p-8 order-1 lg:order-2">
                  <CardHeader className="p-0 mb-6">
                    <div className="flex items-center mb-4">
                      <Sparkles className="h-8 w-8 text-cyan-500 mr-3" />
                      <div>
                        <CardTitle className="text-2xl">Deep Cleaning</CardTitle>
                        <CardDescription className="text-lg">Intensive, thorough cleaning service</CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2 mb-4">
                      <Badge variant="secondary">$200-350/visit</Badge>
                      <Badge variant="outline">4-8 hours</Badge>
                      <Badge className="bg-blue-100 text-blue-800">Seasonal</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Everything in residential cleaning PLUS:</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Behind and under furniture cleaning</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Baseboards, door frames, and light fixtures</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Interior window cleaning</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Inside appliances (oven, refrigerator, microwave)</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Cabinet fronts and inside drawers</span>
                        </li>
                      </ul>
                    </div>
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">Best For:</h4>
                      <p className="text-sm text-gray-600">
                        Spring cleaning, preparing for special events, after illness recovery, seasonal maintenance, or
                        when starting a new regular cleaning schedule. Ideal for homes that haven't been professionally
                        cleaned in months.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">Recommended Frequency:</h4>
                      <div className="flex gap-2">
                        <Badge variant="outline">Quarterly</Badge>
                        <Badge variant="outline">Bi-annually</Badge>
                        <Badge variant="outline">Before events</Badge>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>

            {/* Move In/Out Cleaning */}
            <Card className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8">
                  <CardHeader className="p-0 mb-6">
                    <div className="flex items-center mb-4">
                      <Truck className="h-8 w-8 text-cyan-500 mr-3" />
                      <div>
                        <CardTitle className="text-2xl">Move In/Out Cleaning</CardTitle>
                        <CardDescription className="text-lg">Complete cleaning for relocations</CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2 mb-4">
                      <Badge variant="secondary">$300-500/visit</Badge>
                      <Badge variant="outline">6-10 hours</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Comprehensive</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Everything in deep cleaning PLUS:</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Inside all cabinets and closets</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Wall washing and spot cleaning</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Light fixture deep cleaning</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Garage/basement sweeping</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Patio/deck cleaning</span>
                        </li>
                      </ul>
                    </div>
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">Best For:</h4>
                      <p className="text-sm text-gray-600">
                        Moving into a new home, preparing to sell your current home, end-of-lease cleaning for renters,
                        or ensuring you get your security deposit back. Essential for real estate transactions.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">Special Features:</h4>
                      <div className="flex gap-2">
                        <Badge variant="outline">Move-in Ready</Badge>
                        <Badge variant="outline">Deposit Protection</Badge>
                        <Badge variant="outline">Real Estate Approved</Badge>
                      </div>
                    </div>
                  </CardContent>
                </div>
                <div
                  className="bg-cover bg-center min-h-[300px] lg:min-h-full"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80')",
                  }}
                />
              </div>
            </Card>

            {/* Commercial/Office Cleaning */}
            <Card className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div
                  className="bg-cover bg-center min-h-[300px] lg:min-h-full order-2 lg:order-1"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80')",
                  }}
                />
                <div className="p-8 order-1 lg:order-2">
                  <CardHeader className="p-0 mb-6">
                    <div className="flex items-center mb-4">
                      <Building2 className="h-8 w-8 text-cyan-500 mr-3" />
                      <div>
                        <CardTitle className="text-2xl">Commercial/Office Cleaning</CardTitle>
                        <CardDescription className="text-lg">Professional workplace cleaning</CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2 mb-4">
                      <Badge variant="secondary">Custom Pricing</Badge>
                      <Badge variant="outline">After Hours</Badge>
                      <Badge className="bg-orange-100 text-orange-800">Business Focus</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Workstation and desk cleaning</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Conference room sanitization</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Restroom deep cleaning and restocking</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Break room and kitchen areas</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Floor care (vacuum, mop, polish)</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Trash removal and recycling</span>
                        </li>
                      </ul>
                    </div>
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">Best For:</h4>
                      <p className="text-sm text-gray-600">
                        Offices, retail stores, medical facilities, restaurants, and other commercial spaces. We work
                        around your business hours to minimize disruption to operations.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">Schedule Options:</h4>
                      <div className="flex gap-2">
                        <Badge variant="outline">Daily</Badge>
                        <Badge variant="outline">Weekly</Badge>
                        <Badge variant="outline">After Hours</Badge>
                        <Badge variant="outline">Weekends</Badge>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>

            {/* Post-Construction Cleaning */}
            <Card className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8">
                  <CardHeader className="p-0 mb-6">
                    <div className="flex items-center mb-4">
                      <HardHat className="h-8 w-8 text-cyan-500 mr-3" />
                      <div>
                        <CardTitle className="text-2xl">Post-Construction Cleaning</CardTitle>
                        <CardDescription className="text-lg">Specialized cleanup after construction</CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2 mb-4">
                      <Badge variant="secondary">$400-800/visit</Badge>
                      <Badge variant="outline">8-12 hours</Badge>
                      <Badge className="bg-red-100 text-red-800">Specialized</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Construction dust removal from all surfaces</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Paint splatter and adhesive removal</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Window and glass deep cleaning</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Floor cleaning and polishing</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Fixture and cabinet cleaning</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Debris removal and disposal</span>
                        </li>
                      </ul>
                    </div>
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">Best For:</h4>
                      <p className="text-sm text-gray-600">
                        New construction, renovations, remodeling projects, or any construction work. We make your space
                        move-in ready by removing all construction-related mess and debris.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">Special Equipment:</h4>
                      <div className="flex gap-2">
                        <Badge variant="outline">HEPA Vacuums</Badge>
                        <Badge variant="outline">Specialized Tools</Badge>
                        <Badge variant="outline">Safety Gear</Badge>
                      </div>
                    </div>
                  </CardContent>
                </div>
                <div
                  className="bg-cover bg-center min-h-[300px] lg:min-h-full"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1631&q=80')",
                  }}
                />
              </div>
            </Card>

            {/* Specialized Services */}
            <Card className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div
                  className="bg-cover bg-center min-h-[300px] lg:min-h-full order-2 lg:order-1"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1563453392212-326f5e854473?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')",
                  }}
                />
                <div className="p-8 order-1 lg:order-2">
                  <CardHeader className="p-0 mb-6">
                    <div className="flex items-center mb-4">
                      <Scissors className="h-8 w-8 text-cyan-500 mr-3" />
                      <div>
                        <CardTitle className="text-2xl">Specialized Services</CardTitle>
                        <CardDescription className="text-lg">Targeted cleaning solutions</CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2 mb-4">
                      <Badge variant="secondary">Varies by Service</Badge>
                      <Badge variant="outline">As Needed</Badge>
                      <Badge className="bg-yellow-100 text-yellow-800">Add-On</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">Services Available:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Carpet and upholstery cleaning</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Window washing (interior & exterior)</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Hardwood floor cleaning and polishing</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Tile and grout restoration</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Pressure washing (driveways, patios)</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-cyan-500 mr-2 mt-0.5" />
                          <span className="text-sm">Chandelier and light fixture cleaning</span>
                        </li>
                      </ul>
                    </div>
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">Best For:</h4>
                      <p className="text-sm text-gray-600">
                        Specific cleaning needs that require specialized equipment or expertise. Can be added to any
                        regular cleaning service or booked as standalone services.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">Pricing:</h4>
                      <div className="space-y-1 text-sm">
                        <p>• Carpet cleaning: $0.25-0.50/sq ft</p>
                        <p>• Window washing: $8-15/window</p>
                        <p>• Pressure washing: $0.15-0.30/sq ft</p>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Service Comparison</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Quick comparison to help you choose the right service for your needs.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-md">
              <thead className="bg-cyan-500 text-white">
                <tr>
                  <th className="p-4 text-left">Service Type</th>
                  <th className="p-4 text-center">Duration</th>
                  <th className="p-4 text-center">Price Range</th>
                  <th className="p-4 text-center">Frequency</th>
                  <th className="p-4 text-center">Best For</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4 font-semibold">Residential Cleaning</td>
                  <td className="p-4 text-center">2-4 hours</td>
                  <td className="p-4 text-center">$120-180</td>
                  <td className="p-4 text-center">Weekly/Bi-weekly</td>
                  <td className="p-4 text-center">Regular maintenance</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="p-4 font-semibold">Deep Cleaning</td>
                  <td className="p-4 text-center">4-8 hours</td>
                  <td className="p-4 text-center">$200-350</td>
                  <td className="p-4 text-center">Quarterly</td>
                  <td className="p-4 text-center">Seasonal/thorough</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold">Move In/Out</td>
                  <td className="p-4 text-center">6-10 hours</td>
                  <td className="p-4 text-center">$300-500</td>
                  <td className="p-4 text-center">One-time</td>
                  <td className="p-4 text-center">Relocations</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="p-4 font-semibold">Commercial</td>
                  <td className="p-4 text-center">Varies</td>
                  <td className="p-4 text-center">Custom</td>
                  <td className="p-4 text-center">Daily/Weekly</td>
                  <td className="p-4 text-center">Businesses</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold">Post-Construction</td>
                  <td className="p-4 text-center">8-12 hours</td>
                  <td className="p-4 text-center">$400-800</td>
                  <td className="p-4 text-center">One-time</td>
                  <td className="p-4 text-center">After construction</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-4 font-semibold">Specialized</td>
                  <td className="p-4 text-center">1-4 hours</td>
                  <td className="p-4 text-center">Varies</td>
                  <td className="p-4 text-center">As needed</td>
                  <td className="p-4 text-center">Specific needs</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-cyan-500 to-blue-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Still Not Sure Which Service You Need?</h2>
          <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
            Contact us for a free consultation and we'll help you choose the perfect cleaning solution.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-cyan-600 hover:bg-gray-100">
                Get Free Consultation
              </Button>
            </Link>
            <Link href="/booking">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-cyan-600 bg-transparent">
                Book Service Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
