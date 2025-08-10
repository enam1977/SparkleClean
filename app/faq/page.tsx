import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MessageCircle, Clock, Shield, Star, Users, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Get answers to common questions about our cleaning services, pricing, and policies
          </p>
          <div className="flex flex-wrap justify-center gap-4">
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
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* FAQ Content */}
          <div className="lg:col-span-2">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl text-cyan-600">General Questions</CardTitle>
                <CardDescription>Basic information about our services</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>What areas do you serve?</AccordionTrigger>
                    <AccordionContent>
                      We proudly serve the Greater Houston, Dallas, Austin, and San Antonio metropolitan areas. This
                      includes surrounding suburbs and communities within a 50-mile radius of each city center. Contact
                      us to confirm service availability in your specific location.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-2">
                    <AccordionTrigger>Are you licensed and insured?</AccordionTrigger>
                    <AccordionContent>
                      Yes, SparkleClean is fully licensed, bonded, and insured. We carry comprehensive liability
                      insurance and workers' compensation coverage to protect both our clients and our team members. All
                      our cleaners undergo background checks and are trained professionals.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-3">
                    <AccordionTrigger>How do you ensure quality service?</AccordionTrigger>
                    <AccordionContent>
                      We maintain high standards through regular training, detailed checklists, quality inspections, and
                      customer feedback. Each cleaning is backed by our satisfaction guarantee - if you're not
                      completely happy, we'll return within 24 hours to make it right at no additional cost.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-4">
                    <AccordionTrigger>Do I need to be home during the cleaning?</AccordionTrigger>
                    <AccordionContent>
                      No, you don't need to be home. Many of our clients provide us with access instructions (spare key,
                      lockbox, or garage code) so we can clean while they're at work. We're fully insured and bonded,
                      and all team members are background-checked for your peace of mind.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl text-cyan-600">Pricing & Payment</CardTitle>
                <CardDescription>Information about costs and payment options</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="pricing-1">
                    <AccordionTrigger>How much do your services cost?</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2">
                        <p>
                          <strong>Residential Cleaning:</strong> $120-180 (2-4 hours)
                        </p>
                        <p>
                          <strong>Deep Cleaning:</strong> $200-350 (4-8 hours)
                        </p>
                        <p>
                          <strong>Move In/Out:</strong> $300-500 (6-10 hours)
                        </p>
                        <p>
                          <strong>Post-Construction:</strong> $400-800 (8-12 hours)
                        </p>
                        <p className="text-sm text-gray-600 mt-2">
                          Prices vary based on home size, condition, and specific requirements. We provide free
                          estimates for all services.
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="pricing-2">
                    <AccordionTrigger>What payment methods do you accept?</AccordionTrigger>
                    <AccordionContent>
                      We accept cash, check, and all major credit cards (Visa, MasterCard, American Express, Discover).
                      Payment is due upon completion of service. For recurring services, we can set up automatic billing
                      for your convenience.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="pricing-3">
                    <AccordionTrigger>Do you offer discounts for regular service?</AccordionTrigger>
                    <AccordionContent>
                      Yes! We offer discounts for recurring services: 10% off bi-weekly cleanings and 15% off weekly
                      cleanings. We also provide seasonal promotions and referral bonuses. Contact us for current offers
                      and to set up regular service.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="pricing-4">
                    <AccordionTrigger>Is there a cancellation fee?</AccordionTrigger>
                    <AccordionContent>
                      We require 24-hour notice for cancellations or rescheduling. Cancellations with less than 24-hour
                      notice may incur a $50 fee. Same-day cancellations are subject to a 50% service charge. We
                      understand emergencies happen and will work with you on a case-by-case basis.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl text-cyan-600">Service Details</CardTitle>
                <CardDescription>Specific information about our cleaning services</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="service-1">
                    <AccordionTrigger>What's included in a standard residential cleaning?</AccordionTrigger>
                    <AccordionContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-2">Kitchen:</h4>
                          <ul className="text-sm space-y-1">
                            <li>• Clean countertops & backsplash</li>
                            <li>• Wipe down appliances (exterior)</li>
                            <li>• Clean sink & faucet</li>
                            <li>• Sweep & mop floors</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Bathrooms:</h4>
                          <ul className="text-sm space-y-1">
                            <li>• Clean & disinfect toilet</li>
                            <li>• Clean shower/tub</li>
                            <li>• Wipe mirrors & fixtures</li>
                            <li>• Sweep & mop floors</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Living Areas:</h4>
                          <ul className="text-sm space-y-1">
                            <li>• Dust furniture & surfaces</li>
                            <li>• Vacuum carpets & rugs</li>
                            <li>• Sweep & mop hard floors</li>
                            <li>• Empty trash bins</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Bedrooms:</h4>
                          <ul className="text-sm space-y-1">
                            <li>• Make beds (if linens available)</li>
                            <li>• Dust surfaces</li>
                            <li>• Vacuum floors</li>
                            <li>• Empty wastebaskets</li>
                          </ul>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="service-2">
                    <AccordionTrigger>What's the difference between regular and deep cleaning?</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-green-600">Regular Cleaning includes:</h4>
                          <p className="text-sm">
                            Maintenance cleaning of visible surfaces, floors, bathrooms, and kitchen. Perfect for
                            ongoing upkeep.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-blue-600">Deep Cleaning adds:</h4>
                          <ul className="text-sm space-y-1 ml-4">
                            <li>• Inside appliances (oven, refrigerator, microwave)</li>
                            <li>• Baseboards and window sills</li>
                            <li>• Light fixtures and ceiling fans</li>
                            <li>• Cabinet fronts and door frames</li>
                            <li>• Behind/under furniture (where accessible)</li>
                            <li>• Detailed bathroom grout cleaning</li>
                          </ul>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="service-3">
                    <AccordionTrigger>Do you bring your own cleaning supplies?</AccordionTrigger>
                    <AccordionContent>
                      Yes, we bring all necessary cleaning supplies and equipment, including eco-friendly products that
                      are safe for children and pets. If you have specific product preferences or allergies, we're happy
                      to use your supplies or discuss alternative products that meet your needs.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="service-4">
                    <AccordionTrigger>How long does a typical cleaning take?</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2">
                        <p>
                          <strong>Regular Cleaning:</strong> 2-4 hours (depending on home size)
                        </p>
                        <p>
                          <strong>Deep Cleaning:</strong> 4-8 hours (first-time service)
                        </p>
                        <p>
                          <strong>Move In/Out:</strong> 6-10 hours (comprehensive cleaning)
                        </p>
                        <p>
                          <strong>Post-Construction:</strong> 8-12 hours (detailed cleanup)
                        </p>
                        <p className="text-sm text-gray-600 mt-2">
                          Times vary based on home size, condition, and specific requirements. We'll provide an
                          estimated timeframe when scheduling your service.
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-cyan-600">Scheduling & Policies</CardTitle>
                <CardDescription>Booking and policy information</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="schedule-1">
                    <AccordionTrigger>How far in advance should I book?</AccordionTrigger>
                    <AccordionContent>
                      We recommend booking at least 48-72 hours in advance for regular services. For deep cleaning,
                      move-in/out, or post-construction services, we suggest 1-2 weeks notice. However, we often
                      accommodate same-day or next-day requests based on availability.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="schedule-2">
                    <AccordionTrigger>What are your operating hours?</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2">
                        <p>
                          <strong>Service Hours:</strong>
                        </p>
                        <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                        <p>Saturday: 9:00 AM - 4:00 PM</p>
                        <p>Sunday: Closed</p>
                        <p className="text-sm text-gray-600 mt-2">
                          Office hours for booking and inquiries match our service hours. Emergency services may be
                          available outside these hours for an additional fee.
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="schedule-3">
                    <AccordionTrigger>Do you work on holidays?</AccordionTrigger>
                    <AccordionContent>
                      We're closed on major holidays (New Year's Day, Memorial Day, Independence Day, Labor Day,
                      Thanksgiving, Christmas Day). We may offer limited service on other holidays with advance notice
                      and holiday rates may apply.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="schedule-4">
                    <AccordionTrigger>What if I'm not satisfied with the service?</AccordionTrigger>
                    <AccordionContent>
                      Your satisfaction is guaranteed! If you're not completely happy with our service, contact us
                      within 24 hours and we'll return to address any concerns at no additional charge. We stand behind
                      our work and want every customer to be 100% satisfied.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-cyan-600">Still Have Questions?</CardTitle>
                <CardDescription>Get in touch with our friendly team</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-cyan-600" />
                  <div>
                    <p className="font-semibold">Call Us</p>
                    <a href="tel:+12819259873" className="text-cyan-600 hover:underline">
                      (281) 925-9873
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-cyan-600" />
                  <div>
                    <p className="font-semibold">Email Us</p>
                    <a href="mailto:info@sparklecleantx.com" className="text-cyan-600 hover:underline">
                      info@sparklecleantx.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-cyan-600" />
                  <div>
                    <p className="font-semibold">Business Hours</p>
                    <p className="text-sm text-gray-600">Mon-Fri: 8AM-6PM</p>
                    <p className="text-sm text-gray-600">Sat: 9AM-4PM</p>
                  </div>
                </div>

                <Button asChild className="w-full">
                  <Link href="/contact">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Contact Us
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-cyan-600">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/booking">Book a Cleaning</Link>
                </Button>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/services">View Services</Link>
                </Button>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/testimonials">Read Reviews</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-cyan-600">Why Choose SparkleClean?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Licensed & Insured</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Background-Checked Staff</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Satisfaction Guarantee</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Eco-Friendly Products</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Flexible Scheduling</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
