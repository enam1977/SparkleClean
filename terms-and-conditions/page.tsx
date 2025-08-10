import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Mail, Phone } from "lucide-react"

export default function TermsAndConditionsPage() {
  const terms = [
    {
      title: "Service Agreement",
      content:
        "By booking our cleaning services, you agree to these terms and conditions. All bookings are subject to availability and confirmation. We reserve the right to refuse service at our discretion.",
    },
    {
      title: "Pricing and Payment",
      content:
        "All prices are quoted in US dollars and are subject to change without notice. Payment is due upon completion of service unless other arrangements have been made. We accept cash, check, and major credit cards. A 3% processing fee applies to credit card payments.",
    },
    {
      title: "Liability and Insurance",
      content:
        "SparkleClean is fully licensed, bonded, and insured. While we take every precaution to protect your property, our liability is limited to the cost of re-cleaning the affected area. We are not responsible for pre-existing damage or items of extraordinary value unless specifically noted before service.",
    },
    {
      title: "Service Guarantee",
      content:
        "We guarantee 100% satisfaction with our cleaning services. If you are not completely satisfied, please contact us within 24 hours of service completion, and we will return to address any concerns at no additional charge.",
    },
    {
      title: "Cancellation Policy",
      content:
        "Cancellations must be made at least 24 hours before the scheduled service time to avoid cancellation fees. Same-day cancellations or no-shows will be charged 50% of the service fee. Recurring service customers may reschedule without penalty with 24-hour notice.",
    },
    {
      title: "Access and Security",
      content:
        "You are responsible for providing safe and reasonable access to your property. If we cannot gain access at the scheduled time, a trip charge may apply. All keys and access codes will be kept confidential and secure.",
    },
    {
      title: "Privacy and Confidentiality",
      content:
        "We respect your privacy and will not disclose any personal information about you or your property to third parties. Our staff is trained to maintain confidentiality and professionalism at all times.",
    },
    {
      title: "Limitation of Liability",
      content:
        "Our total liability for any claim arising from our services shall not exceed the amount paid for the specific service in question. We are not liable for indirect, incidental, or consequential damages.",
    },
    {
      title: "Governing Law",
      content:
        "These terms and conditions are governed by the laws of the State of Texas. Any disputes will be resolved in the courts of Texas.",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-4">
            <FileText className="h-16 w-16 text-cyan-100" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms & Conditions</h1>
          <p className="text-xl text-cyan-100 max-w-2xl mx-auto">
            Important information about our cleaning services and policies
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Introduction */}
          <Card className="mb-8 shadow-lg">
            <CardContent className="p-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                Please read these terms and conditions carefully before using our cleaning services. By booking and
                using our services, you acknowledge that you have read, understood, and agree to be bound by these
                terms.
              </p>
            </CardContent>
          </Card>

          {/* Terms */}
          <div className="space-y-6">
            {terms.map((term, index) => (
              <Card
                key={index}
                className={`shadow-sm hover:shadow-md transition-shadow ${index % 2 === 0 ? "bg-white" : "bg-cyan-50"}`}
              >
                <CardHeader>
                  <CardTitle className="text-xl text-gray-800 flex items-center">
                    <span className="bg-cyan-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                      {index + 1}
                    </span>
                    {term.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed pl-11">{term.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Last Updated */}
          <Card className="mt-8 bg-gray-100">
            <CardContent className="p-6 text-center">
              <p className="text-gray-600">
                <strong>Last Updated:</strong> January 2025
              </p>
              <p className="text-sm text-gray-500 mt-2">
                We reserve the right to update these terms and conditions at any time. Changes will be posted on this
                page and take effect immediately.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="mt-8 bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-gray-800 mb-2">Questions About Our Terms?</CardTitle>
              <p className="text-gray-600">
                If you have any questions about these terms and conditions, please contact us
              </p>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8">
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-cyan-500 mr-2" />
                  <a
                    href="tel:+12819259873"
                    className="text-cyan-600 hover:text-cyan-700 transition-colors font-medium"
                  >
                    (281) 925-9873
                  </a>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-cyan-500 mr-2" />
                  <a
                    href="mailto:info@sparklecleantx.com"
                    className="text-cyan-600 hover:text-cyan-700 transition-colors font-medium"
                  >
                    info@sparklecleantx.com
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
