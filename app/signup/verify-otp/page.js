"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Mail, Phone, Clock, Loader2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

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
      const identifier = otpMethod === "email" ? registrationData.email : registrationData.phone
      const response = await fetch("/api/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          identifier,
          method: otpMethod,
          otp: otpString,
          first_name: registrationData.firstName,
          last_name: registrationData.lastName,
          password: registrationData.password,
        }),
        credentials: "include"
      })

      const data = await response.json()

      if (response.ok && data.message) {
        // Clear session storage
        sessionStorage.removeItem("registrationData")
        sessionStorage.removeItem("otpMethod")

        // Redirect to sign-in with success message
        router.push("/signin?success=Registration completed successfully! Please sign in.")
      } else {
        setError(data.message || "Invalid verification code. Please try again.")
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
      const identifier = otpMethod === "email" ? registrationData.email : registrationData.phone
      const response = await fetch("/api/otp-generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          identifier,
          type: "registration"
        }),
        credentials: "include"
      })

      const data = await response.json()

      if (response.ok && data.message) {
        setTimeLeft(300)
        setCanResend(false)
        setOtp(["", "", "", "", "", ""])
        inputRefs.current[0]?.focus()
      } else {
        setError(data.message || "Failed to resend OTP. Please try again.")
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
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  const contactInfo = otpMethod === "email" ? registrationData.email : registrationData.phone
  const methodIcon = otpMethod === "email" ? Mail : Phone
  const MethodIcon = methodIcon

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-6 px-4 sm:py-8 sm:px-6 lg:py-12 lg:px-8">
      <div className="w-full max-w-md">
        <Card className="border-0 sm:border border-gray-200 shadow-lg sm:shadow-xl bg-white">
          <CardHeader className="space-y-3 pb-4 sm:pb-5 pt-8 sm:pt-10 px-6 sm:px-8">
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleBack} 
                className="h-9 w-9 p-0 hover:bg-gray-100 transition-colors"
                disabled={isLoading || timeLeft === 0}
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <CardTitle className="text-2xl sm:text-3xl font-bold text-gray-900 flex-1 tracking-tight">
                Enter Verification Code
              </CardTitle>
            </div>
            <CardDescription className="text-sm sm:text-base text-gray-500 pt-2 flex items-center gap-2 mt-2">
              <MethodIcon className="h-5 w-5" />
              <span>We sent a 6-digit code to <span className="font-semibold text-gray-700">{contactInfo}</span></span>
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6 px-6 sm:px-8 pb-8 sm:pb-10">
              {error && (
                <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
                  <AlertDescription className="text-sm">{error}</AlertDescription>
                </Alert>
              )}

              {/* Timer */}
              <div className={`flex items-center justify-center gap-2.5 text-sm bg-gray-50 rounded-xl p-4 border-2 ${
                timeLeft <= 60 ? "border-red-200 bg-red-50" : "border-gray-100"
              }`}>
                <Clock className={`h-5 w-5 ${
                  timeLeft <= 60 ? "text-red-600" : "text-gray-500"
                }`} />
                <span className={`font-semibold ${
                  timeLeft <= 60 ? "text-red-600" : "text-gray-700"
                }`}>
                  {timeLeft > 0 ? `Code expires in ${formatTime(timeLeft)}` : "Code expired"}
                </span>
              </div>

              {/* OTP Input Fields */}
              <div className="flex justify-center gap-3">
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
                    className={`w-12 h-12 text-center text-lg sm:text-xl font-bold border-2 rounded-xl transition-all duration-200 ${
                      digit 
                        ? "border-primary bg-primary/10 shadow-sm" 
                        : "border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white hover:border-gray-400"
                    }`}
                    disabled={timeLeft === 0 || isLoading}
                  />
                ))}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {timeLeft > 0 ? (
                  <Button 
                    onClick={handleVerifyOtp} 
                    className="w-full h-12 text-base font-semibold shadow-sm hover:shadow-md transition-shadow" 
                    disabled={isLoading || otp.join("").length !== 6}
                    size="lg"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      "Verify Code"
                    )}
                  </Button>
                ) : (
                  <Button 
                    onClick={handleTimeout} 
                    variant="destructive" 
                    className="w-full h-12 text-base font-semibold"
                    size="lg"
                  >
                    Session Expired - Start Over
                  </Button>
                )}

                <div className="text-center">
                  {canResend ? (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={handleResendOtp}
                      disabled={isLoading}
                      className="text-primary hover:text-primary/90 hover:bg-primary/5 font-semibold transition-colors"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        "Resend Code"
                      )}
                    </Button>
                  ) : (
                    <span className="text-sm text-gray-500">
                      Didn&apos;t receive the code? You can resend in {formatTime(timeLeft)}
                    </span>
                  )}
                </div>
              </div>

              <div className="text-center text-sm">
                <span className="text-gray-500">Already have an account? </span>
                <Link href="/signin" className="text-primary font-semibold hover:underline hover:text-primary/90 transition-colors">
                  Sign in
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
  
  )
}
