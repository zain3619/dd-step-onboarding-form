"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Mail, Phone, CheckCircle } from "lucide-react"
// import Navbar from "@/components/Navbar"

export default function OTPMethodSelection() {
  const [registrationData, setRegistrationData] = useState(null)
  const [selectedMethod, setSelectedMethod] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    // Get registration data from sessionStorage
    const storedData = sessionStorage.getItem("registrationData")
    if (!storedData) {
      // If no registration data, redirect back to sign-up
      router.push("/signup")
      return
    }

    try {
      const data = JSON.parse(storedData)
      // Check if data is not too old (30 minutes)
      const thirtyMinutes = 30 * 60 * 1000
      if (Date.now() - data.timestamp > thirtyMinutes) {
        sessionStorage.removeItem("registrationData")
        router.push("/signup?error=Session expired. Please try again.")
        return
      }
      setRegistrationData(data)
    } catch (err) {
      router.push("/signup?error=Invalid session data. Please try again.")
    }
  }, [router])

  const handleMethodSelect = (method) => {
    setSelectedMethod(method)
    setError("")
  }

  const handleContinue = async () => {
    if (!selectedMethod) {
      setError("Please select a verification method")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      // Call API to generate OTP
      const response = await fetch("/api/generate-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          method: selectedMethod,
          email: selectedMethod === "email" ? registrationData.email : null,
          phone: selectedMethod === "phone" ? registrationData.phone : null,
        }),
      })

      const result = await response.json()

      if (response.ok) {
        // Store selected method and proceed to OTP verification
        sessionStorage.setItem("otpMethod", selectedMethod)
        router.push("/signup/verify-otp")
      } else {
        setError(result.message || "Failed to send OTP. Please try again.")
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleBack = () => {
    router.push("/signup")
  }

  if (!registrationData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  const availableMethods = []
  if (registrationData.email) {
    availableMethods.push({
      id: "email",
      title: "Email Verification",
      description: `Send OTP to ${registrationData.email}`,
      icon: Mail,
      contact: registrationData.email,
    })
  }
  if (registrationData.phone) {
    availableMethods.push({
      id: "phone",
      title: "SMS Verification",
      description: `Send OTP to ${registrationData.phone}`,
      icon: Phone,
      contact: registrationData.phone,
    })
  }

  return (
    <div className=" bg-gray-50">
 

      <div className="flex items-center justify-center py-12 mt-10 px-4 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" onClick={handleBack} className="p-1 h-8 w-8">
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <CardTitle className="text-2xl font-bold">Verify Your Account</CardTitle>
            </div>
            <CardDescription>Choose how you&apos;d like to receive your verification code</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">{error}</div>
            )}

            <div className="space-y-3">
              {availableMethods.map((method) => {
                const IconComponent = method.icon
                const isSelected = selectedMethod === method.id

                return (
                  <div
                    key={method.id}
                    className={`relative border rounded-lg p-4 cursor-pointer transition-all ${
                      isSelected ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => handleMethodSelect(method.id)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-full ${isSelected ? "bg-blue-100" : "bg-gray-100"}`}>
                        <IconComponent className={`h-5 w-5 ${isSelected ? "text-blue-600" : "text-gray-600"}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-medium ${isSelected ? "text-blue-900" : "text-gray-900"}`}>
                          {method.title}
                        </h3>
                        <p className={`text-sm ${isSelected ? "text-blue-700" : "text-gray-600"}`}>
                          {method.description}
                        </p>
                      </div>
                      {isSelected && <CheckCircle className="h-5 w-5 text-blue-600" />}
                    </div>
                  </div>
                )
              })}
            </div>

            {availableMethods.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-600">No verification methods available.</p>
                <p className="text-sm text-gray-500 mt-1">Please go back and provide an email or phone number.</p>
              </div>
            )}

            <Button
              onClick={handleContinue}
              className="w-full"
              disabled={isLoading || !selectedMethod || availableMethods.length === 0}
            >
              {isLoading ? "Sending OTP..." : "Continue"}
            </Button>

            <div className="text-center text-sm">
              <span className="text-gray-600">Already have an account? </span>
              <Link href="/sign-in" className="text-blue-600 hover:underline font-medium">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
