"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  getCurrentUser, 
  getCustomerData, 
  logoutCustomer, 
  onAuthStateChange 
} from "@/lib/auth"
import { getBookingsByCustomer, getServiceHistoryByCustomer } from "@/lib/firestore"
import { Booking, ServiceHistory } from "@/lib/firestore"
import { 
  User, 
  Calendar, 
  Clock, 
  MapPin, 
  Wrench, 
  LogOut, 
  Plus,
  FileText,
  DollarSign
} from "lucide-react"

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [customerData, setCustomerData] = useState<any>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [serviceHistory, setServiceHistory] = useState<ServiceHistory[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChange(async (user) => {
      if (user) {
        setUser(user)
        try {
          const customer = await getCustomerData(user.uid)
          setCustomerData(customer)
          
          if (customer) {
            const userBookings = await getBookingsByCustomer(user.uid)
            setBookings(userBookings)
            
            const userServiceHistory = await getServiceHistoryByCustomer(user.uid)
            setServiceHistory(userServiceHistory)
          }
        } catch (error) {
          console.error("Error loading customer data:", error)
        }
      } else {
        router.push("/login")
      }
      setIsLoading(false)
    })

    return () => unsubscribe()
  }, [router])

  const handleLogout = async () => {
    try {
      await logoutCustomer()
      router.push("/")
    } catch (error) {
      console.error("Error logging out:", error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800"
      case "confirmed": return "bg-blue-100 text-blue-800"
      case "in-progress": return "bg-orange-100 text-orange-800"
      case "completed": return "bg-green-100 text-green-800"
      case "cancelled": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome back, {customerData?.name}!</h1>
            <p className="text-gray-600">Manage your bookings and view service history</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleLogout} variant="outline">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
            <Button asChild>
              <Link href="/book">
                <Plus className="mr-2 h-4 w-4" />
                New Booking
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Customer Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="mr-2 h-5 w-5" />
                  Account Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="font-medium">{customerData?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium">{customerData?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium">{customerData?.phone}</p>
                </div>
                {customerData?.address && (
                  <div>
                    <p className="text-sm text-gray-600">Address</p>
                    <p className="font-medium">{customerData.address}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Bookings */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="mr-2 h-5 w-5" />
                  Recent Bookings
                </CardTitle>
              </CardHeader>
              <CardContent>
                {bookings.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No bookings yet</h3>
                    <p className="mt-1 text-sm text-gray-500">Get started by booking your first service.</p>
                    <div className="mt-6">
                      <Button asChild>
                        <Link href="/book">Book Your First Service</Link>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-semibold">{booking.serviceType}</h4>
                            <p className="text-sm text-gray-600">{booking.description}</p>
                          </div>
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center">
                            <Clock className="mr-2 h-4 w-4 text-gray-400" />
                            <span>{booking.preferredDate} at {booking.preferredTime}</span>
                          </div>
                          <div className="flex items-center">
                            <MapPin className="mr-2 h-4 w-4 text-gray-400" />
                            <span>{booking.serviceLocation === "mobile" ? "Mobile Service" : "Shop Service"}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                    {bookings.length > 5 && (
                      <div className="text-center">
                        <Button variant="outline" asChild>
                          <Link href="/bookings">View All Bookings</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Service History */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Wrench className="mr-2 h-5 w-5" />
                  Service History
                </CardTitle>
              </CardHeader>
              <CardContent>
                {serviceHistory.length === 0 ? (
                  <div className="text-center py-8">
                    <Wrench className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No service history</h3>
                    <p className="mt-1 text-sm text-gray-500">Completed services will appear here.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {serviceHistory.slice(0, 5).map((service) => (
                      <div key={service.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-semibold">{service.serviceType}</h4>
                            <p className="text-sm text-gray-600">{service.description}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-green-600">${service.cost}</p>
                            <p className="text-xs text-gray-500">
                              {service.completedAt?.toDate?.()?.toLocaleDateString() || "Completed"}
                            </p>
                          </div>
                        </div>
                        {service.notes && (
                          <p className="text-sm text-gray-600 mt-2">{service.notes}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
} 