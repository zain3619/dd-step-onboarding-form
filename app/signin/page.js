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
import { Eye, EyeOff } from "lucide-react";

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
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">
            Sign in
          </CardTitle>
          <CardDescription className="text-center">
            Choose your preferred sign-in method
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {/* Credentials Sign In */}
          <form onSubmit={handleCredentialsSignIn} className="space-y-3">
            <div className="space-y-3">
              <Label className="text-sm font-medium">{t("loginWith") || "Login with"}</Label>
              <div className="flex space-x-6 mt-1">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="email-login"
                    name="loginType"
                    value="email"
                    checked={loginType === "email"}
                    onChange={(e) => {
                      setLoginType(e.target.value);
                      setEmail("");
                    }}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                    disabled={loading}
                  />
                  <Label htmlFor="email-login" className="text-sm font-normal cursor-pointer">
                    {t("email") || "Email"}
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="phone-login"
                    name="loginType"
                    value="phone"
                    checked={loginType === "phone"}
                    onChange={(e) => {
                      setLoginType(e.target.value);
                      setEmail("");
                    }}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                    disabled={loading}
                  />
                  <Label htmlFor="phone-login" className="text-sm font-normal cursor-pointer">
                    {t("phoneNumber") || "Phone"}
                  </Label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                {loginType === "email" ? t("email") || "Email" : t("phoneNumber") || "Phone Number"}
              </Label>
              <Input
                id="email"
                type={loginType === "email" ? "email" : "tel"}
                 placeholder={loginType === 'email' ? (t('enterEmail') || 'Enter your email') : (t('enterPhoneNumber') || 'Enter your phone number')}
                 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
             <Label htmlFor="password">{t('password')}</Label>
                 <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder={t('enterPassword')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
               <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                  >
                    {showPassword ? (
                     <Eye className="h-4 w-4 text-gray-400" />
                    ) : (
                     <EyeOff className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                  </div>
            </div>
            <Button type="submit" className="w-full my-4" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <div className="text-center text-sm">
            <span className="text-muted-foreground">
              Don't have an account?{" "}
            </span>
            <Link href="/signup" className="text-primary hover:underline">
              Sign up
            </Link>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
             {t('orContinueWith')}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Button
              className="w-full hover:text-white"
              onClick={handleFacebookSignIn}
              disabled={loading}
              variant="outline"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                />
              </svg>
              <span className="sr-only">Login with Apple</span>
            </Button>
            <Button
              className="w-full hover:text-white"
              onClick={handleGoogleSignIn}
              disabled={loading}
              variant="outline"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                  fill="currentColor"
                />
              </svg>
              <span className="sr-only">Login with Google</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}