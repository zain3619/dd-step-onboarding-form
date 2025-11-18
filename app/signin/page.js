"use client";
import { useState } from "react";
import { signIn, getSession } from "next-auth/react";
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
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { t } from "@/lib/translations";
import { Eye, EyeOff, Mail, Phone, Lock, Loader2 } from "lucide-react";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginType, setLoginType] = useState("email");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleCredentialsSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid credentials. Please try again.");
      } else {
        const session = await getSession();
        if (session?.user?.hasProfile === false) {
          router.push("/create-profile");
        } else {
          router.push("/dashboard");
        }
      }
    } catch (error) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await signIn("google", {
        redirect: false,
      });

      if (result?.error) {
        setError("Google sign-in failed. Please try again.");
      } else {
        try {
          const cookieResponse = await fetch("/api/setup-frappe-cookies", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              setCookieHeader: result.setCookieHeader,
              userData: result.user,
            }),
          });

          if (cookieResponse.ok) {
            console.log("🍪 Frappe cookies set successfully");
          }
        } catch (cookieError) {
          console.error("Failed to set Frappe cookies:", cookieError);
        }

        const session = await getSession();
        if (session?.user?.hasProfile === false) {
          router.push("/create-profile");
        } else {
          router.push("/dashboard");
        }
      }
    } catch (error) {
      setError("An error occurred with Google sign-in.");
    } finally {
      setLoading(false);
    }
  };

  const handleFacebookSignIn = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await signIn("facebook", {
        redirect: false,
      });

      if (result?.error) {
        setError("Facebook sign-in failed. Please try again.");
      } else {
        try {
          const cookieResponse = await fetch("/api/setup-frappe-cookies", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
          });

          if (cookieResponse.ok) {
            console.log("🍪 Frappe cookies set successfully");
          }
        } catch (cookieError) {
          console.error("Failed to set Frappe cookies:", cookieError);
        }

        const session = await getSession();
        if (session?.user?.hasProfile === false) {
          router.push("/create-profile");
        } else {
          router.push("/dashboard");
        }
      }
    } catch (error) {
      setError("An error occurred with Facebook sign-in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-6 px-4 sm:py-8 sm:px-6 lg:py-12 lg:px-8">
      <div className="w-full max-w-md">
        <Card className="shadow-xl border-0 sm:border sm:shadow-2xl">
          <CardHeader className="space-y-2 pb-2 sm:pb-3 pt-6 sm:pt-8 px-6 sm:px-8">
            <CardTitle className="text-xl sm:text-3xl font-bold text-center text-gray-900">
              Sign in
            </CardTitle>
            <CardDescription className="text-center text-sm sm:text-base text-gray-600">
              Choose your preferred sign-in method
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-4 px-4 sm:px-4 pb-4 sm:pb-4">
            {error && (
              <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
                <AlertDescription className="text-sm">{error}</AlertDescription>
              </Alert>
            )}
            
            {/* Credentials Sign In */}
            <form onSubmit={handleCredentialsSignIn} className="space-y-2 sm:space-y-3">
              {/* Login Type Selection */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">{t("loginWith") || "Login with"}</Label>
                <div className="flex gap-4 sm:gap-6">
                  <label 
                    htmlFor="email-login" 
                    className={`flex items-center gap-2 cursor-pointer p-3 rounded-lg border-2 transition-all flex-1 ${
                      loginType === "email" 
                        ? "border-primary bg-primary/5" 
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Input
                      type="radio"
                      id="email-login"
                      name="loginType"
                      value="email"
                      checked={loginType === "email"}
                      onChange={(e) => {
                        setLoginType(e.target.value);
                        setEmail("");
                      }}
                      className="w-4 h-4"
                      disabled={loading}
                    />
                    <Mail className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">
                      {t("email") || "Email"}
                    </span>
                  </label>
                  <label 
                    htmlFor="phone-login" 
                    className={`flex items-center gap-2 cursor-pointer p-3 rounded-lg border-2 transition-all flex-1 ${
                      loginType === "phone" 
                        ? "border-primary bg-primary/5" 
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Input
                      type="radio"
                      id="phone-login"
                      name="loginType"
                      value="phone"
                      checked={loginType === "phone"}
                      onChange={(e) => {
                        setLoginType(e.target.value);
                        setEmail("");
                      }}
                      className="w-4 h-4"
                      disabled={loading}
                    />
                    <Phone className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">
                      {t("phoneNumber") || "Phone"}
                    </span>
                  </label>
                </div>
              </div>

              {/* Email/Phone Input */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  {loginType === "email" ? t("email") || "Email" : t("phoneNumber") || "Phone Number"}
                </Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    {loginType === "email" ? (
                      <Mail className="h-5 w-5 text-gray-400" />
                    ) : (
                      <Phone className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                  <Input
                    id="email"
                    type={loginType === "email" ? "email" : "tel"}
                    placeholder={loginType === 'email' ? (t('enterEmail') || 'Enter your email') : (t('enterPhoneNumber') || 'Enter your phone number')}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-11 text-base"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                  {t('password') || 'Password'}
                </Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder={t('enterPassword') || 'Enter your password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-11 text-base"
                    required
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center hover:opacity-70 transition-opacity"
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

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full h-11 text-base font-medium mt-6 sm:mt-8" 
                disabled={loading}
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign in"
                )}
              </Button>
            </form>

            {/* Sign Up Link */}
            <div className="text-center text-sm sm:text-base ">
              <span className="text-gray-600">
                Don't have an account?{" "}
              </span>
              <Link href="/signup" className="text-primary font-medium hover:underline">
                Sign up
              </Link>

              <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-3 sm:px-4 text-gray-500 text-xs sm:text-sm">
                  {t('orContinueWith') || 'Or continue with'}
                </span>
              </div>
            </div>
            </div>

            {/* Divider */}
            

            {/* Social Login Buttons */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Button
                type="button"
                className="w-full h-11 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                onClick={handleFacebookSignIn}
                disabled={loading}
                variant="outline"
                size="lg"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span className="hidden sm:inline">Facebook</span>
              </Button>
              <Button
                type="button"
                className="w-full h-11 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all"
                onClick={handleGoogleSignIn}
                disabled={loading}
                variant="outline"
                size="lg"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                </svg>
                <span className="hidden sm:inline">Google</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}