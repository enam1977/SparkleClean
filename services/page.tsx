import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"
import ServiceDetailCard from "@/components/service-detail-card"

export default function ServicesPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Our Cleaning Services</h1>
          <p className="text-xl text-white mb-8 max-w-2xl text-center">
            Professional cleaning solutions tailored to your specific needs.
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Comprehensive Cleaning Solutions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From regular maintenance to specialized cleaning, we offer a wide range of services to keep your spaces
              clean, healthy, and inviting.
            </p>
          </div>

          <ServiceDetailCard
            title="Residential Cleaning"
            description="Our residential cleaning services are designed to give you back your time while ensuring your home is spotless. Whether you need regular maintenance or a one-time deep clean, our team has you covered."
            features={[
              "Weekly, bi-weekly, or monthly cleaning schedules",
              "Customized cleaning plans based on your needs",
              "Thorough cleaning of all living spaces",
              "Special attention to kitchens and bathrooms",
              "Eco-friendly cleaning products available",
            ]}
            imageUrl="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            reversed={false}
          />

          <div className="my-16 border-t border-gray-200"></div>

          <ServiceDetailCard
            title="Commercial Cleaning"
            description="Maintain a clean, professional environment for your employees and customers with our commercial cleaning services. We work around your schedule to minimize disruption to your business operations."
            features={[
              "Office cleaning and maintenance",
              "Retail space cleaning",
              "Medical facility sanitization",
              "After-hours cleaning services",
              "Customized cleaning schedules",
            ]}
            imageUrl="https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80"
            reversed={true}
          />

          <div className="my-16 border-t border-gray-200"></div>

          <ServiceDetailCard
            title="Deep Cleaning"
            description="Our deep cleaning service goes beyond regular maintenance to tackle built-up dirt, grime, and allergens. Perfect for seasonal cleaning or preparing for special events."
            features={[
              "Detailed cleaning of all surfaces",
              "Behind and under furniture cleaning",
              "Baseboards, door frames, and light fixtures",
              "Interior window cleaning",
              "Appliance cleaning inside and out",
            ]}
            imageUrl="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
            reversed={false}
          />

          <div className="my-16 border-t border-gray-200"></div>

          <ServiceDetailCard
            title="Move In/Out Cleaning"
            description="Whether you're moving into a new home or leaving your current one, our move in/out cleaning ensures the space is in perfect condition. We help you make a fresh start or leave on a good note."
            features={[
              "Complete cleaning of all rooms",
              "Inside cabinet and drawer cleaning",
              "Appliance cleaning",
              "Window sill and track cleaning",
              "Baseboards and door frame cleaning",
            ]}
            imageUrl="https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
            reversed={true}
          />

          <div className="my-16 border-t border-gray-200"></div>

          <ServiceDetailCard
            title="Post-Construction Cleaning"
            description="After construction or renovation, our specialized cleaning team removes dust, debris, and construction residue to make your space move-in ready."
            features={[
              "Dust removal from all surfaces",
              "Window and glass cleaning",
              "Floor cleaning and polishing",
              "Paint and adhesive spot removal",
              "Fixture and cabinet cleaning",
            ]}
            imageUrl="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1631&q=80"
            reversed={false}
          />

          <div className="my-16 border-t border-gray-200"></div>

          <ServiceDetailCard
            title="Specialized Services"
            description="In addition to our standard cleaning services, we offer specialized solutions to address specific cleaning needs."
            features={[
              "Carpet and upholstery cleaning",
              "Window washing (interior and exterior)",
              "Hardwood floor cleaning and polishing",
              "Tile and grout cleaning",
              "Pressure washing for exterior surfaces",
            ]}
            imageUrl="https://images.unsplash.com/photo-1563453392212-326f5e854473?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            reversed={true}
          />
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Pricing</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer competitive pricing with no hidden fees. Contact us for a custom quote based on your specific
              needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Basic Clean</h3>
              <p className="text-cyan-600 text-3xl font-bold mb-6">
                $120<span className="text-sm text-gray-500 font-normal"> / visit</span>
              </p>
              <ul className="mb-8 space-y-3">
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-cyan-500 mr-2 mt-0.5" />
                  <span className="text-gray-600">General dusting and vacuuming</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-cyan-500 mr-2 mt-0.5" />
                  <span className="text-gray-600">Bathroom cleaning</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-cyan-500 mr-2 mt-0.5" />
                  <span className="text-gray-600">Kitchen cleaning</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-cyan-500 mr-2 mt-0.5" />
                  <span className="text-gray-600">Floor cleaning</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-cyan-500 mr-2 mt-0.5" />
                  <span className="text-gray-600">Trash removal</span>
                </li>
              </ul>
              <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">Book Now</Button>
            </div>
            <div className="bg-cyan-500 p-8 rounded-lg shadow-md transform md:-translate-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Deep Clean</h3>
              <p className="text-white text-3xl font-bold mb-6">
                $200<span className="text-sm text-cyan-100 font-normal"> / visit</span>
              </p>
              <ul className="mb-8 space-y-3">
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-white mr-2 mt-0.5" />
                  <span className="text-white">All Basic Clean services</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-white mr-2 mt-0.5" />
                  <span className="text-white">Deep carpet cleaning</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-white mr-2 mt-0.5" />
                  <span className="text-white">Interior window cleaning</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-white mr-2 mt-0.5" />
                  <span className="text-white">Baseboards and door frames</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-white mr-2 mt-0.5" />
                  <span className="text-white">Inside cabinets and drawers</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-white mr-2 mt-0.5" />
                  <span className="text-white">Appliance cleaning</span>
                </li>
              </ul>
              <Button className="w-full bg-white text-cyan-600 hover:bg-gray-100">Book Now</Button>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Move In/Out</h3>
              <p className="text-cyan-600 text-3xl font-bold mb-6">
                $300<span className="text-sm text-gray-500 font-normal"> / visit</span>
              </p>
              <ul className="mb-8 space-y-3">
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-cyan-500 mr-2 mt-0.5" />
                  <span className="text-gray-600">All Deep Clean services</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-cyan-500 mr-2 mt-0.5" />
                  <span className="text-gray-600">Wall cleaning</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-cyan-500 mr-2 mt-0.5" />
                  <span className="text-gray-600">Light fixture cleaning</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-cyan-500 mr-2 mt-0.5" />
                  <span className="text-gray-600">Garage sweeping</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-cyan-500 mr-2 mt-0.5" />
                  <span className="text-gray-600">Patio/deck cleaning</span>
                </li>
              </ul>
              <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">Book Now</Button>
            </div>
          </div>
          <div className="text-center mt-12">
            <p className="text-lg text-gray-600 mb-6">
              Need a custom cleaning plan? Contact us for a personalized quote.
            </p>
            <Link href="/contact">
              <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                Get a Custom Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-cyan-500 to-blue-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Schedule Your Cleaning?</h2>
          <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
            Book your service today and experience the SparkleClean difference.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/booking">
              <Button size="lg" className="bg-white text-cyan-600 hover:bg-gray-100">
                Book Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-cyan-600">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
