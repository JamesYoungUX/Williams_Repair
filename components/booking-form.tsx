"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, MapPin, Phone } from "lucide-react"
import { addCustomer, addBooking, getCustomerByEmail } from "@/lib/firestore"
import { getCurrentUser, getCustomerData } from "@/lib/auth"

export function BookingForm() {
  const searchParams = useSearchParams()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    vehicleType: "",
    make: "",
    model: "",
    year: "",
    description: "",
    preferredDate: "",
    preferredTime: "",
    serviceLocation: "",
  })

  // Pre-fill form with URL parameters and authenticated user data
  useEffect(() => {
    const service = searchParams.get("service")
    const category = searchParams.get("category")
    const duration = searchParams.get("duration")
    const price = searchParams.get("price")

    if (service) {
      // Map service names to form values
      let serviceType = ""
      if (service.includes("Auto Oil Change")) serviceType = "auto-oil-change"
      else if (service.includes("Boat Oil Change")) serviceType = "boat-oil-change"
      else if (service.includes("Auto Repair")) serviceType = "auto-repair"
      else if (service.includes("Boat")) serviceType = "boat-maintenance"
      else if (service.includes("Boiler")) serviceType = "boiler-repair"
      else if (service.includes("Small Engine")) serviceType = "small-engine"

      setFormData(prev => ({
        ...prev,
        serviceType,
        description: `Service: ${service}\nCategory: ${category || ""}\nDuration: ${duration || ""}\nPrice: ${price || ""}`
      }))
    }

    // Pre-fill with authenticated user data
    const loadUserData = async () => {
      const currentUser = getCurrentUser()
      if (currentUser) {
        try {
          const customerData = await getCustomerData(currentUser.uid)
          if (customerData) {
            setFormData(prev => ({
              ...prev,
              name: customerData.name,
              email: customerData.email,
              phone: customerData.phone
            }))
          }
        } catch (error) {
          console.error("Error loading user data:", error)
        }
      }
    }

    loadUserData()
  }, [searchParams])

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage("")

    try {
      // Check if mobile service is selected
      if (formData.serviceLocation === "mobile") {
        // Redirect to checkout page for mobile service
        window.location.href = "/checkout"
        return
      }

      // Check if customer already exists
      let customerId = null
      const existingCustomer = await getCustomerByEmail(formData.email)
      
      if (existingCustomer) {
        customerId = existingCustomer.id
      } else {
        // Add new customer
        customerId = await addCustomer({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.customerAddress || ""
        })
      }

      // Add booking
      await addBooking({
        customerId: customerId!,
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        customerAddress: formData.customerAddress || "",
        serviceType: formData.serviceType,
        vehicleType: formData.vehicleType || "",
        make: formData.make || "",
        model: formData.model || "",
        year: formData.year || "",
        description: formData.description,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        serviceLocation: formData.serviceLocation,
        travelChargePaid: formData.serviceLocation === "mobile"
      })

      setSubmitMessage("Booking submitted successfully! We'll contact you within 2 hours to confirm your appointment.")
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        serviceType: "",
        vehicleType: "",
        make: "",
        model: "",
        year: "",
        description: "",
        preferredDate: "",
        preferredTime: "",
        serviceLocation: "",
        customerAddress: ""
      })

    } catch (error) {
      console.error("Error submitting booking:", error)
      setSubmitMessage("There was an error submitting your booking. Please try again or call us at 999 555-1212.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Schedule Your Service</CardTitle>
        <p className="text-gray-600">Fill out the form below and we'll confirm your appointment within 2 hours</p>
        {searchParams.get("service") && (
          <div className="bg-blue-50 p-3 rounded-lg mt-4">
            <p className="text-sm text-blue-800">
              <strong>Pre-selected Service:</strong> {searchParams.get("service")}
            </p>
            <p className="text-xs text-blue-600 mt-1">
              Price: {searchParams.get("price")} | Duration: {searchParams.get("duration")}
            </p>
          </div>
        )}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Customer Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Customer Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          {/* Service Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Service Details</h3>
            <div>
              <Label htmlFor="serviceType">Service Type *</Label>
              <Select value={formData.serviceType} onValueChange={(value) => setFormData({ ...formData, serviceType: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select service type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto-repair">Auto Repair</SelectItem>
                  <SelectItem value="auto-oil-change">Auto Oil Change</SelectItem>
                  <SelectItem value="boat-maintenance">Boat Maintenance</SelectItem>
                  <SelectItem value="boat-oil-change">Boat Oil Change</SelectItem>
                  <SelectItem value="boiler-repair">Boiler Repair</SelectItem>
                  <SelectItem value="small-engine">Small Engine Repair</SelectItem>
                  <SelectItem value="diagnostics">Diagnostics</SelectItem>
                  <SelectItem value="preventive-maintenance">Preventive Maintenance</SelectItem>
                  <SelectItem value="emergency-service">Emergency Service</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="vehicleType">Vehicle Type</Label>
                <Select onValueChange={(value) => setFormData({ ...formData, vehicleType: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select vehicle type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="car">Car</SelectItem>
                    <SelectItem value="truck">Truck</SelectItem>
                    <SelectItem value="suv">SUV</SelectItem>
                    <SelectItem value="boat">Boat</SelectItem>
                    <SelectItem value="motorcycle">Motorcycle</SelectItem>
                    <SelectItem value="lawn-mower">Lawn Mower</SelectItem>
                    <SelectItem value="generator">Generator</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="year">Year</Label>
                <Input
                  id="year"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  placeholder="e.g., 2020"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="make">Make</Label>
                <Input
                  id="make"
                  value={formData.make}
                  onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                  placeholder="e.g., Honda, Ford"
                />
              </div>
              <div>
                <Label htmlFor="model">Model</Label>
                <Input
                  id="model"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  placeholder="e.g., Civic, F-150"
                />
              </div>
            </div>
          </div>

          {/* Appointment Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Appointment Details</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="preferredDate">Preferred Date *</Label>
                <Input
                  id="preferredDate"
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="preferredTime">Preferred Time *</Label>
                <Select onValueChange={(value) => setFormData({ ...formData, preferredTime: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">Morning (8:30 AM - 12:00 PM)</SelectItem>
                    <SelectItem value="afternoon">Afternoon (12:00 PM - 3:00 PM)</SelectItem>
                    <SelectItem value="late-afternoon">Late Afternoon (3:00 PM - 6:00 PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="serviceLocation">Service Location *</Label>
              <Select onValueChange={(value) => setFormData({ ...formData, serviceLocation: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select service location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mobile">Mobile Service (We come to you) - $50 travel charge</SelectItem>
                  <SelectItem value="shop">Bring to our shop</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-gray-500 mt-1">* $50 travel charge applies for mobile service (non-refundable, paid upfront)</p>
              {formData.serviceLocation === "mobile" && (
                <p className="text-sm text-blue-600 mt-2 font-medium">
                  ⚠️ Mobile service requires payment of $50 travel charge before booking
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description">Service Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              placeholder="Describe the issue or service needed..."
            />
          </div>

          <div className="flex gap-2">
            <Button 
              type="submit" 
              className="flex-1 bg-blue-600 hover:bg-blue-700"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : (formData.serviceLocation === "mobile" ? "Continue to Payment" : "Book Appointment")}
            </Button>
            {!getCurrentUser() && (
              <Button 
                type="button" 
                variant="outline"
                onClick={() => window.location.href = "/login"}
                className="px-4"
              >
                Login
              </Button>
            )}
          </div>
          
          {submitMessage && (
            <div className={`mt-4 p-3 rounded-lg text-sm ${
              submitMessage.includes("successfully") 
                ? "bg-green-100 text-green-800 border border-green-200" 
                : "bg-red-100 text-red-800 border border-red-200"
            }`}>
              {submitMessage}
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  )
} 