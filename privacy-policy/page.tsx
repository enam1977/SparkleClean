import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Mail, Phone } from "lucide-react"

export default function PrivacyPolicyPage() {
  const policyPoints = [
    {
      title: "Information Collection",
      content:
        "Before or at the time of collecting personal information, we will identify the purposes for which information is being collected.",
    },
    {
      title: "Information Use",
      content:
        "We will collect and use personal information solely with the objective of fulfilling those purposes specified by us and for other compatible purposes, unless we obtain the consent of the individual concerned or as required by law.",
    },
    {
      title: "Information Retention",
      content: "We will only retain personal information as long as necessary for the fulfillment of those purposes.",
    },
    {
      title: "Lawful Collection",
      content:
        "We will collect personal information by lawful and fair means and, where appropriate, with the knowledge or consent of the individual concerned.",
    },
    {
      title: "Data Accuracy",
      content:
        "Personal data should be relevant to the purposes for which it is to be used, and, to the extent necessary for those purposes, should be accurate, complete, and up-to-date.",
    },
    {
      title: "Security Safeguards",
      content:
        "We will protect personal information by reasonable security safeguards against loss or theft, as well as unauthorized access, disclosure, copying, use or modification.",
    },
    {
      title: "Policy Transparency",
      content:
        "We will make readily available to customers information about our policies and practices relating to the management of personal information.",
    },
    {
      title: "Commitment to Privacy",
      content:
        "We are committed to conducting our business in accordance with these principles in order to ensure that the confidentiality of personal information is protected and maintained.",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-4">
            <Shield className="h-16 w-16 text-cyan-100" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-cyan-100 max-w-2xl mx-auto">The stuff our lawyers make us say</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Introduction */}
          <Card className="mb-8 shadow-lg">
            <CardContent className="p-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                Your privacy is very important to us. Accordingly, we have developed this Policy in order for you to
                understand how we collect, use, communicate and disclose and make use of personal information. The
                following outlines our privacy policy.
              </p>
            </CardContent>
          </Card>

          {/* Policy Points */}
          <div className="space-y-6">
            {policyPoints.map((point, index) => (
              <Card
                key={index}
                className={`shadow-sm hover:shadow-md transition-shadow ${index % 2 === 0 ? "bg-white" : "bg-cyan-50"}`}
              >
                <CardHeader>
                  <CardTitle className="text-xl text-gray-800 flex items-center">
                    <span className="bg-cyan-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                      {index + 1}
                    </span>
                    {point.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed pl-11">{point.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Information */}
          <Card className="mt-12 bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-gray-800 mb-2">Privacy Questions?</CardTitle>
              <p className="text-gray-600">If you have any questions about our privacy policy, please contact us</p>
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
