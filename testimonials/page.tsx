import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import Link from "next/link"
import TestimonialCard from "@/components/testimonial-card"

export default function TestimonialsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] w-full">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-90"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/placeholder.svg?height=300&width=1200')" }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Customer Testimonials</h1>
          <p className="text-xl text-white mb-8 max-w-2xl text-center">
            See what our satisfied customers have to say about our services.
          </p>
        </div>
      </section>

      {/* Rating Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between bg-cyan-50 rounded-lg p-8 shadow-md">
              <div className="text-center md:text-left mb-6 md:mb-0">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Our Customer Ratings</h2>
                <p className="text-lg text-gray-600">Based on 500+ verified reviews across multiple platforms</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-cyan-600 mb-2">4.9</div>
                <div className="flex justify-center mb-2">
                  <Star className="h-6 w-6 text-yellow-400 fill-current" />
                  <Star className="h-6 w-6 text-yellow-400 fill-current" />
                  <Star className="h-6 w-6 text-yellow-400 fill-current" />
                  <Star className="h-6 w-6 text-yellow-400 fill-current" />
                </div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">What Our Customers Say</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Read testimonials from our satisfied customers across different service areas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TestimonialCard
              name="Sarah Johnson"
              location="Downtown"
              rating={5}
              testimonial="The team was professional, thorough, and left my home spotless. I couldn't be happier with the service! They paid attention to every detail and even cleaned areas I hadn't thought about."
              imageUrl="/placeholder.svg?height=100&width=100"
            />
            <TestimonialCard
              name="Michael Chen"
              location="Westside"
              rating={5}
              testimonial="I've tried several cleaning services, but SparkleClean is by far the best. They pay attention to every detail and are always reliable. My office has never looked better!"
              imageUrl="/placeholder.svg?height=100&width=100"
            />
            <TestimonialCard
              name="Emily Rodriguez"
              location="North Hills"
              rating={4}
              testimonial="Reliable, consistent, and thorough. I've been using their services for over a year and have never been disappointed. The team is always friendly and accommodating."
              imageUrl="/placeholder.svg?height=100&width=100"
            />
            <TestimonialCard
              name="David Wilson"
              location="Eastwood"
              rating={5}
              testimonial="After my renovation project, SparkleClean made my home look brand new. Their post-construction cleaning service is exceptional. I highly recommend them for any cleaning needs."
              imageUrl="/placeholder.svg?height=100&width=100"
            />
            <TestimonialCard
              name="Jennifer Lee"
              location="Southpark"
              rating={5}
              testimonial="As a busy professional, having SparkleClean take care of my home has been a lifesaver. Their recurring cleaning service is affordable and top-notch. My home is always fresh!"
              imageUrl="/placeholder.svg?height=100&width=100"
            />
            <TestimonialCard
              name="Robert Garcia"
              location="Riverside"
              rating={4}
              testimonial="The deep cleaning service transformed my apartment. Areas that hadn't been properly cleaned in years now look amazing. The team was professional and efficient."
              imageUrl="/placeholder.svg?height=100&width=100"
            />
            <TestimonialCard
              name="Amanda Taylor"
              location="Downtown"
              rating={5}
              testimonial="I used SparkleClean for my move-out cleaning and got my full security deposit back! The landlord was impressed with how clean everything was. Worth every penny."
              imageUrl="/placeholder.svg?height=100&width=100"
            />
            <TestimonialCard
              name="Thomas Brown"
              location="Westside"
              rating={5}
              testimonial="Our office building has never looked better since we started using SparkleClean's commercial services. The team is professional, thorough, and always on schedule."
              imageUrl="/placeholder.svg?height=100&width=100"
            />
            <TestimonialCard
              name="Sophia Martinez"
              location="North Hills"
              rating={4}
              testimonial="The carpet cleaning service brought my old carpets back to life! Stains I thought would never come out are completely gone. I'm amazed at the results."
              imageUrl="/placeholder.svg?height=100&width=100"
            />
          </div>
        </div>
      </section>

      {/* Review Platforms */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Find Us On Review Platforms</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Check out our reviews on these popular platforms or leave your own feedback.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-16 w-16 mx-auto mb-4">
                <img
                  src="/placeholder.svg?height=64&width=64"
                  alt="Google Reviews"
                  className="h-full w-full object-contain"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Google</h3>
              <div className="flex justify-center mb-3">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
              </div>
              <p className="text-gray-600 mb-4">4.9 stars from 250+ reviews</p>
              <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                Read Reviews
              </Button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-16 w-16 mx-auto mb-4">
                <img
                  src="/placeholder.svg?height=64&width=64"
                  alt="Yelp Reviews"
                  className="h-full w-full object-contain"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Yelp</h3>
              <div className="flex justify-center mb-3">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
              </div>
              <p className="text-gray-600 mb-4">4.8 stars from 150+ reviews</p>
              <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                Read Reviews
              </Button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-16 w-16 mx-auto mb-4">
                <img
                  src="/placeholder.svg?height=64&width=64"
                  alt="Facebook Reviews"
                  className="h-full w-full object-contain"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Facebook</h3>
              <div className="flex justify-center mb-3">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
              </div>
              <p className="text-gray-600 mb-4">4.9 stars from 100+ reviews</p>
              <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                Read Reviews
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Leave a Review */}
      <section className="py-16 bg-cyan-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Share Your Experience</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Had a great experience with SparkleClean? We'd love to hear about it! Leave a review on your favorite
            platform.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">Leave a Review</Button>
            <Link href="/contact">
              <Button variant="outline" className="text-cyan-600 border-cyan-600 hover:bg-cyan-50">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
