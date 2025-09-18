"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Mail, Phone, Clock } from "lucide-react"


export default function VerifyOTP() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes in seconds
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [registrationData, setRegistrationData] = useState(null)
  const [otpMethod, setOtpMethod] = useState("")
  const [canResend, setCanResend] = useState(false)
  const inputRefs = useRef([])
  const router = useRouter()

  useEffect(() => {
    // Get registration data and OTP method from sessionStorage
    const storedData = sessionStorage.getItem("registrationData")
    const storedMethod = sessionStorage.getItem("otpMethod")

    if (!storedData || !storedMethod) {
      router.push("/signup")
      return
    }

    try {
      const data = JSON.parse(storedData)
      setRegistrationData(data)
      setOtpMethod(storedMethod)
    } catch (err) {
      router.push("/signup?error=Invalid session data. Please try again.")
    }
  }, [router])

  useEffect(() => {
    // Timer countdown
    if (timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else {
      setCanResend(true)
    }
  }, [timeLeft])

  useEffect(() => {
   
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus()
    }
  }, [])
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
  }
  const handleOtpChange = (index, value) => {
    // Only allow digits
    if (!/^\d*$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    setError("")

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      // Focus previous input on backspace if current is empty
      inputRefs.current[index - 1]?.focus()
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus()
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6)
    const newOtp = [...otp]

    for (let i = 0; i < 6; i++) {
      newOtp[i] = pastedData[i] || ""
    }
    setOtp(newOtp)
    // Focus the next empty input or the last one
    const nextEmptyIndex = newOtp.findIndex((digit) => !digit)
    const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex
    inputRefs.current[focusIndex]?.focus()
  }

  const handleVerifyOtp = async () => {
    const otpString = otp.join("")

    if (otpString.length !== 6) {
      setError("Please enter the complete 6-digit code")
      return
    }
    setIsLoading(true)
    setError("")

    try {
      // Debug: Log the data being sent
      const requestData = {
        identifier: otpMethod === "email" ? registrationData.email : registrationData.phone,
        method: otpMethod,
        otp: otpString,
        first_name: registrationData.firstName,
        last_name: registrationData.lastName,
        password: registrationData.password,
      }
      console.log("Sending verify-OTP request:", requestData)
      console.log("Registration data:", registrationData)

      // Call API to verify OTP and complete registration
      const response = await fetch("/api/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      })

      const result = await response.json()

      if (response.ok) {
        // Clear session storage
        sessionStorage.removeItem("registrationData")
        sessionStorage.removeItem("otpMethod")

        // Redirect to sign-in with success message
        router.push("/signin?success=Registration completed successfully! Please sign in.")
      } else {
        setError(result.message || "Invalid verification code. Please try again.")
        // Clear OTP inputs on error
        setOtp(["", "", "", "", "", ""])
        inputRefs.current[0]?.focus()
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendOtp = async () => {
    if (!canResend) return

    setIsLoading(true)
    setError("")

    try {
      const response = await fetch("/api/generate-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          method: otpMethod,
          email: otpMethod === "email" ? registrationData.email : null,
          phone: otpMethod === "phone" ? registrationData.phone : null,
        }),
      })

      const result = await response.json()

      if (result?.result?.message.status!="error") {
        setTimeLeft(300) 
        setCanResend(false)
        setOtp(["", "", "", "", "", ""]) 
        inputRefs.current[0]?.focus()
      } else {
        setError(result.message || "Failed to resend OTP. Please try again.")
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleBack = () => {
    router.push("/signup/otp-method")
  }

  const handleTimeout = () => {
    // Clear session and redirect to sign-up
    sessionStorage.removeItem("registrationData")
    sessionStorage.removeItem("otpMethod")
    router.push("/signup?error=Verification session expired. Please try again.")
  }

  if (!registrationData || !otpMethod) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  const contactInfo = otpMethod === "email" ? registrationData.email : registrationData.phone
  const methodIcon = otpMethod === "email" ? Mail : Phone
  const MethodIcon = methodIcon

  return (
    <div className="min-h-[calc(100vh-40px)] bg-gray-50">
  

      <div className="flex items-center justify-center py-12 px-4 mt-10 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" onClick={handleBack} className="p-1 h-8 w-8">
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <CardTitle className="text-2xl font-bold">Enter Verification Code</CardTitle>
            </div>
            <CardDescription className="flex items-center space-x-2">
              <MethodIcon className="h-4 w-4" />
              <span>We sent a 6-digit code to {contactInfo}</span>
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">{error}</div>
            )}

            {/* Timer */}
            <div className="flex items-center justify-center space-x-2 text-sm">
              <Clock className="h-4 w-4 text-gray-500" />
              <span className={`font-medium ${timeLeft <= 60 ? "text-red-600" : "text-gray-600"}`}>
                {timeLeft > 0 ? `Code expires in ${formatTime(timeLeft)}` : "Code expired"}
              </span>
            </div>

            {/* OTP Input Fields */}
            <div className="flex justify-center space-x-2">
              {otp.map((digit, index) => (
                <Input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  className="w-12 h-12 text-center text-lg font-semibold border-2 focus:border-blue-500"
                  disabled={timeLeft === 0}
                />
              ))}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              {timeLeft > 0 ? (
                <Button onClick={handleVerifyOtp} className="w-full" disabled={isLoading || otp.join("").length !== 6}>
                  {isLoading ? "Verifying..." : "Verify Code"}
                </Button>
              ) : (
                <Button onClick={handleTimeout} variant="destructive" className="w-full">
                  Session Expired - Start Over
                </Button>
              )}

              <div className="text-center">
                {canResend ? (
                  <Button
                    variant="ghost"
                    onClick={handleResendOtp}
                    disabled={isLoading}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    {isLoading ? "Sending..." : "Resend Code"}
                  </Button>
                ) : (
                  <span className="text-sm text-gray-500">
                    Didn&apos;t receive the code? You can resend in {formatTime(timeLeft)}
                  </span>
                )}
              </div>
            </div>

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
