"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Mail, Loader2, ArrowLeft, Lock, Eye, EyeOff, Clock } from "lucide-react";
import { t } from "@/lib/translations";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [step, setStep] = useState(1); // 1 = OTP verification, 2 = New password
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const inputRefs = useRef([]);
  const router = useRouter();

  useEffect(() => {
    const storedEmail = sessionStorage.getItem("resetPasswordEmail");
    if (!storedEmail) {
      router.push("/forgot-password");
      return;
    }
    setEmail(storedEmail);
  }, [router]);

  useEffect(() => {
    if (timeLeft > 0 && step === 1) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setCanResend(true);
    }
  }, [timeLeft, step]);

  useEffect(() => {
    if (step === 1 && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [step]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length && i < 6; i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);

    const focusIndex = Math.min(pastedData.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleVerifyOtp = async () => {
    const otpString = otp.join("");

    if (otpString.length !== 6) {
      setError("Please enter the complete 6-digit code");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/verify-reset-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          otp: otpString,
        }),
      });

      const data = await response.json();

      if (response.ok && data.message?.status === 'success') {
        // Store verification token in sessionStorage
        sessionStorage.setItem("resetPasswordToken", data.message?.token || otpString);
        setStep(2);
        setError("");
      } else {
        setError(data.message?.message || "Invalid verification code. Please try again.");
        setOtp(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!canResend) return;

    setLoading(true);
    setError("");
    setCanResend(false);
    setTimeLeft(300);

    try {
      const response = await fetch("/api/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok && data.message?.status === 'success') {
        setError("");
      } else {
        setError(data.message?.message || "Failed to resend OTP. Please try again.");
        setCanResend(true);
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
      setCanResend(true);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Validate passwords
    if (!newPassword || !confirmPassword) {
      setError("Please enter both password fields");
      setLoading(false);
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters long");
      setLoading(false);
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const token = sessionStorage.getItem("resetPasswordToken");
      const response = await fetch("/api/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          otp: token || otp.join(""),
          new_password: newPassword,
        }),
      });

      const data = await response.json();

      if (response.ok && data.message?.status === 'success') {
        setSuccess(true);
        // Clear session storage
        sessionStorage.removeItem("resetPasswordEmail");
        sessionStorage.removeItem("resetPasswordToken");
        // Redirect to signin after a short delay
        setTimeout(() => {
          router.push("/signin?success=Password reset successfully! Please sign in with your new password.");
        }, 2000);
      } else {
        setError(data.message?.message || "Failed to reset password. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white py-6 px-4 sm:py-8 sm:px-6 lg:py-12 lg:px-8">
        <div className="w-full max-w-md">
          <Card className="border-0 sm:border border-gray-200 shadow-lg sm:shadow-xl bg-white">
            <CardContent className="pt-8 pb-8 px-6 sm:px-8">
              <Alert className="border-green-200 bg-green-50">
                <AlertDescription className="text-sm text-green-800">
                  {t('passwordResetSuccess') || 'Password reset successfully! Redirecting to sign in...'}
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white py-6 px-4 sm:py-8 sm:px-6 lg:py-12 lg:px-8">
      <div className="w-full max-w-md">
        <Card className="border-0 sm:border border-gray-200 shadow-lg sm:shadow-xl bg-white">
          <CardHeader className="space-y-2 pb-3 sm:pb-5 pt-8 sm:pt-8 px-6 sm:px-8">
            <CardTitle className="text-2xl sm:text-3xl font-bold text-center text-gray-900 tracking-tight">
              {step === 1 ? (t('verifyOTP') || 'Verify OTP') : (t('resetPassword') || 'Reset Password')}
            </CardTitle>
            <CardDescription className="text-center text-sm sm:text-base text-gray-500 mt-2">
              {step === 1 
                ? (t('enterOTPDescription') || 'Enter the 6-digit code sent to your email')
                : (t('enterNewPasswordDescription') || 'Enter your new password')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 sm:space-y-6 px-6 sm:px-8 pb-8 sm:pb-10">
            {error && (
              <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
                <AlertDescription className="text-sm">{error}</AlertDescription>
              </Alert>
            )}

            {step === 1 ? (
              <>
                {/* Email Display */}
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Mail className="h-4 w-4" />
                    <span>{email}</span>
                  </div>
                </div>

                {/* OTP Input */}
                <div className="space-y-3">
                  {/* <Label className="text-sm font-semibold text-gray-700">
                    {t('enterOTP') || 'Enter OTP'}
                  </Label> */}
                  <div className="flex gap-2 justify-center">
                    {otp.map((digit, index) => (
                      <Input
                        key={index}
                        ref={(el) => (inputRefs.current[index] = el)}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        onPaste={index === 0 ? handlePaste : undefined}
                        className="w-12 h-14 text-center text-xl font-semibold border-gray-300 focus:border-primary"
                        disabled={loading}
                      />
                    ))}
                  </div>
                </div>

                {/* Timer */}
                {timeLeft > 0 && (
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>{t('codeExpiresIn') || 'Code expires in'} {formatTime(timeLeft)}</span>
                  </div>
                )}

                {/* Resend OTP */}
                {canResend && (
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={loading}
                      className="text-sm text-primary hover:underline font-medium"
                    >
                      {t('resendOTP') || 'Resend OTP'}
                    </button>
                  </div>
                )}

                <Button
                  onClick={handleVerifyOtp}
                  className="w-full h-12 text-base font-semibold shadow-sm hover:shadow-md transition-shadow"
                  disabled={loading || otp.join("").length !== 6}
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      {t('verifying') || 'Verifying...'}
                    </>
                  ) : (
                    t('verify') || 'Verify'
                  )}
                </Button>
              </>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-4">
                {/* New Password */}
                <div className="space-y-2">
                  <Label htmlFor="newPassword" className="text-sm font-semibold text-gray-700">
                    {t('newPassword') || 'New Password'}
                  </Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <Input
                      id="newPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder={t('enterNewPassword') || 'Enter new password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="pl-12 pr-12 h-12 text-base border-gray-300 focus:border-primary focus:ring-primary transition-colors"
                      required
                      disabled={loading}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-4 flex items-center hover:opacity-70 transition-opacity focus:outline-none"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={loading}
                      tabIndex={-1}
                    >
                      {showPassword ? (
                        <Eye className="h-5 w-5 text-gray-400" />
                      ) : (
                        <EyeOff className="h-5 w-5 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-700">
                    {t('confirmPassword') || 'Confirm Password'}
                  </Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder={t('confirmNewPassword') || 'Confirm new password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-12 pr-12 h-12 text-base border-gray-300 focus:border-primary focus:ring-primary transition-colors"
                      required
                      disabled={loading}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-4 flex items-center hover:opacity-70 transition-opacity focus:outline-none"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      disabled={loading}
                      tabIndex={-1}
                    >
                      {showConfirmPassword ? (
                        <Eye className="h-5 w-5 text-gray-400" />
                      ) : (
                        <EyeOff className="h-5 w-5 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base font-semibold mt-6 shadow-sm hover:shadow-md transition-shadow"
                  disabled={loading}
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      {t('resetting') || 'Resetting...'}
                    </>
                  ) : (
                    t('resetPassword') || 'Reset Password'
                  )}
                </Button>
              </form>
            )}

            <div className="text-center">
              <Link
                href="/signin"
                className="inline-flex items-center text-sm text-primary hover:underline font-medium"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t('backToSignIn') || 'Back to Sign In'}
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

