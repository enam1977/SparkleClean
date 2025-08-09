import { Phone, Mail, MapPin, Clock } from "lucide-react"
import ContactForm from "@/components/contact-form"
import AIChatbot from "@/components/ai-chatbot"
import PhoneIntegration from "@/components/phone-integration"

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] w-full">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-90"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1596524430615-b46475ddff6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')",
          }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Contact Us</h1>
          <p className="text-xl text-white mb-8 max-w-2xl text-center">
            We're here to answer your questions and provide the information you need.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Get In Touch</h2>
              <p className="text-lg text-gray-600 mb-8">
                Have questions about our services or want to schedule a cleaning? Reach out to us using any of the
                methods below or fill out the contact form.
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="h-12 w-12 rounded-full bg-cyan-100 flex items-center justify-center mr-4">
                    <Phone className="h-6 w-6 text-cyan-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">Phone</h3>
                    <p className="text-gray-600 mb-2">(281) 555-7890</p>
                    <p className="text-gray-500 text-sm mb-3">Monday-Friday, 8am-6pm</p>
                    <PhoneIntegration />
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="h-12 w-12 rounded-full bg-cyan-100 flex items-center justify-center mr-4">
                    <Mail className="h-6 w-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">Email</h3>
                    <p className="text-gray-600">info@sparkleclean.com</p>
                    <p className="text-gray-500 text-sm mt-1">We respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="h-12 w-12 rounded-full bg-cyan-100 flex items-center justify-center mr-4">
                    <MapPin className="h-6 w-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">Office Location</h3>
                    <p className="text-gray-600">Richmond, TX 77406</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="h-12 w-12 rounded-full bg-cyan-100 flex items-center justify-center mr-4">
                    <Clock className="h-6 w-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">Business Hours</h3>
                    <p className="text-gray-600">Monday-Friday: 8am-6pm</p>
                    <p className="text-gray-600">Saturday: 9am-3pm</p>
                    <p className="text-gray-600">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Service Areas</h3>
                <p className="text-gray-600 mb-2">We proudly serve the following areas:</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-gray-600">Richmond</div>
                  <div className="text-gray-600">Katy</div>
                  <div className="text-gray-600">Sugar Land</div>
                  <div className="text-gray-600">Rosenberg</div>
                  <div className="text-gray-600">Missouri City</div>
                  <div className="text-gray-600">Fulshear</div>
                </div>
              </div>

              {/* AI Assistant Info */}
              <div className="mt-8 p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg border border-cyan-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                  🤖 AI Assistant Available
                </h3>
                <p className="text-gray-600 text-sm">
                  Our SparkleBot AI is available 24/7 to help with quotes, scheduling, and questions. Click the chat
                  button in the bottom right corner to get instant assistance!
                </p>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
                <ContactForm />
              </div>
              <div className="mt-8">
                <img
                  src="https://images.unsplash.com/photo-1577563908411-5077b6dc7624?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                  alt="Our friendly customer service team"
                  className="w-full h-auto rounded-lg shadow-md"
                />
                <p className="text-sm text-gray-500 mt-2 text-center">
                  Our friendly customer service team is ready to assist you
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Find Us</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our Richmond location makes it easy to serve the entire Greater Houston area.
            </p>
          </div>
          <div className="h-[400px] bg-gray-200 rounded-lg shadow-md overflow-hidden relative">
            {/* This is a more realistic map image */}
            <img
              src="https://images.unsplash.com/photo-1569336415962-a4bd9f69c07a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1631&q=80"
              alt="Map location"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-cyan-500 h-8 w-8 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                <MapPin className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Chatbot */}
      <AIChatbot />
    </div>
  )
}
