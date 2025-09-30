"use client";

import { useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Loader2, User, Calendar, Briefcase } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "sonner";
import {
  GetAllMunicipalities,
  BarangayMunicipalityofBanaybanay,
  BarangayMunicipalityofLupon,
  BarangayMunicipalityofSanIsidro,
  BarangayMunicipalityofGovernorGeneroso,
  BarangayCityofMati,
} from "@/lib/constants/municipalities";
import { SearchableSelect } from "@/components/ui/searchable-select";

const STEPS = [
  { id: 1, title: "Personal Details", icon: User },
  { id: 2, title: "Personal Information", icon: Calendar },
  { id: 3, title: "Address & Contact", icon: Briefcase },
];

export default function CreateProfilePage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const [fieldErrors, setFieldErrors] = useState({});
  const [availableBarangays, setAvailableBarangays] = useState([]);
  const [formData, setFormData] = useState({
    first_name: "",
    middle_name: "",
    last_name: "",
    suffix: "",
    date_of_birth: "",
    age: "",
    gender: "",
    marital_status: "",
    religion: "",
    occupation: "",
    phone_number: "",
    municipality: "",
    barangay: "",
    precinct_number: "",
    address: "",
    designation: "",
  });

  const getBarangaysByMunicipality = (municipalityName) => {
    switch (municipalityName) {
      case "Municipality of Banaybanay":
        return BarangayMunicipalityofBanaybanay;
      case "Municipality of Lupon":
        return BarangayMunicipalityofLupon;
      case "Municipality of San Isidro":
        return BarangayMunicipalityofSanIsidro;
      case "Municipality of Governor Generoso":
        return BarangayMunicipalityofGovernorGeneroso;
      case "City of Mati":
        return BarangayCityofMati;
      default:
        return [];
    }
  };

  const calculateAge = (date_of_birth) => {
    if (!date_of_birth) return "";
    const today = new Date();
    const birthDate = new Date(date_of_birth);

    if (isNaN(birthDate.getTime())) return "";

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age >= 0 ? age.toString() : "";
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => {
      const newData = { ...prev, [field]: value };

      if (field === "date_of_birth") {
        newData.age = calculateAge(value);
      }

      if (field === "municipality") {
        const barangays = getBarangaysByMunicipality(value);
        setAvailableBarangays(barangays);
        newData.barangay = "";
      }

      if (field === "phone_number") {
        // Allow "N/A" or format Philippine phone numbers
        if (value.toUpperCase() === "N/A" || value.toUpperCase() === "N/" || value.toUpperCase() === "N") {
          newData.phone_number = value.toUpperCase();
        } else {
          // Remove all non-digits
          const digitsOnly = value.replace(/\D/g, "");

          // Limit to 11 digits for Philippine numbers
          if (digitsOnly.length <= 11) {
            // Format as 09XX XXX XXXX only when we have enough digits
            let formatted = digitsOnly;
            if (digitsOnly.length >= 8) {
              // Full formatting: 09XX XXX XXXX
              formatted = digitsOnly.slice(0, 4) + " " + digitsOnly.slice(4, 7) + " " + digitsOnly.slice(7);
            } else if (digitsOnly.length >= 5) {
              // Partial formatting: 09XX XXX
              formatted = digitsOnly.slice(0, 4) + " " + digitsOnly.slice(4);
            } else {
              // No formatting for less than 5 digits
              formatted = digitsOnly;
            }
            newData.phone_number = formatted.trim(); // Remove any trailing spaces
          } else {
            // Don't update if more than 11 digits
            return prev;
          }
        }
      }

      return newData;
    });

    // Clear field error when user starts typing
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: "" }));
    }
    if (error) setError("");
  };

  const validateStep = (step) => {
    const errors = {};

    if (step === 1) {
      if (!formData.first_name.trim()) errors.first_name = "First name is required";
      if (!formData.last_name.trim()) errors.last_name = "Last name is required";
      if (!formData.date_of_birth) errors.date_of_birth = "Date of birth is required";
      if (!formData.gender) errors.gender = "Gender is required";
      if (!formData.marital_status) errors.marital_status = "Marital status is required";
    }

    if (step === 2) {
      if (!formData.religion.trim()) errors.religion = "Religion is required";
      if (!formData.occupation.trim()) errors.occupation = "Occupation is required";
      if (!formData.phone_number.trim()) {
        errors.phone_number = "Phone number is required";
      } else if (formData.phone_number !== "N/A") {
        const digitsOnly = formData.phone_number.replace(/\D/g, "");
        if (!digitsOnly.startsWith("09") || digitsOnly.length !== 11) {
          errors.phone_number = "Phone number must be 11 digits starting with 09 or 'N/A'";
        }
      }
    }

    if (step === 3) {
      if (!formData.municipality) errors.municipality = "Municipality is required";
      if (!formData.barangay) errors.barangay = "Barangay is required";
      if (!formData.address.trim()) errors.address = "Address is required";
    }

    return errors;
  };
  const [SubmitData, setSubmitData] = useState(false)
  const handleNext = () => {
    const errors = validateStep(currentStep);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      toast.error("Please fill all required fields correctly");
      return;
    }

    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {

      setCurrentStep(currentStep - 1);
      setFieldErrors({});
      setSubmitData(false)
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateStep(currentStep);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      toast.error("Please fill all required fields correctly");
      return;
    }


    setError("");
    if (SubmitData) {
      setLoading(true);
      try {
        const response = await fetch("/api/create-profile", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            user_email: session.user.email,
          }),
        });

        const result = await response.json();
        if (!result.success) {
          throw new Error(result.message || "Failed to create profile");
        }

        // Update user store with new profile data
        const updatedUser = {
          ...session.user,
          hasProfile: true,
          profile: result.profile
        };

        // First update the profile separately to ensure it's properly updated
        useUserStore.getState().setProfile(result.profile);

        // Then update the user store with the complete user data
        useUserStore.getState().setUser(updatedUser);

        // Also update NextAuth session token to reflect the new profile
        await update({ user: updatedUser })

        // Force localStorage update by accessing the store state
        const currentState = useUserStore.getState();
        console.log('Updated store state after profile creation:', {
          hasProfile: currentState.hasProfile,
          'user.hasProfile': currentState.user?.hasProfile,
          profile: currentState.profile,
          user: currentState.user
        });

        // Set a cookie to indicate profile creation success
        document.cookie = `hasProfile=true; path=/; max-age=${60 * 60 * 24 * 30}`; // 30 days

        // Call the setup-frappe-cookies API to ensure all cookies are properly set
        await fetch("/api/setup-frappe-cookies", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            sid: session.user.sid,
            hasProfile: true,
            profileData: result.profile
          }),
        });

        toast.success("Profile created successfully!");

        toast.success("Profile created successfully! Redirecting to dashboard...");

        // Add a small delay to ensure cookies are set before redirecting
        setTimeout(() => {

          window.location.href = "/dashboard";
        }, 300);
      } catch (error) {
        console.error("Profile creation error:", error);
        setError(error.message || "Failed to create profile. Please try again.");
        toast.error(error.message || "Failed to create profile");
      } finally {
        setSubmitData(false);
        setLoading(false);
      }
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    router.push("/signin");
    return null;
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="first_name" className="text-sm font-medium text-gray-700">First Name *</Label>
                <Input
                  id="first_name"
                  value={formData.first_name}
                  onChange={(e) => handleInputChange("first_name", e.target.value)}
                  className={`h-10 ${fieldErrors.first_name ? "border-red-500" : ""}`}
                  placeholder="Enter your first name"
                />
                {fieldErrors.first_name && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.first_name}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="middle_name" className="text-sm font-medium text-gray-700">Middle Name</Label>
                <Input
                  id="middle_name"
                  value={formData.middle_name}
                  onChange={(e) => handleInputChange("middle_name", e.target.value)}
                  className="h-10"
                  placeholder="Enter your middle name"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="last_name" className="text-sm font-medium text-gray-700">Last Name *</Label>
                <Input
                  id="last_name"
                  value={formData.last_name}
                  onChange={(e) => handleInputChange("last_name", e.target.value)}
                  className={`h-10 ${fieldErrors.last_name ? "border-red-500" : ""}`}
                  placeholder="Enter your last name"
                />
                {fieldErrors.last_name && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.last_name}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="suffix" className="text-sm font-medium text-gray-700">Suffix</Label>
                <Input
                  id="suffix"
                  value={formData.suffix}
                  onChange={(e) => handleInputChange("suffix", e.target.value)}
                  placeholder="Jr., Sr., III, etc."
                  className="h-10"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date_of_birth" className="text-sm font-medium text-gray-700">Date of Birth *</Label>
                <Input
                  id="date_of_birth"
                  type="date"
                  value={formData.date_of_birth}
                  onChange={(e) => handleInputChange("date_of_birth", e.target.value)}
                  className={`h-10 ${fieldErrors.date_of_birth ? "border-red-500" : ""}`}
                />
                {fieldErrors.date_of_birth && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.date_of_birth}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="age" className="text-sm font-medium text-gray-700">Age</Label>
                <Input
                  id="age"
                  value={formData.age}
                  readOnly
                  className="bg-gray-50 h-10"
                  placeholder="Auto-calculated"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="gender" className="text-sm font-medium text-gray-700">Gender *</Label>
                <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                  <SelectTrigger className={`h-10 ${fieldErrors.gender ? "border-red-500" : ""}`}>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {fieldErrors.gender && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.gender}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="marital_status" className="text-sm font-medium text-gray-700">Marital Status *</Label>
                <Select value={formData.marital_status} onValueChange={(value) => handleInputChange("marital_status", value)}>
                  <SelectTrigger className={`h-10 ${fieldErrors.marital_status ? "border-red-500" : ""}`}>
                    <SelectValue placeholder="Select marital status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Single">Single</SelectItem>
                    <SelectItem value="Married">Married</SelectItem>
                    <SelectItem value="Divorced">Divorced</SelectItem>
                    <SelectItem value="Widowed">Widowed</SelectItem>
                  </SelectContent>
                </Select>
                {fieldErrors.marital_status && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.marital_status}</p>
                )}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="religion" className="text-sm font-medium text-gray-700">Religion *</Label>
                <Input
                  id="religion"
                  value={formData.religion}
                  onChange={(e) => handleInputChange("religion", e.target.value)}
                  placeholder="Enter your religion"
                  className={`h-10 ${fieldErrors.religion ? "border-red-500" : ""}`}
                />
                {fieldErrors.religion && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.religion}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="occupation" className="text-sm font-medium text-gray-700">Occupation *</Label>
                <Input
                  id="occupation"
                  value={formData.occupation}
                  onChange={(e) => handleInputChange("occupation", e.target.value)}
                  placeholder="Enter your occupation"
                  className={`h-10 ${fieldErrors.occupation ? "border-red-500" : ""}`}
                />
                {fieldErrors.occupation && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.occupation}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone_number" className="text-sm font-medium text-gray-700">Phone Number *</Label>
              <Input
                id="phone_number"
                value={formData.phone_number}
                onChange={(e) => handleInputChange("phone_number", e.target.value)}
                placeholder="09XX XXX XXXX or N/A"
                className={`h-10 ${fieldErrors.phone_number ? "border-red-500" : ""}`}
              />
              {fieldErrors.phone_number && (
                <p className="text-red-500 text-xs mt-1">{fieldErrors.phone_number}</p>
              )}
              <p className="text-sm text-gray-500 mt-1">
                Enter a valid 11-digit Philippine mobile number starting with 09 or type "N/A"
              </p>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="municipality" className="text-sm font-medium text-gray-700">Municipality *</Label>
                <SearchableSelect
                  options={GetAllMunicipalities.map((municipality) => ({
                    value: municipality.name,
                    label: municipality.name,
                  }))}
                  value={formData.municipality}
                  onValueChange={(value) => handleInputChange("municipality", value)}
                  placeholder="Select municipality"
                  searchPlaceholder="Search municipalities..."
                  className={fieldErrors.municipality ? "border-red-500" : ""}
                />
                {fieldErrors.municipality && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.municipality}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="barangay" className="text-sm font-medium text-gray-700">Barangay *</Label>
                <SearchableSelect
                  options={availableBarangays.map((barangay) => ({
                    value: barangay.name,
                    label: barangay.name,
                  }))}
                  value={formData.barangay}
                  onValueChange={(value) => handleInputChange("barangay", value)}
                  placeholder={formData.municipality ? "Select barangay" : "Select municipality first"}
                  searchPlaceholder="Search barangays..."
                  className={fieldErrors.barangay ? "border-red-500" : ""}
                />
                {fieldErrors.barangay && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.barangay}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="precinct_number" className="text-sm font-medium text-gray-700">Precinct Number</Label>
                <Input
                  id="precinct_number"
                  value={formData.precinct_number}
                  onChange={(e) => handleInputChange("precinct_number", e.target.value)}
                  placeholder="Enter precinct number"
                  className="h-10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="designation" className="text-sm font-medium text-gray-700">Designation</Label>
                <Input
                  id="designation"
                  value={formData.designation}
                  onChange={(e) => handleInputChange("designation", e.target.value)}
                  placeholder="Enter designation"
                  className="h-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address" className="text-sm font-medium text-gray-700">Complete Address *</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                placeholder="Enter your complete address"
                className={`h-10 ${fieldErrors.address ? "border-red-500" : ""}`}
              />
              {fieldErrors.address && (
                <p className="text-red-500 text-xs mt-1">{fieldErrors.address}</p>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-semibold text-gray-900">
            Complete Your Profile
          </CardTitle>
          <CardDescription className="text-base text-gray-600">
            Please provide your information to complete your registration
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {STEPS.map((step, index) => {
                const StepIcon = step.icon;
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;

                return (
                  <div key={step.id} className="flex items-center">
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${isCompleted
                        ? "bg-green-500 border-green-500 text-white"
                        : isActive
                          ? "bg-blue-500 border-blue-500 text-white"
                          : "bg-gray-200 border-gray-300 text-gray-500"
                        }`}
                    >
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <div className="ml-3 hidden sm:block">
                      <p
                        className={`text-sm font-medium ${isActive ? "text-blue-600" : "text-gray-500"
                          }`}
                      >
                        {step.title}
                      </p>
                    </div>
                    {index < STEPS.length - 1 && (
                      <div className="flex-1 mx-4 h-0.5 bg-gray-300 hidden sm:block" />
                    )}
                  </div>
                );
              })}
            </div>
            <Progress value={(currentStep / STEPS.length) * 100} className="w-full" />
          </div>

          {error && (
            <Alert className="mb-6 border-red-200 bg-red-50">
              <AlertDescription className="text-red-700">{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-8">
              <h2 className="text-xl font-medium text-gray-800 mb-4">
                {STEPS[currentStep - 1]?.title}
              </h2>
              {renderStepContent()}
            </div>

            <div className="flex justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="flex items-center"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {currentStep < STEPS.length ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={loading}
                  onClick={() => setSubmitData(true)}
                  className="flex items-center"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating Profile...
                    </>
                  ) : (
                    "Create Profile"
                  )}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}