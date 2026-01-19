"use client";

import { useState } from "react";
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
import { Mail, Loader2, ArrowLeft } from "lucide-react";
import { t } from "@/lib/translations";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    // Validate email
    if (!email.trim()) {
      setError("Email is required");
      setLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }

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
        setSuccess(true);
        // Store email in sessionStorage for the reset password page
        sessionStorage.setItem("resetPasswordEmail", email);
        // Redirect to reset password page after a short delay
        setTimeout(() => {
          router.push("/reset-password");
        }, 2000);
      } else {
        setError(data.message?.message || data.message || "Failed to send OTP. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white py-6 px-4 sm:py-8 sm:px-6 lg:py-12 lg:px-8">
      <div className="w-full max-w-md">
        <Card className="border-0 sm:border border-gray-200 shadow-lg sm:shadow-xl bg-white">
          <CardHeader className="space-y-2 pb-3 sm:pb-5 pt-8 sm:pt-8 px-6 sm:px-8">
            <CardTitle className="text-xl sm:text-xl font-bold text-center text-gray-900 tracking-tight">
              {t('forgotPassword') || 'Forgot Password'}
            </CardTitle>
            <CardDescription className="text-center text-sm sm:text-base text-gray-500 mt-2">
              {t('forgotPasswordDescription') || 'Enter your email address and we\'ll send you an OTP to reset your password.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 sm:space-y-6 px-6 sm:px-8 pb-8 sm:pb-10">
            {error && (
              <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
                <AlertDescription className="text-sm">{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="animate-in fade-in slide-in-from-top-2 border-green-200 bg-green-50">
                <AlertDescription className="text-sm text-green-800">
                  {t('otpSentSuccess') || 'OTP has been sent to your email. Redirecting...'}
                </AlertDescription>
              </Alert>
            )}

            {!success && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
                    {t("email") || "Email"}
                  </Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <Input
                      id="email"
                      type="email"
                      placeholder={t('enterEmail') || 'Enter your email'}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-12 h-12 text-base border-gray-300 focus:border-primary focus:ring-primary transition-colors"
                      required
                      disabled={loading}
                    />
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
                      {t('sending') || 'Sending...'}
                    </>
                  ) : (
                    t('sendOTP') || 'Send OTP'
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

