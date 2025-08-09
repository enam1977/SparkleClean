import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] w-full">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-90"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1586282391129-76a6df230234?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')",
          }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Cleaning Tips & Insights</h1>
          <p className="text-xl text-white mb-8 max-w-2xl text-center">
            Expert advice, helpful guides, and professional cleaning tips for your home and office.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Article 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
                alt="Natural cleaning products"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="text-sm text-cyan-600 mb-2">Eco-Friendly Cleaning</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  10 Natural Cleaning Solutions for a Healthier Home
                </h3>
                <p className="text-gray-600 mb-4">
                  Discover eco-friendly alternatives to harsh chemical cleaners that are safe for your family and pets.
                </p>
                <Link href="/blog/natural-cleaning-solutions">
                  <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Article 2 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
                alt="Spring cleaning checklist"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="text-sm text-cyan-600 mb-2">Seasonal Cleaning</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">The Ultimate Spring Cleaning Checklist</h3>
                <p className="text-gray-600 mb-4">
                  A comprehensive guide to deep cleaning your home from top to bottom this spring season.
                </p>
                <Link href="/blog/spring-cleaning-checklist">
                  <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Article 3 - Fixed Kitchen Cleaning image */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1556911220-bda9f7f7597b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                alt="Kitchen cleaning"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="text-sm text-cyan-600 mb-2">Kitchen Cleaning</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  5 Kitchen Cleaning Hacks Professional Cleaners Use
                </h3>
                <p className="text-gray-600 mb-4">
                  Learn the secrets of the pros to keep your kitchen spotless with minimal effort.
                </p>
                <Link href="/blog/kitchen-cleaning-hacks">
                  <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Article 4 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                alt="Bathroom cleaning"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="text-sm text-cyan-600 mb-2">Bathroom Cleaning</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  How to Keep Your Bathroom Spotless Between Professional Cleanings
                </h3>
                <p className="text-gray-600 mb-4">
                  Simple daily and weekly routines to maintain a clean bathroom with minimal effort.
                </p>
                <Link href="/blog/bathroom-cleaning-tips">
                  <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Article 5 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                alt="Carpet cleaning"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="text-sm text-cyan-600 mb-2">Carpet Care</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  The Complete Guide to Carpet Cleaning and Maintenance
                </h3>
                <p className="text-gray-600 mb-4">
                  Learn how to properly care for your carpets to extend their life and keep them looking new.
                </p>
                <Link href="/blog/carpet-cleaning-guide">
                  <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Article 6 - Fixed Appliance Cleaning image */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1603794067602-9feaa4f70e0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
                alt="Cleaning appliances"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="text-sm text-cyan-600 mb-2">Appliance Cleaning</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">How to Deep Clean Your Kitchen Appliances</h3>
                <p className="text-gray-600 mb-4">
                  Step-by-step guides for cleaning refrigerators, ovens, microwaves, and other kitchen appliances.
                </p>
                <Link href="/blog/appliance-cleaning">
                  <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Article 7 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                alt="Home organization"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="text-sm text-cyan-600 mb-2">Organization</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Decluttering Tips for a More Organized Home
                </h3>
                <p className="text-gray-600 mb-4">
                  Practical strategies to reduce clutter and create a more organized living space.
                </p>
                <Link href="/blog/decluttering-tips">
                  <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Article 8 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                alt="Moving cleaning"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="text-sm text-cyan-600 mb-2">Moving Tips</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">The Ultimate Move-Out Cleaning Checklist</h3>
                <p className="text-gray-600 mb-4">
                  Everything you need to know to leave your old home spotless and get your security deposit back.
                </p>
                <Link href="/blog/move-out-cleaning">
                  <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Article 9 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1563453392212-326f5e854473?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                alt="Window cleaning"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="text-sm text-cyan-600 mb-2">Window Care</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Streak-Free Window Cleaning: Professional Tips
                </h3>
                <p className="text-gray-600 mb-4">
                  Learn how to achieve crystal clear, streak-free windows using professional techniques.
                </p>
                <Link href="/blog/window-cleaning-tips">
                  <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Article 10 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1584622781564-1d987f7333c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                alt="Green cleaning"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="text-sm text-cyan-600 mb-2">Green Cleaning</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Sustainable Cleaning Practices for an Eco-Friendly Home
                </h3>
                <p className="text-gray-600 mb-4">
                  How to reduce your environmental impact while keeping your home clean and healthy.
                </p>
                <Link href="/blog/sustainable-cleaning">
                  <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-cyan-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Stay Updated with Cleaning Tips</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter to receive the latest cleaning tips, guides, and special offers.
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-white px-6">Subscribe</Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-cyan-500 to-blue-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready for a Professional Clean?</h2>
          <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
            Let our experts handle the cleaning while you focus on what matters most.
          </p>
          <Link href="/booking">
            <Button size="lg" className="bg-white text-cyan-600 hover:bg-gray-100">
              Book a Cleaning
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
