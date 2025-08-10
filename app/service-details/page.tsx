import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Home,
  Building2,
  Sparkles,
  Truck,
  HardHat,
  Scissors,
  CheckCircle,
  Clock,
  Users,
  Star,
  Shield,
  Phone,
} from "lucide-react"
import Link from "next/link"

export default function ServiceDetailsPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Service Details</h1>
          <p className="text-xl text-white mb-8 max-w-2xl text-center">
            Detailed breakdown of what's included in each of our professional cleaning services
          </p>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">What You'll Receive</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Every service is performed by trained professionals using eco-friendly products and professional-grade
              equipment. Here's exactly what's included in each service type.
            </p>
          </div>

          <div className="space-y-16">
            {/* Residential Cleaning */}
            <div id="residential" className="scroll-mt-20">
              <Card className="overflow-hidden border-2 border-cyan-100">
                <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 pb-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Home className="h-10 w-10 text-cyan-500 mr-4" />
                      <div>
                        <CardTitle className="text-3xl text-gray-800">Residential Cleaning</CardTitle>
                        <CardDescription className="text-lg text-gray-600">
                          Regular home maintenance cleaning
                        </CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-cyan-600">$120-180</div>
                      <div className="text-sm text-gray-500">2-4 hours</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-green-100 text-green-800">Most Popular</Badge>
                    <Badge variant="outline">Weekly/Bi-weekly</Badge>
                    <Badge variant="outline">Eco-Friendly</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-cyan-500 mr-2" />
                        Kitchen Deep Clean
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Countertops wiped and sanitized</li>
                        <li>• Sink cleaned and polished</li>
                        <li>• Stovetop and range hood cleaned</li>
                        <li>• Microwave interior and exterior</li>
                        <li>• Cabinet fronts wiped down</li>
                        <li>• Appliance exteriors cleaned</li>
                        <li>• Floor swept and mopped</li>
                        <li>• Trash emptied and liner replaced</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-cyan-500 mr-2" />
                        Bathroom Sanitization
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Toilet cleaned inside and out</li>
                        <li>• Shower/tub scrubbed and disinfected</li>
                        <li>• Sink and faucet polished</li>
                        <li>• Mirror cleaned streak-free</li>
                        <li>• Floor mopped and sanitized</li>
                        <li>• Towels folded and arranged</li>
                        <li>• Trash emptied</li>
                        <li>• Toilet paper restocked if provided</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-cyan-500 mr-2" />
                        Living Areas
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• All surfaces dusted thoroughly</li>
                        <li>• Furniture polished (wood surfaces)</li>
                        <li>• Carpets vacuumed completely</li>
                        <li>• Hard floors swept and mopped</li>
                        <li>• Cushions fluffed and arranged</li>
                        <li>• Coffee tables and end tables cleaned</li>
                        <li>• Baseboards wiped down</li>
                        <li>• Light switches and door handles sanitized</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-cyan-500 mr-2" />
                        Bedrooms
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Beds made with fresh linens</li>
                        <li>• All surfaces dusted</li>
                        <li>• Floors vacuumed/mopped</li>
                        <li>• Nightstands and dressers cleaned</li>
                        <li>• Mirrors cleaned</li>
                        <li>• Closet floors vacuumed</li>
                        <li>• Trash emptied</li>
                        <li>• General tidying and organization</li>
                      </ul>
                    </div>
                  </div>
                  <Separator className="my-6" />
                  <div className="bg-cyan-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-gray-800 mb-2">Perfect For:</h5>
                    <p className="text-gray-600">
                      Busy families, working professionals, elderly residents, or anyone who wants to maintain a clean
                      home without the time commitment. Ideal for weekly, bi-weekly, or monthly maintenance.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Deep Cleaning */}
            <div id="deep-cleaning" className="scroll-mt-20">
              <Card className="overflow-hidden border-2 border-blue-100">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 pb-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Sparkles className="h-10 w-10 text-blue-500 mr-4" />
                      <div>
                        <CardTitle className="text-3xl text-gray-800">Deep Cleaning</CardTitle>
                        <CardDescription className="text-lg text-gray-600">
                          Intensive, thorough cleaning service
                        </CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">$200-350</div>
                      <div className="text-sm text-gray-500">4-8 hours</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-blue-100 text-blue-800">Seasonal</Badge>
                    <Badge variant="outline">Comprehensive</Badge>
                    <Badge variant="outline">Spring Cleaning</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="bg-blue-50 p-4 rounded-lg mb-6">
                    <p className="text-blue-800 font-medium">
                      <strong>Includes everything in Residential Cleaning PLUS:</strong>
                    </p>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-blue-500 mr-2" />
                        Extended Kitchen Service
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Inside oven cleaning (racks, walls, door)</li>
                        <li>• Refrigerator interior deep clean</li>
                        <li>• Inside microwave thorough scrub</li>
                        <li>• Cabinet interiors wiped down</li>
                        <li>• Drawer organizers cleaned</li>
                        <li>• Backsplash detailed cleaning</li>
                        <li>• Light fixtures cleaned</li>
                        <li>• Behind appliances (accessible areas)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-blue-500 mr-2" />
                        Bathroom Deep Service
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Grout scrubbing and whitening</li>
                        <li>• Tile deep cleaning and polishing</li>
                        <li>• Shower door tracks cleaned</li>
                        <li>• Exhaust fan cleaning</li>
                        <li>• Behind toilet deep clean</li>
                        <li>• Medicine cabinet interior</li>
                        <li>• Light fixtures and bulbs cleaned</li>
                        <li>• Baseboards and corners detailed</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-blue-500 mr-2" />
                        Detailed Living Areas
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Behind and under furniture cleaning</li>
                        <li>• Baseboards and trim detailed</li>
                        <li>• Door frames and moldings</li>
                        <li>• Light switches and outlet covers</li>
                        <li>• Ceiling fans (reachable)</li>
                        <li>• Window sills and tracks</li>
                        <li>• Interior window cleaning</li>
                        <li>• Air vents dusted</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-blue-500 mr-2" />
                        Bedroom Deep Clean
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Under bed cleaning (accessible)</li>
                        <li>• Closet organization and cleaning</li>
                        <li>• Dresser drawers wiped inside</li>
                        <li>• Lamp shades dusted</li>
                        <li>• Picture frames and artwork</li>
                        <li>• Windowsills and blinds</li>
                        <li>• Baseboard detailed cleaning</li>
                        <li>• Door frames and handles</li>
                      </ul>
                    </div>
                  </div>
                  <Separator className="my-6" />
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-gray-800 mb-2">Perfect For:</h5>
                    <p className="text-gray-600">
                      Spring cleaning, preparing for special events, after illness recovery, seasonal maintenance, or
                      when starting a new regular cleaning schedule. Recommended quarterly or bi-annually.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Move In/Out Cleaning */}
            <div id="move-in-out" className="scroll-mt-20">
              <Card className="overflow-hidden border-2 border-purple-100">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 pb-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Truck className="h-10 w-10 text-purple-500 mr-4" />
                      <div>
                        <CardTitle className="text-3xl text-gray-800">Move In/Out Cleaning</CardTitle>
                        <CardDescription className="text-lg text-gray-600">
                          Complete cleaning for relocations
                        </CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-purple-600">$300-500</div>
                      <div className="text-sm text-gray-500">6-10 hours</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-purple-100 text-purple-800">Comprehensive</Badge>
                    <Badge variant="outline">Move-in Ready</Badge>
                    <Badge variant="outline">Deposit Protection</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="bg-purple-50 p-4 rounded-lg mb-6">
                    <p className="text-purple-800 font-medium">
                      <strong>Includes everything in Deep Cleaning PLUS:</strong>
                    </p>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-purple-500 mr-2" />
                        Complete Interior
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• All cabinets inside and out</li>
                        <li>• All drawers cleaned thoroughly</li>
                        <li>• All closets swept and wiped</li>
                        <li>• Pantry shelves cleaned</li>
                        <li>• Medicine cabinets sanitized</li>
                        <li>• All light fixtures detailed</li>
                        <li>• Switch plates and outlets</li>
                        <li>• Door frames and thresholds</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-purple-500 mr-2" />
                        Wall & Surface Treatment
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Wall washing and spot cleaning</li>
                        <li>• Scuff marks and fingerprints removed</li>
                        <li>• All baseboards detailed</li>
                        <li>• Crown molding dusted</li>
                        <li>• Window frames and sills</li>
                        <li>• All interior windows cleaned</li>
                        <li>• Blinds cleaned thoroughly</li>
                        <li>• Ceiling fans completely cleaned</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-purple-500 mr-2" />
                        Appliance Deep Clean
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Refrigerator complete interior/exterior</li>
                        <li>• Oven interior, racks, and exterior</li>
                        <li>• Dishwasher interior and filter</li>
                        <li>• Washer and dryer interior/exterior</li>
                        <li>• All small appliance areas</li>
                        <li>• Behind appliances (accessible)</li>
                        <li>• Appliance cords and plugs</li>
                        <li>• Dryer vent cleaning (accessible)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-purple-500 mr-2" />
                        Additional Areas
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Garage floor swept and spot cleaned</li>
                        <li>• Basement/utility room cleaning</li>
                        <li>• Patio/deck swept and cleaned</li>
                        <li>• Entry ways detailed</li>
                        <li>• Stair railings and spindles</li>
                        <li>• All door handles and locks</li>
                        <li>• Thermostat and control panels</li>
                        <li>• Final walkthrough inspection</li>
                      </ul>
                    </div>
                  </div>
                  <Separator className="my-6" />
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-gray-800 mb-2">Perfect For:</h5>
                    <p className="text-gray-600">
                      Moving into a new home, preparing to sell your current home, end-of-lease cleaning for renters, or
                      ensuring you get your security deposit back. Essential for real estate transactions.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Commercial Cleaning */}
            <div id="commercial" className="scroll-mt-20">
              <Card className="overflow-hidden border-2 border-orange-100">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-yellow-50 pb-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Building2 className="h-10 w-10 text-orange-500 mr-4" />
                      <div>
                        <CardTitle className="text-3xl text-gray-800">Commercial/Office Cleaning</CardTitle>
                        <CardDescription className="text-lg text-gray-600">
                          Professional workplace cleaning
                        </CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-orange-600">Custom</div>
                      <div className="text-sm text-gray-500">After Hours</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-orange-100 text-orange-800">Business Focus</Badge>
                    <Badge variant="outline">Flexible Schedule</Badge>
                    <Badge variant="outline">Professional</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-orange-500 mr-2" />
                        Workspace Cleaning
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• All desks and workstations wiped</li>
                        <li>• Computer monitors and keyboards</li>
                        <li>• Phone sanitization</li>
                        <li>• Chair cleaning and sanitizing</li>
                        <li>• Filing cabinets dusted</li>
                        <li>• Office supplies organized</li>
                        <li>• Trash and recycling emptied</li>
                        <li>• Paper shredding bins emptied</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-orange-500 mr-2" />
                        Common Areas
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Reception area detailed cleaning</li>
                        <li>• Conference rooms sanitized</li>
                        <li>• Waiting areas maintained</li>
                        <li>• Lobby floors and surfaces</li>
                        <li>• Elevator interiors cleaned</li>
                        <li>• Stairwells swept and mopped</li>
                        <li>• Break room deep cleaning</li>
                        <li>• Water cooler area sanitized</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-orange-500 mr-2" />
                        Restroom Service
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Complete sanitization</li>
                        <li>• Toilet paper restocking</li>
                        <li>• Paper towel refilling</li>
                        <li>• Soap dispenser refilling</li>
                        <li>• Mirror streak-free cleaning</li>
                        <li>• Floor mopping and disinfecting</li>
                        <li>• Trash emptying and liner replacement</li>
                        <li>• Air freshener maintenance</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-orange-500 mr-2" />
                        Floor Care
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Carpet vacuuming (high-traffic areas)</li>
                        <li>• Hard floor mopping and polishing</li>
                        <li>• Entrance mat cleaning</li>
                        <li>• Spot cleaning as needed</li>
                        <li>• Baseboard wiping</li>
                        <li>• Floor drain cleaning</li>
                        <li>• Safety inspection walkthrough</li>
                        <li>• Final quality check</li>
                      </ul>
                    </div>
                  </div>
                  <Separator className="my-6" />
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-gray-800 mb-2">Perfect For:</h5>
                    <p className="text-gray-600">
                      Offices, retail stores, medical facilities, restaurants, and other commercial spaces. We work
                      around your business hours to minimize disruption to operations. Available daily, weekly, or
                      custom schedules.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Post-Construction */}
            <div id="post-construction" className="scroll-mt-20">
              <Card className="overflow-hidden border-2 border-red-100">
                <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50 pb-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <HardHat className="h-10 w-10 text-red-500 mr-4" />
                      <div>
                        <CardTitle className="text-3xl text-gray-800">Post-Construction Cleaning</CardTitle>
                        <CardDescription className="text-lg text-gray-600">
                          Specialized cleanup after construction
                        </CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-red-600">$400-800</div>
                      <div className="text-sm text-gray-500">8-12 hours</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-red-100 text-red-800">Specialized</Badge>
                    <Badge variant="outline">Heavy Duty</Badge>
                    <Badge variant="outline">Professional Equipment</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-red-500 mr-2" />
                        Dust & Debris Removal
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Construction dust removal (all surfaces)</li>
                        <li>• HEPA vacuum filtration system</li>
                        <li>• Drywall dust elimination</li>
                        <li>• Sawdust and wood shavings</li>
                        <li>• Metal shavings and debris</li>
                        <li>• Insulation particles removed</li>
                        <li>• Air vent cleaning and replacement</li>
                        <li>• Final dust-free inspection</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-red-500 mr-2" />
                        Surface Restoration
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Paint splatter removal</li>
                        <li>• Adhesive and tape residue</li>
                        <li>• Caulk and grout cleaning</li>
                        <li>• Sticker and label removal</li>
                        <li>• Protective film removal</li>
                        <li>• Scuff mark elimination</li>
                        <li>• Surface polishing and restoration</li>
                        <li>• Final protective coating application</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-red-500 mr-2" />
                        Deep Cleaning Service
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• All windows inside and outside</li>
                        <li>• Window tracks and frames</li>
                        <li>• Light fixtures completely cleaned</li>
                        <li>• Ceiling fans detailed</li>
                        <li>• All cabinet interiors</li>
                        <li>• Appliance deep cleaning</li>
                        <li>• Bathroom complete sanitization</li>
                        <li>• Kitchen deep clean and polish</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-red-500 mr-2" />
                        Final Preparation
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Floor cleaning and polishing</li>
                        <li>• Carpet cleaning (if applicable)</li>
                        <li>• Debris removal and disposal</li>
                        <li>• Final walkthrough inspection</li>
                        <li>• Touch-up cleaning as needed</li>
                        <li>• Move-in ready certification</li>
                        <li>• Quality assurance checklist</li>
                        <li>• Customer satisfaction guarantee</li>
                      </ul>
                    </div>
                  </div>
                  <Separator className="my-6" />
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-gray-800 mb-2">Perfect For:</h5>
                    <p className="text-gray-600">
                      New construction, renovations, remodeling projects, or any construction work. We make your space
                      move-in ready by removing all construction-related mess and debris using specialized equipment and
                      techniques.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Specialized Services */}
            <div id="specialized" className="scroll-mt-20">
              <Card className="overflow-hidden border-2 border-yellow-100">
                <CardHeader className="bg-gradient-to-r from-yellow-50 to-amber-50 pb-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Scissors className="h-10 w-10 text-yellow-500 mr-4" />
                      <div>
                        <CardTitle className="text-3xl text-gray-800">Specialized Services</CardTitle>
                        <CardDescription className="text-lg text-gray-600">Targeted cleaning solutions</CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-yellow-600">Varies</div>
                      <div className="text-sm text-gray-500">1-4 hours</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-yellow-100 text-yellow-800">Add-On Services</Badge>
                    <Badge variant="outline">Professional Equipment</Badge>
                    <Badge variant="outline">Expert Techniques</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-yellow-500 mr-2" />
                        Carpet & Upholstery
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Deep steam cleaning ($0.25-0.50/sq ft)</li>
                        <li>• Stain removal treatment</li>
                        <li>• Pet odor elimination</li>
                        <li>• Scotchgard protection application</li>
                        <li>• Furniture upholstery cleaning</li>
                        <li>• Area rug cleaning</li>
                        <li>• Carpet deodorizing</li>
                        <li>• Fast-drying techniques</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-yellow-500 mr-2" />
                        Window Services
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Interior window cleaning ($8-15/window)</li>
                        <li>• Exterior window cleaning</li>
                        <li>• Screen cleaning and repair</li>
                        <li>• Window track deep cleaning</li>
                        <li>• Sill and frame detailing</li>
                        <li>• Streak-free guarantee</li>
                        <li>• High window accessibility</li>
                        <li>• Seasonal maintenance programs</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-yellow-500 mr-2" />
                        Floor Care
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Hardwood floor deep cleaning</li>
                        <li>• Floor polishing and waxing</li>
                        <li>• Tile and grout restoration</li>
                        <li>• Natural stone care</li>
                        <li>• Vinyl and laminate maintenance</li>
                        <li>• Floor sealing services</li>
                        <li>• Scratch and scuff repair</li>
                        <li>• Protective coating application</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-yellow-500 mr-2" />
                        Exterior Services
                      </h4>
                      <ul className="space-y-2 text-gray-600 ml-7">
                        <li>• Pressure washing ($0.15-0.30/sq ft)</li>
                        <li>• Driveway and walkway cleaning</li>
                        <li>• Patio and deck restoration</li>
                        <li>• Siding and exterior walls</li>
                        <li>• Fence cleaning and staining</li>
                        <li>• Gutter cleaning service</li>
                        <li>• Pool area maintenance</li>
                        <li>• Outdoor furniture cleaning</li>
                      </ul>
                    </div>
                  </div>
                  <Separator className="my-6" />
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-gray-800 mb-2">Perfect For:</h5>
                    <p className="text-gray-600">
                      Specific cleaning needs that require specialized equipment or expertise. Can be added to any
                      regular cleaning service or booked as standalone services. Perfect for seasonal maintenance or
                      special occasions.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Service Guarantee */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Service Guarantee</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every service comes with our comprehensive satisfaction guarantee and professional standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-cyan-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">100% Satisfaction</h3>
              <p className="text-gray-600">
                If you're not completely satisfied, we'll return within 24 hours to make it right.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Trained Professionals</h3>
              <p className="text-gray-600">
                All cleaners are background-checked, trained, and insured for your peace of mind.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Quality Supplies</h3>
              <p className="text-gray-600">
                We bring all eco-friendly cleaning supplies and professional-grade equipment.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">On-Time Service</h3>
              <p className="text-gray-600">
                We arrive on time and complete your service within the estimated timeframe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-cyan-500 to-blue-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Experience the Difference?</h2>
          <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
            Choose the service that's right for you and let our professionals take care of the rest.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/booking">
              <Button size="lg" className="bg-white text-cyan-600 hover:bg-gray-100">
                Book Your Service
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-cyan-600 bg-transparent">
                <Phone className="h-4 w-4 mr-2" />
                Call (281) 925-9873
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
