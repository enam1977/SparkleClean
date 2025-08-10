"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import {
  Users,
  DollarSign,
  Clock,
  Heart,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  Star,
  Award,
} from "lucide-react"

export default function JoinWithUsPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    position: "", // This field is not used in the form, consider removing or adding to form
    experience: "", // This field is not used in the form, consider removing or adding to form
    availability: [] as string[], // This field is not used in the form, consider removing or adding to form
    transportation: "",
    backgroundCheck: false,
    references: "",
    additionalInfo: "",
    // New fields
    professionalExperience: [] as string[],
    yearsOfExperience: "",
    hoursPerWeek: [] as string[],
    currentlyEmployed: "",
    independentContractor: "",
    payingCustomers: "",
    currentCustomers: [] as string[],
    professionalExperienceDetails: "",
    cleaningPartner: "",
    hasItems: [] as string[],
    businessInsurance: "",
    legallyAbleToWork: "",
    howDidYouHear: "",
    kitchenCleaningPlan: "",
  })

  const positions = [
    {
      title: "Residential Cleaner",
      pay: "$18-22/hour",
      type: "Part-time/Full-time",
      description: "Join our residential cleaning team and help families maintain beautiful, clean homes.",
      requirements: [
        "Reliable transportation",
        "Attention to detail",
        "Physical ability to lift 25+ lbs",
        "Customer service skills",
        "Flexible schedule",
      ],
      benefits: ["Competitive hourly pay", "Flexible scheduling", "Paid training", "Performance bonuses"],
    },
    {
      title: "Commercial Cleaner",
      pay: "$20-25/hour",
      type: "Evening/Weekend",
      description: "Maintain professional office spaces and commercial buildings with our experienced team.",
      requirements: [
        "Previous commercial experience preferred",
        "Ability to work independently",
        "Evening/weekend availability",
        "Professional appearance",
        "Reliable transportation",
      ],
      benefits: ["Higher hourly rate", "Consistent schedules", "Team environment", "Growth opportunities"],
    },
    {
      title: "Team Leader",
      pay: "$25-30/hour",
      type: "Full-time",
      description: "Lead cleaning teams and ensure quality standards while mentoring new team members.",
      requirements: [
        "2+ years cleaning experience",
        "Leadership skills",
        "Valid driver's license",
        "Quality control experience",
        "Training abilities",
      ],
      benefits: ["Leadership premium pay", "Company vehicle provided", "Management training", "Career advancement"],
    },
    {
      title: "Specialized Cleaner",
      pay: "$22-28/hour",
      type: "As Needed",
      description: "Handle specialized cleaning projects including post-construction, deep cleaning, and restoration.",
      requirements: [
        "Specialized cleaning experience",
        "Own specialized equipment preferred",
        "Problem-solving skills",
        "Physical stamina",
        "Safety certification preferred",
      ],
      benefits: ["Premium project rates", "Varied work environment", "Skill development", "Equipment allowance"],
    },
  ]

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  // NOTE: This function `handleAvailabilityChange` is in the code but not used in the form.
  // Consider adding an "Availability" section to your form or removing this function if not needed.
  const handleAvailabilityChange = (day: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      availability: checked ? [...prev.availability, day] : prev.availability.filter((d) => d !== day),
    }))
  }

  const handleProfessionalExperienceChange = (value: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      professionalExperience: checked
        ? [...prev.professionalExperience, value]
        : prev.professionalExperience.filter((exp) => exp !== value),
    }))
  }

  const handleHoursPerWeekChange = (value: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      hoursPerWeek: checked ? [...prev.hoursPerWeek, value] : prev.hoursPerWeek.filter((hours) => hours !== value),
    }))
  }

  const handleCurrentCustomersChange = (value: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      currentCustomers: checked ? [...prev.currentCustomers, value] : prev.currentCustomers.filter((c) => c !== value),
    }))
  }

  const handleHasItemsChange = (value: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      hasItems: checked ? [...prev.hasItems, value] : prev.hasItems.filter((item) => item !== value),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Application submitted:", formData)
    // Handle form submission here
    alert("Thank you for your application! We will contact you within 2-3 business days.")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Join Our Team</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Build a rewarding career with SparkleClean - where your hard work is valued and your growth is supported
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <DollarSign className="h-5 w-5 mr-2" />
              Competitive Pay
            </Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Clock className="h-5 w-5 mr-2" />
              Flexible Schedule
            </Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Heart className="h-5 w-5 mr-2" />
              Great Benefits
            </Badge>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Open Positions */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Open Positions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {positions.map((position, index) => (
                  <Card key={index} className="h-full">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <CardTitle className="text-xl text-cyan-600">{position.title}</CardTitle>
                        <Badge variant="outline">{position.type}</Badge>
                      </div>
                      <div className="flex items-center text-green-600 font-bold text-lg">
                        <DollarSign className="h-5 w-5 mr-1" />
                        {position.pay}
                      </div>
                      <CardDescription>{position.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Requirements:</h4>
                        <ul className="space-y-1">
                          {position.requirements.map((req, idx) => (
                            <li key={idx} className="flex items-start text-sm">
                              <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Benefits:</h4>
                        <ul className="space-y-1">
                          {position.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start text-sm">
                              <Star className="h-4 w-4 text-cyan-600 mr-2 mt-0.5 flex-shrink-0" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Benefits Section */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-cyan-600">Why Work With SparkleClean?</CardTitle>
                <CardDescription>We believe in taking care of our team members</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <DollarSign className="h-6 w-6 text-green-600 mt-1" />
                      <div>
                        <h4 className="font-semibold">Competitive Compensation</h4>
                        <p className="text-sm text-gray-600">
                          $18-30/hour based on experience and position, plus performance bonuses
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Clock className="h-6 w-6 text-blue-600 mt-1" />
                      <div>
                        <h4 className="font-semibold">Flexible Scheduling</h4>
                        <p className="text-sm text-gray-600">
                          Choose your hours and work-life balance that fits your lifestyle
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <GraduationCap className="h-6 w-6 text-purple-600 mt-1" />
                      <div>
                        <h4 className="font-semibold">Paid Training</h4>
                        <p className="text-sm text-gray-600">
                          Comprehensive training program with ongoing skill development
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Heart className="h-6 w-6 text-red-600 mt-1" />
                      <div>
                        <h4 className="font-semibold">Health Benefits</h4>
                        <p className="text-sm text-gray-600">
                          Health insurance options available for full-time employees
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Award className="h-6 w-6 text-yellow-600 mt-1" />
                      <div>
                        <h4 className="font-semibold">Growth Opportunities</h4>
                        <p className="text-sm text-gray-600">
                          Clear advancement paths and leadership development programs
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Users className="h-6 w-6 text-cyan-600 mt-1" />
                      <div>
                        <h4 className="font-semibold">Team Environment</h4>
                        <p className="text-sm text-gray-600">
                          Supportive team culture with regular appreciation events
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Application Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-cyan-600">Employment Application</CardTitle>
                <CardDescription>Fill out the form below to apply for a position with our team</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          required
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="address">Address *</Label>
                        <Input
                          id="address"
                          value={formData.address}
                          onChange={(e) => handleInputChange("address", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) => handleInputChange("city", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="zipCode">ZIP Code *</Label>
                        <Input
                          id="zipCode"
                          value={formData.zipCode}
                          onChange={(e) => handleInputChange("zipCode", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Professional Experience */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Professional Experience</h3>

                    <div className="space-y-4">
                      <div>
                        <Label className="text-base font-medium">
                          Do you have professional paid cleaning experience?
                        </Label>
                        <div className="mt-2 space-y-2">
                          {[
                            { value: "company", label: "Yes, I've worked for a company" },
                            { value: "own-customers", label: "Yes, I have my own customers" },
                            { value: "both", label: "Yes, I've cleaned for both my own customers and with a company" },
                            { value: "none", label: "No, I do not have any professional cleaning experience" },
                          ].map((option) => (
                            <div key={option.value} className="flex items-center space-x-2">
                              <Checkbox
                                id={`prof-exp-${option.value}`}
                                checked={formData.professionalExperience.includes(option.value)}
                                onCheckedChange={(checked) =>
                                  handleProfessionalExperienceChange(option.value, checked as boolean)
                                }
                              />
                              <Label htmlFor={`prof-exp-${option.value}`} className="text-sm font-normal">
                                {option.label}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <Label className="text-base font-medium">
                          How many years of paid experience do you have? *
                        </Label>
                        <div className="mt-2 space-y-2">
                          {[
                            { value: "0-1", label: "0 up to 1 year" },
                            { value: "1-3", label: "1-3 years" },
                            { value: "3-5", label: "3-5 years" },
                            { value: "5+", label: "5+ years" },
                            { value: "10+", label: "10+ years" },
                          ].map((option) => (
                            <div key={option.value} className="flex items-center space-x-2">
                              <input
                                type="radio"
                                id={`years-exp-${option.value}`}
                                name="yearsOfExperience"
                                value={option.value}
                                checked={formData.yearsOfExperience === option.value}
                                onChange={(e) => handleInputChange("yearsOfExperience", e.target.value)}
                                className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                              />
                              <Label htmlFor={`years-exp-${option.value}`} className="text-sm font-normal">
                                {option.label}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <Label className="text-base font-medium">How many hours per week are you able to work? *</Label>
                        <div className="mt-2 space-y-2">
                          {[
                            { value: "5-10", label: "5-10 hours" },
                            { value: "10-20", label: "10-20 hours" },
                            { value: "20-30", label: "20-30 hours" },
                            { value: "30-40", label: "30-40 hours" },
                          ].map((option) => (
                            <div key={option.value} className="flex items-center space-x-2">
                              <Checkbox
                                id={`hours-${option.value}`}
                                checked={formData.hoursPerWeek.includes(option.value)}
                                onCheckedChange={(checked) =>
                                  handleHoursPerWeekChange(option.value, checked as boolean)
                                }
                              />
                              <Label htmlFor={`hours-${option.value}`} className="text-sm font-normal">
                                {option.label}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Current Employment Status */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Current Employment Status</h3>

                    <div className="space-y-4">
                      <div>
                        <Label className="text-base font-medium">
                          Are you currently employed by a cleaning company as a maid or cleaner? *
                        </Label>
                        <div className="mt-2 space-y-2">
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="currently-employed-yes"
                              name="currentlyEmployed"
                              value="yes"
                              checked={formData.currentlyEmployed === "yes"}
                              onChange={(e) => handleInputChange("currentlyEmployed", e.target.value)}
                              className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                            />
                            <Label htmlFor="currently-employed-yes" className="text-sm font-normal">
                              Yes
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="currently-employed-no"
                              name="currentlyEmployed"
                              value="no"
                              checked={formData.currentlyEmployed === "no"}
                              onChange={(e) => handleInputChange("currentlyEmployed", e.target.value)}
                              className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                            />
                            <Label htmlFor="currently-employed-no" className="text-sm font-normal">
                              No
                            </Label>
                          </div>
                        </div>
                      </div>

                      <div>
                        <Label className="text-base font-medium">
                          Are you currently working as an independent contractor or subcontractor? *
                        </Label>
                        <div className="mt-2 space-y-2">
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="independent-contractor-yes"
                              name="independentContractor"
                              value="yes"
                              checked={formData.independentContractor === "yes"}
                              onChange={(e) => handleInputChange("independentContractor", e.target.value)}
                              className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                            />
                            <Label htmlFor="independent-contractor-yes" className="text-sm font-normal">
                              Yes
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="independent-contractor-no"
                              name="independentContractor"
                              value="no"
                              checked={formData.independentContractor === "no"}
                              onChange={(e) => handleInputChange("independentContractor", e.target.value)}
                              className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                            />
                            <Label htmlFor="independent-contractor-no" className="text-sm font-normal">
                              No
                            </Label>
                          </div>
                        </div>
                      </div>

                      <div>
                        <Label className="text-base font-medium">
                          Do you currently have paying customers for house cleaning? *
                        </Label>
                        <div className="mt-2 space-y-2">
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="paying-customers-yes"
                              name="payingCustomers"
                              value="yes"
                              checked={formData.payingCustomers === "yes"}
                              onChange={(e) => handleInputChange("payingCustomers", e.target.value)}
                              className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                            />
                            <Label htmlFor="paying-customers-yes" className="text-sm font-normal">
                              Yes
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="paying-customers-no"
                              name="payingCustomers"
                              value="no"
                              checked={formData.payingCustomers === "no"}
                              onChange={(e) => handleInputChange("payingCustomers", e.target.value)}
                              className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                            />
                            <Label htmlFor="paying-customers-no" className="text-sm font-normal">
                              No
                            </Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Customer Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Customer Information</h3>

                    <div className="space-y-4">
                      <div>
                        <Label className="text-base font-medium">How many customers do you currently have? *</Label>
                        <div className="mt-2 space-y-2">
                          {[
                            { value: "0", label: "0" },
                            { value: "1-5", label: "1-5" },
                            { value: "5-10", label: "5-10" },
                            { value: "10+", label: "10+" },
                          ].map((option) => (
                            <div key={option.value} className="flex items-center space-x-2">
                              <Checkbox
                                id={`customers-${option.value}`}
                                checked={formData.currentCustomers.includes(option.value)}
                                onCheckedChange={(checked) =>
                                  handleCurrentCustomersChange(option.value, checked as boolean)
                                }
                              />
                              <Label htmlFor={`customers-${option.value}`} className="text-sm font-normal">
                                {option.label}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="professionalExperienceDetails" className="text-base font-medium">
                          What experience do you have professionally cleaning? (Ex: I've work for Maid Company X from
                          1/17 - 3/18 or I started my own cleaning company in 2005) *
                        </Label>
                        <Textarea
                          id="professionalExperienceDetails"
                          placeholder="What experience do you have professionally cleaning? (Ex: I've work for Maid Company X from 1/17 - 3/18 or I started my own cleaning company in 2005)"
                          value={formData.professionalExperienceDetails}
                          onChange={(e) => handleInputChange("professionalExperienceDetails", e.target.value)}
                          rows={4}
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label className="text-base font-medium">Do you have a Cleaning partner? *</Label>
                        <div className="mt-2 space-y-2">
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="cleaning-partner-yes"
                              name="cleaningPartner"
                              value="yes"
                              checked={formData.cleaningPartner === "yes"}
                              onChange={(e) => handleInputChange("cleaningPartner", e.target.value)}
                              className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                            />
                            <Label htmlFor="cleaning-partner-yes" className="text-sm font-normal">
                              Yes
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="cleaning-partner-no"
                              name="cleaningPartner"
                              value="no"
                              checked={formData.cleaningPartner === "no"}
                              onChange={(e) => handleInputChange("cleaningPartner", e.target.value)}
                              className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                            />
                            <Label htmlFor="cleaning-partner-no" className="text-sm font-normal">
                              No
                            </Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Resources and Requirements */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Resources and Requirements</h3>

                    <div className="space-y-4">
                      <div>
                        <Label className="text-base font-medium">
                          Which of the following do you have? Check all that apply. *
                        </Label>
                        <div className="mt-2 space-y-2">
                          {[
                            { value: "smartphone", label: "Smart Phone" },
                            { value: "car", label: "Car" },
                            { value: "drivers-license", label: "Valid Driver's License" },
                            { value: "bank-account", label: "Bank Account" },
                            { value: "cleaning-supplies", label: "Cleaning Supplies" },
                          ].map((option) => (
                            <div key={option.value} className="flex items-center space-x-2">
                              <Checkbox
                                id={`has-${option.value}`}
                                checked={formData.hasItems.includes(option.value)}
                                onCheckedChange={(checked) => handleHasItemsChange(option.value, checked as boolean)}
                              />
                              <Label htmlFor={`has-${option.value}`} className="text-sm font-normal">
                                {option.label}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <Label className="text-base font-medium">
                          Do you have Business General Liability Insurance? *
                        </Label>
                        <div className="mt-2 space-y-2">
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="business-insurance-yes"
                              name="businessInsurance"
                              value="yes"
                              checked={formData.businessInsurance === "yes"}
                              onChange={(e) => handleInputChange("businessInsurance", e.target.value)}
                              className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                            />
                            <Label htmlFor="business-insurance-yes" className="text-sm font-normal">
                              Yes
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="business-insurance-no"
                              name="businessInsurance"
                              value="no"
                              checked={formData.businessInsurance === "no"}
                              onChange={(e) => handleInputChange("businessInsurance", e.target.value)}
                              className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                            />
                            <Label htmlFor="business-insurance-no" className="text-sm font-normal">
                              No
                            </Label>
                          </div>
                        </div>
                      </div>

                      <div>
                        <Label className="text-base font-medium">Are you legally able to work in the U.S? *</Label>
                        <div className="mt-2 space-y-2">
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="legally-able-yes"
                              name="legallyAbleToWork"
                              value="yes"
                              checked={formData.legallyAbleToWork === "yes"}
                              onChange={(e) => handleInputChange("legallyAbleToWork", e.target.value)}
                              className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                            />
                            <Label htmlFor="legally-able-yes" className="text-sm font-normal">
                              Yes
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="legally-able-no"
                              name="legallyAbleToWork"
                              value="no"
                              checked={formData.legallyAbleToWork === "no"}
                              onChange={(e) => handleInputChange("legallyAbleToWork", e.target.value)}
                              className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                            />
                            <Label htmlFor="legally-able-no" className="text-sm font-normal">
                              No
                            </Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* How Did You Hear About Us */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">How did You Hear About Us</h3>

                    <div>
                      <Select onValueChange={(value) => handleInputChange("howDidYouHear", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="How did you first hear about us?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="google-search">Google Search</SelectItem>
                          <SelectItem value="social-media">Social Media</SelectItem>
                          <SelectItem value="friend-referral">Friend/Family Referral</SelectItem>
                          <SelectItem value="online-ad">Online Advertisement</SelectItem>
                          <SelectItem value="flyer">Flyer/Print Advertisement</SelectItem>
                          <SelectItem value="indeed">Indeed</SelectItem>
                          <SelectItem value="craigslist">Craigslist</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator />

                  {/* Cleaning Assessment */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Cleaning Assessment</h3>

                    <div className="space-y-4">
                      <div className="w-full">
                        <img
                          src="/images/messy-kitchen-assessment.jpg" // Ensure this image path is correct or replace with a placeholder
                          alt="Messy kitchen that needs cleaning"
                          className="w-full h-auto rounded-lg border border-gray-300"
                        />
                      </div>

                      <div>
                        <Label htmlFor="kitchenCleaningPlan" className="text-base font-medium">
                          This kitchen hasn't been cleaned in about a month. Please describe in bullet points how you
                          would clean this room, and where necessary indicate what products you would use. *
                        </Label>
                        <Textarea
                          id="kitchenCleaningPlan"
                          placeholder="This kitchen hasn't been cleaned in about a month. Please describe in bullet points how you would clean this room, and where necessary indicate what products you would use."
                          value={formData.kitchenCleaningPlan}
                          onChange={(e) => handleInputChange("kitchenCleaningPlan", e.target.value)}
                          rows={6}
                          className="mt-2"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Additional Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Additional Information</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="transportation">Do you have reliable transportation? *</Label>
                        <Select onValueChange={(value) => handleInputChange("transportation", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select an option" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="yes">Yes, I have reliable transportation</SelectItem>
                            <SelectItem value="no">No, I need transportation assistance</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="backgroundCheck"
                          checked={formData.backgroundCheck}
                          onCheckedChange={(checked) => handleInputChange("backgroundCheck", checked)}
                        />
                        <Label htmlFor="backgroundCheck" className="text-sm">
                          I consent to a background check as part of the employment process *
                        </Label>
                      </div>

                      <div>
                        <Label htmlFor="references">Professional References (Name, Phone, Relationship)</Label>
                        <Textarea
                          id="references"
                          placeholder="Please provide at least 2 professional references..."
                          value={formData.references}
                          onChange={(e) => handleInputChange("references", e.target.value)}
                          rows={4}
                        />
                      </div>

                      <div>
                        <Label htmlFor="additionalInfo">Additional Information</Label>
                        <Textarea
                          id="additionalInfo"
                          placeholder="Tell us why you'd like to work with SparkleClean, any special skills, or other relevant information..."
                          value={formData.additionalInfo}
                          onChange={(e) => handleInputChange("additionalInfo", e.target.value)}
                          rows={4}
                        />
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700">
                    Submit Application
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-cyan-600">Contact HR</CardTitle>
                <CardDescription>Questions about employment?</CardDescription>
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
                    <p className="font-semibold">Email HR</p>
                    <a href="mailto:hr@sparklecleantx.com" className="text-cyan-600 hover:underline">
                      hr@sparklecleantx.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-cyan-600" />
                  <div>
                    <p className="font-semibold">Office Location</p>
                    <p className="text-sm text-gray-600">Houston, TX Metro Area</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-cyan-600" />
                  <div>
                    <p className="font-semibold">HR Hours</p>
                    <p className="text-sm text-gray-600">Mon-Fri: 9AM-5PM</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-cyan-600">Employee Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Competitive hourly wages</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Flexible scheduling options</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Paid training program</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Performance bonuses</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Health insurance (full-time)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Paid time off</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Retirement savings plan</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Career advancement opportunities</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-cyan-600">Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-2">
                    <div className="bg-cyan-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      1
                    </div>
                    <p>Submit your application</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="bg-cyan-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      2
                    </div>
                    <p>Phone screening within 2-3 business days</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="bg-cyan-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      3
                    </div>
                    <p>In-person interview and skills assessment</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="bg-cyan-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      4
                    </div>
                    <p>Background check and reference verification</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="bg-cyan-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      5
                    </div>
                    <p>Job offer and paid training begins</p>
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
