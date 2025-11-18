"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Mail, Phone, CheckCircle, Loader2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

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
   
      
      const response = await fetch("/api/otp-generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
           method: selectedMethod,
          email: selectedMethod === 'email' ? registrationData.email : null,
          phone: selectedMethod === 'phone' ? registrationData.phone : null,
          
        }),
        credentials: "include"
      })

      const data = await response.json()

      if (data.message?.status === 'success') {
        sessionStorage.setItem("otpMethod", selectedMethod)
        router.push("/signup/verify-otp")
      } else {
        setError(data.message?.message || data.message || "Failed to send OTP. Please try again.")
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="flex items-center justify-center py-6 px-4 sm:py-8 sm:px-6 lg:py-12 lg:px-8">
        <div className="w-full max-w-md">
          <Card className="shadow-xl border-0 sm:border sm:shadow-2xl">
            <CardHeader className="space-y-1 pb-2 sm:pb-3 pt-6 sm:pt-8 px-6 sm:px-8">
              <div className="flex items-center gap-3">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleBack} 
                  className="h-8 w-8 p-0 hover:bg-gray-100 cursor-pointer hover:text-gray-600"
                  disabled={isLoading}
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <CardTitle className="text-xl sm:text-2xl font-bold text-gray-900 flex-1">
                  Verify Your Account
                </CardTitle>
              </div>
              <CardDescription className="text-sm sm:text-base text-gray-600 ">
                Choose how you&apos;d like to receive your verification code
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4 sm:space-y-5 px-4 sm:px-6 pb-6 sm:pb-8">
              {error && (
                <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
                  <AlertDescription className="text-sm">{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2 sm:space-y-3">
                {availableMethods.map((method) => {
                  const IconComponent = method.icon
                  const isSelected = selectedMethod === method.id

                  return (
                    <button
                      key={method.id}
                      type="button"
                      className={`w-full relative border-2 rounded-lg p-4 sm:p-5 cursor-pointer transition-all text-left ${
                        isSelected 
                          ? "border-primary bg-primary/5 shadow-md" 
                          : "border-gray-200 hover:border-gray-300 hover:shadow-sm bg-white"
                      }`}
                      onClick={() => handleMethodSelect(method.id)}
                      disabled={isLoading}
                    >
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className={`p-3 rounded-full transition-colors ${
                          isSelected ? "bg-primary/10" : "bg-gray-100"
                        }`}>
                          <IconComponent className={`h-5 w-5 sm:h-6 sm:w-6 ${
                            isSelected ? "text-primary" : "text-gray-600"
                          }`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className={`font-semibold text-sm sm:text-base mb-1 ${
                            isSelected ? "text-primary" : "text-gray-900"
                          }`}>
                            {method.title}
                          </h3>
                          <p className={`text-xs sm:text-sm truncate ${
                            isSelected ? "text-primary/80" : "text-gray-600"
                          }`}>
                            {method.description}
                          </p>
                        </div>
                        {isSelected && (
                          <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0" />
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>

              {availableMethods.length === 0 && (
                <div className="text-center py-8 sm:py-12">
                  <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium mb-2">No verification methods available</p>
                  <p className="text-sm text-gray-500">
                    Please go back and provide an email or phone number.
                  </p>
                </div>
              )}

              <Button
                onClick={handleContinue}
                className="w-full h-11 text-base font-medium mt-2 sm:mt-4"
                disabled={isLoading || !selectedMethod || availableMethods.length === 0}
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  "Continue"
                )}
              </Button>

              <div className="text-center text-sm sm:text-base ">
                <span className="text-gray-600">Already have an account? </span>
                <Link href="/signin" className="text-primary font-medium hover:underline">
                  Sign in
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
