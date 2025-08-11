import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Settings } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">SparkleClean</h3>
            <p className="text-gray-300 mb-4">
              Professional cleaning services you can trust. We make your space sparkle with attention to detail and
              reliable service.
            </p>
            <div className="flex items-center text-gray-300 mb-2">
              <MapPin className="h-4 w-4 mr-2" />
              <span>Serving Greater Houston, Dallas, Austin & San Antonio</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link
                  href="/services#residential"
                  className="hover:text-cyan-400 transition-colors"
                  title="Weekly, bi-weekly, or monthly home cleaning"
                >
                  Residential Cleaning
                </Link>
              </li>
              <li>
                <Link
                  href="/services#deep-cleaning"
                  className="hover:text-cyan-400 transition-colors"
                  title="Intensive cleaning for seasonal or special occasions"
                >
                  Deep Cleaning
                </Link>
              </li>
              <li>
                <Link
                  href="/services#move-in-out"
                  className="hover:text-cyan-400 transition-colors"
                  title="Complete cleaning for moving in or out"
                >
                  Move-in/Move-out
                </Link>
              </li>
              <li>
                <Link
                  href="/services#commercial"
                  className="hover:text-cyan-400 transition-colors"
                  title="Professional office and workplace cleaning"
                >
                  Office Cleaning
                </Link>
              </li>
              <li>
                <Link
                  href="/services#post-construction"
                  className="hover:text-cyan-400 transition-colors"
                  title="Cleanup after construction or renovation work"
                >
                  Post-Construction
                </Link>
              </li>
              <li>
                <Link
                  href="/services#specialized"
                  className="hover:text-cyan-400 transition-colors"
                  title="Carpet, upholstery, and window cleaning"
                >
                  Specialized Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/about" className="hover:text-cyan-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-cyan-400 transition-colors">
                  Book Now
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-cyan-400 transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-cyan-400 transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-cyan-400 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/service-details" className="hover:text-cyan-400 transition-colors">
                  Service Details
                </Link>
              </li>
            </ul>
          </div>

          {/* Help & Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Help & Legal</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/faq" className="hover:text-cyan-400 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-cyan-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-cyan-400 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/join-with-us" className="hover:text-cyan-400 transition-colors">
                  Join with us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                <a href="tel:+12819259873" className="hover:text-cyan-400 transition-colors">
                  (281) 925-9873
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                <a href="mailto:info@sparklecleantx.com" className="hover:text-cyan-400 transition-colors">
                  info@sparklecleantx.com
                </a>
              </div>
              <div className="flex items-start">
                <Clock className="h-4 w-4 mr-2 mt-1" />
                <div>
                  <p>Mon-Fri: 8:00 AM - 6:00 PM</p>
                  <p>Sat: 9:00 AM - 4:00 PM</p>
                  <p>Sun: Closed</p>
                </div>
              </div>
              <div className="pt-2 border-t border-gray-700">
                <Link
                  href="/admin"
                  className="flex items-center text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  <Settings className="h-3 w-3 mr-1" />
                  Admin Panel
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 SparkleClean. All rights reserved.</p>
          <p className="mt-2 text-sm">Licensed, Bonded & Insured • Satisfaction Guaranteed</p>
        </div>
      </div>
    </footer>
  )
}
