// "use client";

// import { useState, useEffect } from "react";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";
// import { useUserStore } from "@/lib/store";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { ChevronLeft, ChevronRight, Loader2, User, Calendar, Briefcase, CheckCircle2, AlertCircle, Info, Phone, MapPin, Home } from "lucide-react";
// import { Progress } from "@/components/ui/progress";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Label } from "@/components/ui/label";
// import { Alert, AlertDescription } from "@/components/ui/alert";
// import { toast } from "sonner";
// import {
//   GetAllMunicipalities,
//   BarangayMunicipalityofBanaybanay,
//   BarangayMunicipalityofLupon,
//   BarangayMunicipalityofSanIsidro,
//   BarangayMunicipalityofGovernorGeneroso,
//   BarangayCityofMati,
// } from "@/lib/constants/municipalities";
// import { SearchableSelect } from "@/components/ui/searchable-select";

// const STEPS = [
//   { id: 1, title: "Personal Details", icon: User },
//   { id: 2, title: "Personal Information", icon: Calendar },
//   { id: 3, title: "Address & Contact", icon: Briefcase },
// ];

// export default function CreateProfilePage() {
//   const { data: session, status, update } = useSession();
//   const router = useRouter();
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [currentStep, setCurrentStep] = useState(1);
//   const [fieldErrors, setFieldErrors] = useState({});
//   const [availableBarangays, setAvailableBarangays] = useState([]);
//   const [stepTransition, setStepTransition] = useState(false);
//   const [formData, setFormData] = useState({
//     first_name: "",
//     middle_name: "",
//     last_name: "",
//     suffix: "",
//     date_of_birth: "",
//     age: "",
//     gender: "",
//     marital_status: "",
//     religion: "",
//     occupation: "",
//     phone_number: "",
//     municipality: "",
//     barangay: "",
//     precinct_number: "",
//     address: "",
//     designation: "",
//   });

//   const getBarangaysByMunicipality = (municipalityName) => {
//     switch (municipalityName) {
//       case "Municipality of Banaybanay":
//         return BarangayMunicipalityofBanaybanay;
//       case "Municipality of Lupon":
//         return BarangayMunicipalityofLupon;
//       case "Municipality of San Isidro":
//         return BarangayMunicipalityofSanIsidro;
//       case "Municipality of Governor Generoso":
//         return BarangayMunicipalityofGovernorGeneroso;
//       case "City of Mati":
//         return BarangayCityofMati;
//       default:
//         return [];
//     }
//   };

//   const calculateAge = (date_of_birth) => {
//     if (!date_of_birth) return "";
//     const today = new Date();
//     const birthDate = new Date(date_of_birth);

//     if (isNaN(birthDate.getTime())) return "";

//     let age = today.getFullYear() - birthDate.getFullYear();
//     const monthDiff = today.getMonth() - birthDate.getMonth();

//     if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
//       age--;
//     }

//     return age >= 0 ? age.toString() : "";
//   };

//   const handleInputChange = (field, value) => {
//     setFormData((prev) => {
//       const newData = { ...prev, [field]: value };

//       if (field === "date_of_birth") {
//         newData.age = calculateAge(value);
//       }

//       if (field === "municipality") {
//         const barangays = getBarangaysByMunicipality(value);
//         setAvailableBarangays(barangays);
//         newData.barangay = "";
//       }

//       if (field === "phone_number") {
//         // Allow "N/A" or format Philippine phone numbers
//         if (value.toUpperCase() === "N/A" || value.toUpperCase() === "N/" || value.toUpperCase() === "N") {
//           newData.phone_number = value.toUpperCase();
//         } else {
//           // Remove all non-digits
//           const digitsOnly = value.replace(/\D/g, "");

//           // Limit to 11 digits for Philippine numbers
//           if (digitsOnly.length <= 11) {
//             // Format as 09XX XXX XXXX only when we have enough digits
//             let formatted = digitsOnly;
//             if (digitsOnly.length >= 8) {
//               // Full formatting: 09XX XXX XXXX
//               formatted = digitsOnly.slice(0, 4) + " " + digitsOnly.slice(4, 7) + " " + digitsOnly.slice(7);
//             } else if (digitsOnly.length >= 5) {
//               // Partial formatting: 09XX XXX
//               formatted = digitsOnly.slice(0, 4) + " " + digitsOnly.slice(4);
//             } else {
//               // No formatting for less than 5 digits
//               formatted = digitsOnly;
//             }
//             newData.phone_number = formatted.trim(); // Remove any trailing spaces
//           } else {
//             // Don't update if more than 11 digits
//             return prev;
//           }
//         }
//       }

//       return newData;
//     });

//     // Clear field error when user starts typing
//     if (fieldErrors[field]) {
//       setFieldErrors((prev) => ({ ...prev, [field]: "" }));
//     }
//     if (error) setError("");
//   };

//   const validateStep = (step) => {
//     const errors = {};

//     if (step === 1) {
//       if (!formData.first_name.trim()) errors.first_name = "First name is required";
//       if (!formData.last_name.trim()) errors.last_name = "Last name is required";
//       if (!formData.date_of_birth) errors.date_of_birth = "Date of birth is required";
//       if (!formData.gender) errors.gender = "Gender is required";
//       if (!formData.marital_status) errors.marital_status = "Marital status is required";
//     }

//     if (step === 2) {
//       if (!formData.religion.trim()) errors.religion = "Religion is required";
//       if (!formData.occupation.trim()) errors.occupation = "Occupation is required";
//       if (!formData.phone_number.trim()) {
//         errors.phone_number = "Phone number is required";
//       } else if (formData.phone_number !== "N/A") {
//         const digitsOnly = formData.phone_number.replace(/\D/g, "");
//         if (!digitsOnly.startsWith("09") || digitsOnly.length !== 11) {
//           errors.phone_number = "Phone number must be 11 digits starting with 09 or 'N/A'";
//         }
//       }
//     }

//     if (step === 3) {
//       if (!formData.municipality) errors.municipality = "Municipality is required";
//       if (!formData.barangay) errors.barangay = "Barangay is required";
//       if (!formData.address.trim()) errors.address = "Address is required";
//     }

//     return errors;
//   };
//   const [SubmitData, setSubmitData] = useState(false);

//   // Handle step transitions with animation
//   useEffect(() => {
//     setStepTransition(true);
//     const timer = setTimeout(() => setStepTransition(false), 300);
//     return () => clearTimeout(timer);
//   }, [currentStep]);

//   const handleNext = () => {
//     const errors = validateStep(currentStep);
//     if (Object.keys(errors).length > 0) {
//       setFieldErrors(errors);
//       toast.error("Please fill all required fields correctly");
//       return;
//     }

//     if (currentStep < STEPS.length) {
//       setStepTransition(true);
//       setTimeout(() => {
//       setCurrentStep(currentStep + 1);
//       }, 150);
//     }
//   };

//   const handlePrevious = () => {
//     if (currentStep > 1) {
//       setStepTransition(true);
//       setTimeout(() => {
//       setCurrentStep(currentStep - 1);
//       setFieldErrors({});
//         setSubmitData(false);
//       }, 150);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const errors = validateStep(currentStep);
//     if (Object.keys(errors).length > 0) {
//       setFieldErrors(errors);
//       toast.error("Please fill all required fields correctly");
//       return;
//     }

//     setError("");
//     if (SubmitData) {
//       setLoading(true);
//       try {
//         const response = await fetch("/api/create-profile", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             ...formData,
//             user_email: session.user.email,
//           }),
//         });

//         const result = await response.json();
//         if (!result.success) {
//           throw new Error(result.message || "Failed to create profile");
//         }

//         // Update user store with new profile data
//         const updatedUser = {
//           ...session.user,
//           hasProfile: true,
//           profile: result.profile
//         };

//         // First update the profile separately to ensure it's properly updated
//         useUserStore.getState().setProfile(result.profile);

//         // Then update the user store with the complete user data
//         useUserStore.getState().setUser(updatedUser);

//         // Also update NextAuth session token to reflect the new profile
//         await update({ user: updatedUser })

//         // Force localStorage update by accessing the store state
//         const currentState = useUserStore.getState();
//         console.log('Updated store state after profile creation:', {
//           hasProfile: currentState.hasProfile,
//           'user.hasProfile': currentState.user?.hasProfile,
//           profile: currentState.profile,
//           user: currentState.user
//         });

//         // Profile is already updated in store and session, no need for cookies

//         toast.success("Profile created successfully! Redirecting to dashboard...");

//         // Add a small delay to ensure cookies are set before redirecting
//         setTimeout(() => {

//           window.location.href = "/dashboard";
//         }, 300);
//       } catch (error) {
//         console.error("Profile creation error:", error);
//         setError(error.message || "Failed to create profile. Please try again.");
//         toast.error(error.message || "Failed to create profile");
//       } finally {
//         setSubmitData(false);
//         setLoading(false);
//       }
//     }
//   };

//   if (status === "loading") {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
//         <div className="text-center space-y-4">
//           <div className="relative">
//             <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary/20 border-t-primary mx-auto"></div>
//             <div className="absolute inset-0 animate-ping rounded-full h-12 w-12 border-2 border-primary/30"></div>
//           </div>
//           <p className="text-muted-foreground font-medium">Loading your profile...</p>
//         </div>
//       </div>
//     );
//   }

//   if (status === "unauthenticated") {
//     router.push("/signin");
//     return null;
//   }

//   const renderStepContent = () => {
//     const stepClass = stepTransition ? "opacity-0 translate-x-4 transition-all duration-300" : "opacity-100 translate-x-0 transition-all duration-300";

//     switch (currentStep) {
//       case 1:
//         return (
//           <div className={`space-y-4 sm:space-y-6 ${stepClass}`}>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//               <div className="space-y-2">
//                 <Label htmlFor="first_name" className="text-sm font-semibold text-gray-800 flex items-center gap-2">
//                   <User className="w-4 h-4 text-primary" />
//                   First Name <span className="text-red-500">*</span>
//                 </Label>
//                 <Input
//                   id="first_name"
//                   value={formData.first_name}
//                   onChange={(e) => handleInputChange("first_name", e.target.value)}
//                   className={`h-11 text-sm sm:text-base transition-all ${fieldErrors.first_name ? "border-red-500 focus-visible:ring-red-500" : "focus-visible:ring-primary"}`}
//                   placeholder="Enter your first name"
//                 />
//                 {fieldErrors.first_name && (
//                   <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
//                     <AlertCircle className="w-3 h-3" />
//                     {fieldErrors.first_name}
//                   </p>
//                 )}
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="middle_name" className="text-sm font-semibold text-gray-800 flex items-center gap-2">
//                   <User className="w-4 h-4 text-gray-400" />
//                   Middle Name
//                 </Label>
//                 <Input
//                   id="middle_name"
//                   value={formData.middle_name}
//                   onChange={(e) => handleInputChange("middle_name", e.target.value)}
//                   className="h-11 text-sm sm:text-base focus-visible:ring-primary transition-all"
//                   placeholder="Enter your middle name (optional)"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//               <div className="space-y-2">
//                 <Label htmlFor="last_name" className="text-sm font-semibold text-gray-800 flex items-center gap-2">
//                   <User className="w-4 h-4 text-primary" />
//                   Last Name <span className="text-red-500">*</span>
//                 </Label>
//                 <Input
//                   id="last_name"
//                   value={formData.last_name}
//                   onChange={(e) => handleInputChange("last_name", e.target.value)}
//                   className={`h-11 text-sm sm:text-base transition-all ${fieldErrors.last_name ? "border-red-500 focus-visible:ring-red-500" : "focus-visible:ring-primary"}`}
//                   placeholder="Enter your last name"
//                 />
//                 {fieldErrors.last_name && (
//                   <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
//                     <AlertCircle className="w-3 h-3" />
//                     {fieldErrors.last_name}
//                   </p>
//                 )}
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="suffix" className="text-sm font-semibold text-gray-800">Suffix</Label>
//                 <Input
//                   id="suffix"
//                   value={formData.suffix}
//                   onChange={(e) => handleInputChange("suffix", e.target.value)}
//                   placeholder="Jr., Sr., III, etc. (optional)"
//                   className="h-11 text-sm sm:text-base focus-visible:ring-primary transition-all"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//               <div className="space-y-2">
//                 <Label htmlFor="date_of_birth" className="text-sm font-semibold text-gray-800 flex items-center gap-2">
//                   <Calendar className="w-4 h-4 text-primary" />
//                   Date of Birth <span className="text-red-500">*</span>
//                 </Label>
//                 <Input
//                   id="date_of_birth"
//                   type="date"
//                   value={formData.date_of_birth}
//                   onChange={(e) => handleInputChange("date_of_birth", e.target.value)}
//                   max={new Date().toISOString().split('T')[0]}
//                   className={`h-11 text-sm sm:text-base transition-all ${fieldErrors.date_of_birth ? "border-red-500 focus-visible:ring-red-500" : "focus-visible:ring-primary"}`}
//                 />
//                 {fieldErrors.date_of_birth && (
//                   <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
//                     <AlertCircle className="w-3 h-3" />
//                     {fieldErrors.date_of_birth}
//                   </p>
//                 )}
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="age" className="text-sm font-semibold text-gray-800">Age</Label>
//                 <div className="relative">
//                 <Input
//                   id="age"
//                   value={formData.age}
//                   readOnly
//                   className="h-11 text-sm sm:text-base bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200 text-gray-700 font-medium cursor-not-allowed"
//                   placeholder="Auto-calculated"
//                 />
//                   {formData.age && (
//                     <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//               <div className="space-y-2">
//                 <Label htmlFor="gender" className="text-sm font-semibold text-gray-800 flex items-center gap-2">
//                   <User className="w-4 h-4 text-primary" />
//                   Gender <span className="text-red-500">*</span>
//                 </Label>
//                 <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
//                   <SelectTrigger className={`h-11 text-sm sm:text-base transition-all ${fieldErrors.gender ? "border-red-500 focus:ring-red-500" : "focus:ring-primary"}`}>
//                     <SelectValue placeholder="Select gender" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="Male">Male</SelectItem>
//                     <SelectItem value="Female">Female</SelectItem>
//                     <SelectItem value="Other">Other</SelectItem>
//                   </SelectContent>
//                 </Select>
//                 {fieldErrors.gender && (
//                   <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
//                     <AlertCircle className="w-3 h-3" />
//                     {fieldErrors.gender}
//                   </p>
//                 )}
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="marital_status" className="text-sm font-semibold text-gray-800 flex items-center gap-2">
//                   <User className="w-4 h-4 text-primary" />
//                   Marital Status <span className="text-red-500">*</span>
//                 </Label>
//                 <Select value={formData.marital_status} onValueChange={(value) => handleInputChange("marital_status", value)}>
//                   <SelectTrigger className={`h-11 text-sm sm:text-base transition-all ${fieldErrors.marital_status ? "border-red-500 focus:ring-red-500" : "focus:ring-primary"}`}>
//                     <SelectValue placeholder="Select marital status" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="Unspecified">Unspecified</SelectItem>
//                     <SelectItem value="Single">Single</SelectItem>
//                     <SelectItem value="Married">Married</SelectItem>
//                     <SelectItem value="Widowed">Widowed</SelectItem>
//                   </SelectContent>
//                 </Select>
//                 {fieldErrors.marital_status && (
//                   <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
//                     <AlertCircle className="w-3 h-3" />
//                     {fieldErrors.marital_status}
//                   </p>
//                 )}
//               </div>
//             </div>
//           </div>
//         );

//       case 2:
//         return (
//           <div className={`space-y-6 ${stepClass}`}>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//               <div className="space-y-2">
//                 <Label htmlFor="religion" className="text-sm font-semibold text-gray-800 flex items-center gap-2">
//                   <Info className="w-4 h-4 text-primary" />
//                   Religion <span className="text-red-500">*</span>
//                 </Label>
//                 <Input
//                   id="religion"
//                   value={formData.religion}
//                   onChange={(e) => handleInputChange("religion", e.target.value)}
//                   placeholder="Enter your religion"
//                   className={`h-11 text-sm sm:text-base transition-all ${fieldErrors.religion ? "border-red-500 focus-visible:ring-red-500" : "focus-visible:ring-primary"}`}
//                 />
//                 {fieldErrors.religion && (
//                   <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
//                     <AlertCircle className="w-3 h-3" />
//                     {fieldErrors.religion}
//                   </p>
//                 )}
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="occupation" className="text-sm font-semibold text-gray-800 flex items-center gap-2">
//                   <Briefcase className="w-4 h-4 text-primary" />
//                   Occupation <span className="text-red-500">*</span>
//                 </Label>
//                 <Input
//                   id="occupation"
//                   value={formData.occupation}
//                   onChange={(e) => handleInputChange("occupation", e.target.value)}
//                   placeholder="Enter your occupation"
//                   className={`h-11 text-sm sm:text-base transition-all ${fieldErrors.occupation ? "border-red-500 focus-visible:ring-red-500" : "focus-visible:ring-primary"}`}
//                 />
//                 {fieldErrors.occupation && (
//                   <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
//                     <AlertCircle className="w-3 h-3" />
//                     {fieldErrors.occupation}
//                   </p>
//                 )}
//               </div>
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="phone_number" className="text-sm font-semibold text-gray-800 flex items-center gap-2">
//                 <Phone className="w-4 h-4 text-primary" />
//                 Phone Number <span className="text-red-500">*</span>
//               </Label>
//               <div className="relative">
//               <Input
//                 id="phone_number"
//                 value={formData.phone_number}
//                 onChange={(e) => handleInputChange("phone_number", e.target.value)}
//                 placeholder="09XX XXX XXXX or N/A"
//                   className={`h-11 transition-all pl-10 ${fieldErrors.phone_number ? "border-red-500 focus-visible:ring-red-500" : "focus-visible:ring-primary"}`}
//               />
//                 <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//               </div>
//               {fieldErrors.phone_number && (
//                 <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
//                   <AlertCircle className="w-3 h-3" />
//                   {fieldErrors.phone_number}
//                 </p>
//               )}
//               <div className="flex items-start gap-2 mt-2 p-2.5 sm:p-3 bg-blue-50 rounded-lg border border-blue-200">
//                 <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
//                 <p className="text-xs sm:text-sm text-blue-700 leading-relaxed">
//                   Enter a valid 11-digit Philippine mobile number starting with 09, or type "N/A" if you don't have a phone number.
//                 </p>
//               </div>
//             </div>
//           </div>
//         );

//       case 3:
//         return (
//           <div className={`space-y-6 ${stepClass}`}>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//               <div className="space-y-2">
//                 <Label htmlFor="municipality" className="text-sm font-semibold text-gray-800 flex items-center gap-2">
//                   <MapPin className="w-4 h-4 text-primary" />
//                   Municipality <span className="text-red-500">*</span>
//                 </Label>
//                 <SearchableSelect
//                   options={GetAllMunicipalities.map((municipality) => ({
//                     value: municipality.name,
//                     label: municipality.name,
//                   }))}
//                   value={formData.municipality}
//                   onValueChange={(value) => handleInputChange("municipality", value)}
//                   placeholder="Select municipality"
//                   searchPlaceholder="Search municipalities..."
//                   className={fieldErrors.municipality ? "border-red-500 focus:ring-red-500" : "focus:ring-primary"}
//                 />
//                 {fieldErrors.municipality && (
//                   <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
//                     <AlertCircle className="w-3 h-3" />
//                     {fieldErrors.municipality}
//                   </p>
//                 )}
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="barangay" className="text-sm font-semibold text-gray-800 flex items-center gap-2">
//                   <MapPin className="w-4 h-4 text-primary" />
//                   Barangay <span className="text-red-500">*</span>
//                 </Label>
//                 <SearchableSelect
//                   options={availableBarangays.map((barangay) => ({
//                     value: barangay.name,
//                     label: barangay.name,
//                   }))}
//                   value={formData.barangay}
//                   onValueChange={(value) => handleInputChange("barangay", value)}
//                   placeholder={formData.municipality ? "Select barangay" : "Select municipality first"}
//                   searchPlaceholder="Search barangays..."
//                   disabled={!formData.municipality}
//                   className={fieldErrors.barangay ? "border-red-500 focus:ring-red-500" : "focus:ring-primary"}
//                 />
//                 {fieldErrors.barangay && (
//                   <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
//                     <AlertCircle className="w-3 h-3" />
//                     {fieldErrors.barangay}
//                   </p>
//                 )}
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//               <div className="space-y-2">
//                 <Label htmlFor="precinct_number" className="text-sm font-semibold text-gray-800">Precinct Number</Label>
//                 <Input
//                   id="precinct_number"
//                   value={formData.precinct_number}
//                   onChange={(e) => handleInputChange("precinct_number", e.target.value)}
//                   placeholder="Enter precinct number (optional)"
//                   className="h-11 text-sm sm:text-base focus-visible:ring-primary transition-all"
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="designation" className="text-sm font-semibold text-gray-800">Designation</Label>
//                 <Input
//                   id="designation"
//                   value={formData.designation}
//                   onChange={(e) => handleInputChange("designation", e.target.value)}
//                   placeholder="Enter designation (optional)"
//                   className="h-11 text-sm sm:text-base focus-visible:ring-primary transition-all"
//                 />
//               </div>
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="address" className="text-sm font-semibold text-gray-800 flex items-center gap-2">
//                 <Home className="w-4 h-4 text-primary" />
//                 Complete Address <span className="text-red-500">*</span>
//               </Label>
//                 <Input
//                   id="address"
//                   value={formData.address}
//                   onChange={(e) => handleInputChange("address", e.target.value)}
//                   placeholder="Enter your complete address (street, house number, etc.)"
//                   className={`h-11 transition-all text-sm sm:text-base ${fieldErrors.address ? "border-red-500 focus-visible:ring-red-500" : "focus-visible:ring-primary"}`}
//                 />
//               {fieldErrors.address && (
//                 <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
//                   <AlertCircle className="w-3 h-3" />
//                   {fieldErrors.address}
//                 </p>
//               )}
//             </div>
//           </div>
//         );

//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-3 sm:p-4 py-4 sm:py-8">
//       <div className="w-full max-w-5xl">
//         <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
//           <CardHeader className="text-center pb-4 sm:pb-6 pt-6 sm:pt-8 px-4 sm:px-8 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 border-b">
//             <div className="mb-3 sm:mb-2">
//               <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-primary to-blue-600 mb-3 sm:mb-4 shadow-lg">
//                 <User className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
//               </div>
//             </div>
//             <CardTitle className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
//             Complete Your Profile
//           </CardTitle>
//             <CardDescription className="text-sm sm:text-base text-gray-600 max-w-md mx-auto px-2">
//               Please provide your information to complete your registration. This will only take a few minutes.
//           </CardDescription>
//         </CardHeader>
//           <CardContent className="p-4 sm:p-6 lg:p-8">
//             {/* Enhanced Step Indicator */}
//             <div className="mb-6 sm:mb-8">
//               <div className="flex items-center justify-between mb-4 sm:mb-6 relative">
//                 {/* Progress Line - Hidden on mobile, shown on larger screens */}
//                 <div className="hidden sm:block absolute top-5 left-0 right-0 h-0.5 bg-gray-200 -z-0">
//                   <div
//                     className="h-full bg-gradient-to-r from-primary to-blue-600 transition-all duration-500 ease-out"
//                     style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
//                   />
//                 </div>

//               {STEPS.map((step, index) => {
//                 const StepIcon = step.icon;
//                 const isActive = currentStep === step.id;
//                 const isCompleted = currentStep > step.id;

//                 return (
//                     <div key={step.id} className="flex flex-col items-center flex-1 relative z-10">
//                     <div
//                         className={`relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 transition-all duration-300 ${
//                           isCompleted
//                             ? "bg-gradient-to-br from-green-500 to-green-600 border-green-500 text-white shadow-lg shadow-green-500/30 sm:scale-110"
//                         : isActive
//                               ? "bg-gradient-to-br from-primary to-blue-600 border-primary text-white shadow-lg shadow-primary/30 sm:scale-110"
//                               : "bg-white border-gray-300 text-gray-400"
//                         }`}
//                       >
//                         {isCompleted ? (
//                           <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
//                         ) : (
//                           <StepIcon className={`w-4 h-4 sm:w-5 sm:h-5 transition-all ${isActive ? "sm:scale-110" : ""}`} />
//                         )}
//                         {isActive && (
//                           <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-primary rounded-full border-2 border-white animate-ping" />
//                         )}
//                     </div>
//                       {/* Step labels - Show on mobile with smaller text */}
//                       <div className="mt-2 sm:mt-3 text-center">
//                         <p
//                           className={`text-xs sm:text-sm font-semibold transition-colors ${
//                             isActive
//                               ? "text-primary"
//                               : isCompleted
//                                 ? "text-green-600"
//                                 : "text-gray-500"
//                           }`}
//                       >
//                         {step.title}
//                       </p>
//                         <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">
//                           Step {step.id} of {STEPS.length}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//               {/* Progress Bar */}
//               <div className="relative">
//                 <Progress
//                   value={(currentStep / STEPS.length) * 100}
//                   className="w-full h-1.5 sm:h-2 bg-gray-200"
//                 />
//                 <div className="flex justify-between mt-2 text-[10px] sm:text-xs text-gray-500">
//                   <span>Progress</span>
//                   <span className="font-semibold text-primary">{Math.round((currentStep / STEPS.length) * 100)}%</span>
//                 </div>
//               </div>
//           </div>

//             {/* Error Alert */}
//           {error && (
//               <Alert className="mb-4 sm:mb-6 border-red-300 bg-red-50 shadow-sm animate-in fade-in slide-in-from-top-2">
//                 <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
//                 <AlertDescription className="text-sm sm:text-base text-red-700 font-medium">{error}</AlertDescription>
//             </Alert>
//           )}

//           <form onSubmit={handleSubmit}>
//               <div className="mb-6 sm:mb-8">
//                 <div className="flex items-start sm:items-center gap-2 sm:gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b">
//                   {STEPS[currentStep - 1]?.icon && (
//                     <div className="p-1.5 sm:p-2 rounded-lg bg-primary/10 flex-shrink-0">
//                       {(() => {
//                         const Icon = STEPS[currentStep - 1].icon;
//                         return <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />;
//                       })()}
//                     </div>
//                   )}
//                   <div className="flex-1 min-w-0">
//                     <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
//                 {STEPS[currentStep - 1]?.title}
//               </h2>
//                     <p className="text-xs sm:text-sm text-gray-500 mt-1">
//                       {currentStep === 1 && "Let's start with your basic personal information"}
//                       {currentStep === 2 && "Tell us more about yourself"}
//                       {currentStep === 3 && "Where can we reach you?"}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="min-h-[300px] sm:min-h-[400px]">
//               {renderStepContent()}
//                 </div>
//             </div>

//               {/* Navigation Buttons */}
//               <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center pt-4 sm:pt-6 border-t gap-3 sm:gap-4">
//               <Button
//                 type="button"
//                 variant="outline"
//                 onClick={handlePrevious}
//                   disabled={currentStep === 1 || loading}
//                   className="flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[120px] h-10 sm:h-11 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed order-2 sm:order-1"
//               >
//                   <ChevronLeft className="w-4 h-4" />
//                   <span className="text-sm sm:text-base">Previous</span>
//               </Button>

//                 <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-gray-500 order-1 sm:order-2">
//                   <span className="sm:hidden font-semibold text-primary">Step {currentStep}/{STEPS.length}</span>
//                   <span className="hidden sm:inline">Step {currentStep} of {STEPS.length}</span>
//                 </div>

//               {currentStep < STEPS.length ? (
//                 <Button
//                   type="button"
//                   onClick={handleNext}
//                     className="flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[120px] h-10 sm:h-11 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 transition-all hover:scale-105 shadow-lg order-3 text-sm sm:text-base"
//                 >
//                     <span>Next</span>
//                     <ChevronRight className="w-4 h-4" />
//                 </Button>
//               ) : (
//                 <Button
//                   type="submit"
//                   disabled={loading}
//                   onClick={() => setSubmitData(true)}
//                     className="flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[160px] h-10 sm:h-11 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 transition-all hover:scale-105 shadow-lg disabled:opacity-50 order-3 text-sm sm:text-base"
//                 >
//                   {loading ? (
//                     <>
//                         <Loader2 className="w-4 h-4 animate-spin" />
//                         <span>Creating...</span>
//                     </>
//                   ) : (
//                       <>
//                         <CheckCircle2 className="w-4 h-4" />
//                         <span>Create Profile</span>
//                       </>
//                   )}
//                 </Button>
//               )}
//             </div>
//           </form>
//         </CardContent>
//       </Card>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useState, useEffect, useCallback } from "react";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";
// import { useUserStore } from "@/lib/store";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from "@/components/ui/card";
// import {
//   ChevronLeft,
//   Loader2,
//   User,
//   Calendar,
//   Briefcase,
//   CheckCircle2,
//   MapPin,
//   Sparkles,
//   ArrowRight,
//   Volume2,
//   VolumeX,
// } from "lucide-react";
// import { toast } from "sonner";
// import {
//   GetAllMunicipalities,
//   BarangayMunicipalityofBanaybanay,
//   BarangayMunicipalityofLupon,
//   BarangayMunicipalityofSanIsidro,
//   BarangayMunicipalityofGovernorGeneroso,
//   BarangayCityofMati,
// } from "@/lib/constants/municipalities";
// import { SearchableSelect } from "@/components/ui/searchable-select";

// const FIELDS = [
//   {
//     id: "first_name",
//     label: "What is your first name?",
//     type: "text",
//     placeholder: "e.g Juan",
//     icon: User,
//   },
//   {
//     id: "middle_name",
//     label: "Do you have a middle name?",
//     type: "text",
//     placeholder: "Optional",
//     optional: true,
//     icon: User,
//   },
//   {
//     id: "last_name",
//     label: "And your last name?",
//     type: "text",
//     placeholder: "Dela Cruz",
//     icon: User,
//   },
//   {
//     id: "suffix",
//     label: "Any suffix?",
//     type: "text",
//     placeholder: "Jr, Sr (Optional)",
//     optional: true,
//     icon: User,
//   },
//   {
//     id: "date_of_birth",
//     label: "When were you born?",
//     type: "date",
//     icon: Calendar,
//   },
//   {
//     id: "gender",
//     label: "Select your gender",
//     type: "options",
//     options: ["Male", "Female"],
//     icon: User,
//   },
//   {
//     id: "marital_status",
//     label: "What is your marital status?",
//     type: "options",
//     options: ["Single", "Married", "Widowed"],
//     icon: User,
//   },
//   {
//     id: "religion",
//     label: "What is your religion?",
//     type: "text",
//     placeholder: "Islam,Christianity,Hinduism",
//     icon: Sparkles,
//   },
//   {
//     id: "occupation",
//     label: "What is your occupation?",
//     type: "text",
//     placeholder: "Teacher",
//     icon: Briefcase,
//   },
//   {
//     id: "municipality",
//     label: "In which municipality do you live?",
//     type: "municipality",
//     icon: MapPin,
//   },
//   {
//     id: "barangay",
//     label: "And which barangay?",
//     type: "barangay",
//     icon: MapPin,
//   },
//   {
//     id: "precinct_number",
//     label: "What is your precinct number?",
//     type: "text",
//     placeholder: "Optional",
//     optional: true,
//     icon: MapPin,
//   },
//   {
//     id: "designation",
//     label: "What is your designation?",
//     type: "text",
//     placeholder: "Optional",
//     optional: true,
//     icon: Briefcase,
//   },
//   {
//     id: "address",
//     label: "Please provide your complete street address",
//     type: "text",
//     placeholder: "Street, House No.",
//     icon: MapPin,
//   },
// ];

// export default function CreateProfilePage() {
//   const { data: session } = useSession();
//   const router = useRouter();
//   const [currentIdx, setCurrentIdx] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [activeInput, setActiveInput] = useState(null);
//   const [availableBarangays, setAvailableBarangays] = useState([]);
//   const [isMuted, setIsMuted] = useState(false);

//   const [formData, setFormData] = useState({
//     first_name: "",
//     middle_name: "",
//     last_name: "",
//     suffix: "",
//     date_of_birth: "",
//     gender: "",
//     marital_status: "",
//     occupation: "",
//     religion: "",
//     municipality: "",
//     barangay: "",
//     precinct_number: "",
//     designation: "",
//     address: "",
//   });

//   const currentField = FIELDS[currentIdx];
//   const progress = ((currentIdx + 1) / FIELDS.length) * 100;

//   // --- Voice Logic ---
//   const speak = useCallback(
//     (text) => {
//       if (isMuted) return;
//       window.speechSynthesis.cancel();
//       const utterance = new SpeechSynthesisUtterance(text);
//       utterance.rate = 0.9;
//       utterance.pitch = 1;
//       window.speechSynthesis.speak(utterance);
//     },
//     [isMuted]
//   );

//   useEffect(() => {
//     const timer = setTimeout(() => speak(currentField.label), 600);
//     return () => {
//       clearTimeout(timer);
//       window.speechSynthesis.cancel();
//     };
//   }, [currentIdx, currentField.label, speak]);

//   const handleInputChange = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (field === "municipality") {
//       const getBgnays = (name) => {
//         if (name === "Municipality of Banaybanay")
//           return BarangayMunicipalityofBanaybanay;
//         if (name === "Municipality of Lupon")
//           return BarangayMunicipalityofLupon;
//         if (name === "Municipality of San Isidro")
//           return BarangayMunicipalityofSanIsidro;
//         if (name === "Municipality of Governor Generoso")
//           return BarangayMunicipalityofGovernorGeneroso;
//         if (name === "City of Mati") return BarangayCityofMati;
//         return [];
//       };
//       setAvailableBarangays(getBgnays(value));
//       setFormData((prev) => ({ ...prev, barangay: "" }));
//     }
//   };

//   const next = () => {
//     if (!currentField.optional && !formData[currentField.id]) {
//       toast.error(`${currentField.label} is required`);
//       return;
//     }
//     if (currentIdx < FIELDS.length - 1) {
//       setCurrentIdx(currentIdx + 1);
//     } else {
//       handleSubmit();
//     }
//   };

//   const back = () => currentIdx > 0 && setCurrentIdx(currentIdx - 1);

//   const handleSubmit = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch("/api/create-profile", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ ...formData, user_email: session?.user?.email }),
//       });
//       const result = await response.json();
//       if (!result.success) throw new Error(result.message);
//       toast.success("Profile created successfully!");
//       router.push("/dashboard");
//     } catch (error) {
//       toast.error(error.message || "Failed to create profile");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
//       {/* Voice Toggle */}
//       <button
//         onClick={() => setIsMuted(!isMuted)}
//         className="fixed top-6 right-6 p-3 rounded-2xl bg-white shadow-xl border border-slate-100 text-slate-400 hover:text-primary transition-all z-50 active:scale-90"
//       >
//         {isMuted ? (
//           <VolumeX size={20} />
//         ) : (
//           <Volume2 size={20} className="text-primary animate-pulse" />
//         )}
//       </button>

//       <div className="fixed top-0 left-0 w-full h-1.5 bg-white/50 z-50">
//         <div
//           className="h-full bg-primary transition-all duration-500 shadow-sm"
//           style={{ width: `${progress}%` }}
//         />
//       </div>

//       <Card className="w-full max-w-lg shadow-2xl border-0 bg-white/95 backdrop-blur-sm overflow-hidden rounded-[2.5rem] relative flex flex-col">
//         <CardHeader className="text-left pb-4 pt-8 px-8 bg-gradient-to-b from-primary/5 to-transparent">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3 mb-2">
//               <div className="p-2 rounded-xl bg-primary text-white shadow-lg shadow-blue-200">
//                 <currentField.icon size={20} />
//               </div>
//               <span className="text-xs font-bold text-primary uppercase tracking-widest">
//                 Step {currentIdx + 1} of {FIELDS.length}
//               </span>
//             </div>
//             {!isMuted && (
//               <div className="flex gap-1 items-end h-4">
//                 {[...Array(3)].map((_, i) => (
//                   <div
//                     key={i}
//                     className="w-1 bg-primary/40 rounded-full animate-bounce"
//                     style={{
//                       height: `${40 + i * 30}%`,
//                       animationDelay: `${i * 150}ms`,
//                     }}
//                   />
//                 ))}
//               </div>
//             )}
//           </div>
//           <CardTitle className="text-2xl font-bold text-slate-800 tracking-tight">
//             Complete Profile
//           </CardTitle>
//         </CardHeader>

//         <CardContent className="p-8 pt-4">
//           <div
//             key={currentIdx}
//             className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300"
//           >
//             <h2 className="text-xl md:text-2xl font-bold text-slate-700 leading-tight">
//               {currentField.label}
//             </h2>
//             <div className="min-h-[100px] flex flex-col justify-center">
//               {(currentField.type === "text" ||
//                 currentField.type === "date") && (
//                 <div className="relative group">
//                   <Input
//                     autoFocus
//                     type={currentField.type}
//                     value={formData[currentField.id]}
//                     placeholder={currentField.placeholder}
//                     onFocus={() => setActiveInput(currentField.id)}
//                     onBlur={() => setActiveInput(null)}
//                     onChange={(e) =>
//                       handleInputChange(currentField.id, e.target.value)
//                     }
//                     onKeyDown={(e) => e.key === "Enter" && next()}
//                     className="h-16 text-xl md:text-2xl border-[1.5px] border-slate-200 rounded-2xl 
//                  bg-white/70 backdrop-blur-md px-6 font-bold text-slate-700
//                  placeholder:text-slate-300 placeholder:font-medium
//                  shadow-[0_2px_4px_rgba(0,0,0,0.02),inset_0_2px_4px_rgba(0,0,0,0.01)]
//                  focus-visible:ring-0 focus-visible:border-primary focus-visible:bg-white
//                  focus-visible:shadow-[0_10px_25px_-5px_rgba(59,130,246,0.12)]
//                  transition-all duration-300 ease-out"
//                   />
//                   {activeInput === currentField.id &&
//                     !formData[currentField.id] && (
//                       <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-2 opacity-50">
//                         <span className="text-[10px] font-bold uppercase">
//                           Enter
//                         </span>
//                         <kbd className="bg-white border px-1.5 py-0.5 rounded text-xs shadow-sm">
//                           ↵
//                         </kbd>
//                       </div>
//                     )}
//                 </div>
//               )}

//               {currentField.type === "options" && (
//                 <div className="flex flex-wrap gap-3">
//                   {currentField.options.map((opt) => (
//                     <button
//                       key={opt}
//                       onClick={() => {
//                         handleInputChange(currentField.id, opt);
//                         setTimeout(next, 400);
//                       }}
//                       className={`px-6 py-3 rounded-xl border-2 font-bold transition-all ${
//                         formData[currentField.id] === opt
//                           ? "border-primary bg-primary text-white shadow-lg shadow-blue-200"
//                           : "border-slate-100 bg-white text-slate-500 hover:border-primary/30"
//                       }`}
//                     >
//                       {opt}
//                     </button>
//                   ))}
//                 </div>
//               )}

//               {(currentField.type === "municipality" ||
//                 currentField.type === "barangay") && (
//                 <div className="w-full animate-in fade-in zoom-in-95 duration-500">
//                   <div className="relative bg-white/80 border-2 border-slate-100 rounded-2xl p-2 shadow-sm focus-within:border-primary transition-all">
//                     <SearchableSelect
//                       value={
//                         currentField.type === "municipality"
//                           ? formData.municipality
//                           : formData.barangay
//                       }
//                       options={
//                         currentField.type === "municipality"
//                           ? GetAllMunicipalities.map((m) => ({
//                               value: m.name,
//                               label: m.name,
//                             }))
//                           : availableBarangays.map((b) => ({
//                               value: b.name,
//                               label: b.name,
//                             }))
//                       }
//                       onValueChange={(v) => {
//                         handleInputChange(currentField.type, v);
//                         if (v) setTimeout(next, 800);
//                       }}
//                       placeholder={`Search ${currentField.type}...`}
//                     />
//                   </div>
//                   <div className="h-40 pointer-events-none"></div>{" "}
//                   {/* Space for dropdown */}
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="mt-10 flex items-center justify-between">
//             <button
//               onClick={back}
//               className={`text-sm font-bold text-slate-400 hover:text-primary transition-colors ${
//                 currentIdx === 0 ? "invisible" : "visible"
//               }`}
//             >
//               <div className="flex items-center gap-1">
//                 <ChevronLeft size={16} /> Back
//               </div>
//             </button>
//             <Button
//               onClick={next}
//               disabled={loading}
//               className="h-14 px-8 rounded-xl bg-primary hover:bg-blue-700 text-white font-bold shadow-lg transition-all active:scale-95"
//             >
//               {loading ? (
//                 <Loader2 className="animate-spin" />
//               ) : currentIdx === FIELDS.length - 1 ? (
//                 "Finish Setup"
//               ) : (
//                 "Continue"
//               )}
//               {!loading && <ArrowRight size={18} className="ml-2" />}
//             </Button>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

// "use client";

// import { useState, useEffect, useCallback, useMemo } from "react";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   ChevronLeft,
//   Loader2,
//   User,
//   Calendar,
//   Briefcase,
//   MapPin,
//   Sparkles,
//   ArrowRight,
//   Volume2,
//   VolumeX,
//   Languages,
// } from "lucide-react";
// import { toast } from "sonner";
// import {
//   GetAllMunicipalities,
//   BarangayMunicipalityofBanaybanay,
//   BarangayMunicipalityofLupon,
//   BarangayMunicipalityofSanIsidro,
//   BarangayMunicipalityofGovernorGeneroso,
//   BarangayCityofMati,
// } from "@/lib/constants/municipalities";
// import { SearchableSelect } from "@/components/ui/searchable-select";

// // --- Translations Dictionary ---
// const TRANSLATIONS = {
//   english: {
//     welcome: "Complete Profile",
//     next: "Continue",
//     finish: "Finish Setup",
//     back: "Back",
//     step: "Step",
//     required_error: "is required",
//     fields: {
//       language: "Select your preferred language",
//       first_name: "What is your first name?",
//       middle_name: "Do you have a middle name?",
//       last_name: "And your last name?",
//       suffix: "Any suffix?",
//       date_of_birth: "When were you born?",
//       gender: "Select your gender",
//       marital_status: "What is your marital status?",
//       religion: "What is your religion?",
//       occupation: "What is your occupation?",
//       municipality: "In which municipality do you live?",
//       barangay: "And which barangay?",
//       precinct_number: "What is your precinct number?",
//       designation: "What is your designation?",
//       address: "Please provide your complete street address",
//     }
//   },
//   filipino: {
//     welcome: "Kumpletuhin ang Profile",
//     next: "Ipagpatuloy",
//     finish: "Tapusin ang Setup",
//     back: "Bumalik",
//     step: "Hakbang",
//     required_error: "ay kailangan",
//     fields: {
//       language: "Pumili ng iyong wika",
//       first_name: "Ano ang iyong pangalan?",
//       middle_name: "Mayroon ka bang gitnang pangalan?",
//       last_name: "At ang iyong apelyido?",
//       suffix: "Anumang extension ng pangalan?",
//       date_of_birth: "Kailan ka ipinanganak?",
//       gender: "Kasarian",
//       marital_status: "Katayuang sibil",
//       religion: "Ano ang iyong relihiyon?",
//       occupation: "Ano ang iyong trabaho?",
//       municipality: "Saang munisipalidad ka nakatira?",
//       barangay: "At saang barangay?",
//       precinct_number: "Ano ang iyong precinct number?",
//       designation: "Ano ang iyong katungkulan?",
//       address: "Ibigay ang iyong kumpletong tirahan",
//     }
//   },
//   cebuano: {
//     welcome: "Kompletoha ang Profile",
//     next: "Padayon",
//     finish: "Humanon ang Setup",
//     back: "Balik",
//     step: "Lakang",
//     required_error: "kinahanglanon",
//     fields: {
//       language: "Pilia ang imong gusto nga pinulongan",
//       first_name: "Unsa ang imong ngalan?",
//       middle_name: "Naa ba kay tunga-tunga nga ngalan?",
//       last_name: "Ug ang imong apelyido?",
//       suffix: "Naa ba kay suffix?",
//       date_of_birth: "Kanus-a ka natawo?",
//       gender: "Unsa ang imong kasarian?",
//       marital_status: "Unsa ang imong marital status?",
//       religion: "Unsa ang imong relihiyon?",
//       occupation: "Unsa ang imong trabaho?",
//       municipality: "Hain nga munisipyo ka nagpuyo?",
//       barangay: "Ug hain nga barangay?",
//       precinct_number: "Unsa ang imong precinct number?",
//       designation: "Unsa ang imong designation?",
//       address: "Palihug ihatag ang imong kompleto nga adres",
//     }
//   }
// };

// const FIELDS = [
//   { id: "language", type: "language", icon: Languages }, // New Language Step
//   { id: "first_name", type: "text", placeholder: "e.g Juan", icon: User },
//   { id: "middle_name", type: "text", placeholder: "Optional", optional: true, icon: User },
//   { id: "last_name", type: "text", placeholder: "Dela Cruz", icon: User },
//   { id: "suffix", type: "text", placeholder: "Jr, Sr (Optional)", optional: true, icon: User },
//   { id: "date_of_birth", type: "date", icon: Calendar },
//   { id: "gender", type: "options", options: ["Male", "Female"], icon: User },
//   { id: "marital_status", type: "options", options: ["Single", "Married", "Widowed"], icon: User },
//   { id: "religion", type: "text", placeholder: "Islam, Christianity", icon: Sparkles },
//   { id: "occupation", type: "text", placeholder: "Teacher", icon: Briefcase },
//   { id: "municipality", type: "municipality", icon: MapPin },
//   { id: "barangay", type: "barangay", icon: MapPin },
//   { id: "precinct_number", type: "text", placeholder: "Optional", optional: true, icon: MapPin },
//   { id: "designation", type: "text", placeholder: "Optional", optional: true, icon: Briefcase },
//   { id: "address", type: "text", placeholder: "Street, House No.", icon: MapPin },
// ];

// export default function CreateProfilePage() {
//   const { data: session } = useSession();
//   const router = useRouter();
//   const [currentIdx, setCurrentIdx] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [activeInput, setActiveInput] = useState(null);
//   const [availableBarangays, setAvailableBarangays] = useState([]);
//   const [isMuted, setIsMuted] = useState(false);
//   const [selectedLanguage, setSelectedLanguage] = useState("english");

//   const [formData, setFormData] = useState({
//     first_name: "",
//     middle_name: "",
//     last_name: "",
//     suffix: "",
//     date_of_birth: "",
//     gender: "",
//     marital_status: "",
//     occupation: "",
//     religion: "",
//     municipality: "",
//     barangay: "",
//     precinct_number: "",
//     designation: "",
//     address: "",
//   });

//   const currentField = FIELDS[currentIdx];
//   const t = TRANSLATIONS[selectedLanguage];
//   const progress = ((currentIdx + 1) / FIELDS.length) * 100;

//   // --- Voice Logic ---
//   const speak = useCallback(
//     (text) => {
//       if (isMuted) return;
//       window.speechSynthesis.cancel();
//       const utterance = new SpeechSynthesisUtterance(text);

//       // Setting language for voice (Best effort based on browser support)
//       if (selectedLanguage === "filipino") utterance.lang = "fil-PH";
//       else if (selectedLanguage === "cebuano") utterance.lang = "fil-PH"; // Cebuano often maps to PH voices
//       else utterance.lang = "en-US";

//       utterance.rate = 0.9;
//       window.speechSynthesis.speak(utterance);
//     },
//     [isMuted, selectedLanguage]
//   );

//   useEffect(() => {
//     const label = t.fields[currentField.id];
//     const timer = setTimeout(() => speak(label), 600);
//     return () => {
//       clearTimeout(timer);
//       window.speechSynthesis.cancel();
//     };
//   }, [currentIdx, selectedLanguage, speak, t.fields]);

//   const handleInputChange = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (field === "municipality") {
//       const getBgnays = (name) => {
//         if (name === "Municipality of Banaybanay") return BarangayMunicipalityofBanaybanay;
//         if (name === "Municipality of Lupon") return BarangayMunicipalityofLupon;
//         if (name === "Municipality of San Isidro") return BarangayMunicipalityofSanIsidro;
//         if (name === "Municipality of Governor Generoso") return BarangayMunicipalityofGovernorGeneroso;
//         if (name === "City of Mati") return BarangayCityofMati;
//         return [];
//       };
//       setAvailableBarangays(getBgnays(value));
//       setFormData((prev) => ({ ...prev, barangay: "" }));
//     }
//   };

//   const next = () => {
//     // Validation: skip if language step (since it has its own selection logic)
//     if (currentField.id !== "language") {
//         if (!currentField.optional && !formData[currentField.id]) {
//           toast.error(`${t.fields[currentField.id]} ${t.required_error}`);
//           return;
//         }
//     } else {
//         if (!selectedLanguage) return; // Language must be selected
//     }

//     if (currentIdx < FIELDS.length - 1) {
//       setCurrentIdx(currentIdx + 1);
//     } else {
//       handleSubmit();
//     }
//   };

//   const back = () => currentIdx > 0 && setCurrentIdx(currentIdx - 1);

//   const handleSubmit = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch("/api/create-profile", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ ...formData, language: selectedLanguage, user_email: session?.user?.email }),
//       });
//       const result = await response.json();
//       if (!result.success) throw new Error(result.message);
//       toast.success("Profile created successfully!");
//       router.push("/dashboard");
//     } catch (error) {
//       toast.error(error.message || "Failed to create profile");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
//       {/* Voice Toggle */}
//       <button
//         onClick={() => setIsMuted(!isMuted)}
//         className="fixed top-6 right-6 p-3 rounded-2xl bg-white shadow-xl border border-slate-100 text-slate-400 hover:text-primary transition-all z-50 active:scale-90"
//       >
//         {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} className="text-primary animate-pulse" />}
//       </button>

//       <div className="fixed top-0 left-0 w-full h-1.5 bg-white/50 z-50">
//         <div
//           className="h-full bg-primary transition-all duration-500 shadow-sm"
//           style={{ width: `${progress}%` }}
//         />
//       </div>

//       <Card className="w-full max-w-lg shadow-2xl border-0 bg-white/95 backdrop-blur-sm overflow-visible rounded-[2.5rem] relative flex flex-col">
//         <CardHeader className="text-left pb-4 pt-8 px-8 bg-gradient-to-b from-primary/5 to-transparent rounded-t-[2.5rem]">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3 mb-2">
//               <div className="p-2 rounded-xl bg-primary text-white shadow-lg shadow-blue-200">
//                 <currentField.icon size={20} />
//               </div>
//               <span className="text-xs font-bold text-primary uppercase tracking-widest">
//                 {t.step} {currentIdx + 1} of {FIELDS.length}
//               </span>
//             </div>
//           </div>
//           <CardTitle className="text-2xl font-bold text-slate-800 tracking-tight">
//             {t.welcome}
//           </CardTitle>
//         </CardHeader>

//         <CardContent className="p-8 pt-4">
//           <div key={currentIdx} className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
//             <h2 className="text-xl md:text-2xl font-bold text-slate-700 leading-tight">
//               {t.fields[currentField.id]}
//             </h2>

//             <div className="min-h-[100px] flex flex-col justify-center">
//               {/* Language Selection Logic */}
//               {currentField.type === "language" && (
//                 <div className="flex flex-col gap-3">
//                   {["english", "filipino", "cebuano"].map((lang) => (
//                     <button
//                       key={lang}
//                       onClick={() => {
//                         setSelectedLanguage(lang);
//                         setTimeout(next, 400);
//                       }}
//                       className={`px-6 py-4 rounded-2xl border-2 font-bold transition-all text-left flex justify-between items-center ${
//                         selectedLanguage === lang
//                           ? "border-primary bg-primary/5 text-primary shadow-md"
//                           : "border-slate-100 bg-white text-slate-500 hover:border-primary/30"
//                       }`}
//                     >
//                       <span className="capitalize">{lang}</span>
//                       {selectedLanguage === lang && <ArrowRight size={18} />}
//                     </button>
//                   ))}
//                 </div>
//               )}

//               {/* Text & Date Inputs */}
//               {(currentField.type === "text" || currentField.type === "date") && (
//                 <div className="relative group">
//                   <Input
//                     autoFocus
//                     type={currentField.type}
//                     value={formData[currentField.id]}
//                     placeholder={currentField.placeholder}
//                     onFocus={() => setActiveInput(currentField.id)}
//                     onBlur={() => setActiveInput(null)}
//                     onChange={(e) => handleInputChange(currentField.id, e.target.value)}
//                     onKeyDown={(e) => e.key === "Enter" && next()}
//                     className="h-16 text-xl md:text-2xl border-[1.5px] border-slate-200 rounded-2xl 
//                  bg-white/70 backdrop-blur-md px-6 font-bold text-slate-700
//                  placeholder:text-slate-300 placeholder:font-medium focus-visible:ring-0 focus-visible:border-primary"
//                   />
//                 </div>
//               )}

//               {/* Options (Gender, Marital Status) */}
//               {currentField.type === "options" && (
//                 <div className="flex flex-wrap gap-3">
//                   {currentField.options.map((opt) => (
//                     <button
//                       key={opt}
//                       onClick={() => {
//                         handleInputChange(currentField.id, opt);
//                         setTimeout(next, 400);
//                       }}
//                       className={`px-6 py-3 rounded-xl border-2 font-bold transition-all ${
//                         formData[currentField.id] === opt
//                           ? "border-primary bg-primary text-white shadow-lg shadow-blue-200"
//                           : "border-slate-100 bg-white text-slate-500 hover:border-primary/30"
//                       }`}
//                     >
//                       {opt}
//                     </button>
//                   ))}
//                 </div>
//               )}

//               {/* Municipality & Barangay Select */}
//               {(currentField.type === "municipality" || currentField.type === "barangay") && (
//                 <div className="w-full animate-in fade-in zoom-in-95 duration-500">
//                   <div className="relative bg-white/80 border-2 border-slate-100 rounded-2xl p-2 shadow-sm focus-within:border-primary transition-all">
//                     <SearchableSelect
//                       value={currentField.type === "municipality" ? formData.municipality : formData.barangay}
//                       options={
//                         currentField.type === "municipality"
//                           ? GetAllMunicipalities.map((m) => ({ value: m.name, label: m.name }))
//                           : availableBarangays.map((b) => ({ value: b.name, label: b.name }))
//                       }
//                       onValueChange={(v) => {
//                         handleInputChange(currentField.type, v);
//                         if (v) setTimeout(next, 800);
//                       }}
//                       placeholder={`Search ${currentField.type}...`}
//                     />
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="mt-10 flex items-center justify-between">
//             <button
//               onClick={back}
//               className={`text-sm font-bold text-slate-400 hover:text-primary transition-colors ${
//                 currentIdx === 0 ? "invisible" : "visible"
//               }`}
//             >
//               <div className="flex items-center gap-1">
//                 <ChevronLeft size={16} /> {t.back}
//               </div>
//             </button>
//             <Button
//               onClick={next}
//               disabled={loading}
//               className="h-14 px-8 rounded-xl bg-primary hover:bg-blue-700 text-white font-bold shadow-lg transition-all active:scale-95"
//             >
//               {loading ? (
//                 <Loader2 className="animate-spin" />
//               ) : currentIdx === FIELDS.length - 1 ? (
//                 t.finish
//               ) : (
//                 t.next
//               )}
//               {!loading && <ArrowRight size={18} className="ml-2" />}
//             </Button>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }


// "use client";

// import { useState, useEffect, useCallback } from "react";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";
// import { useUserStore } from "@/lib/store";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { User, Calendar, Briefcase, CheckCircle2, AlertCircle, Info, Phone, MapPin, Home, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
// import { Progress } from "@/components/ui/progress";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Label } from "@/components/ui/label";
// import { toast } from "sonner";
// import {
//   GetAllMunicipalities,
//   BarangayMunicipalityofBanaybanay,
//   BarangayMunicipalityofLupon,
//   BarangayMunicipalityofSanIsidro,
//   BarangayMunicipalityofGovernorGeneroso,
//   BarangayCityofMati,
// } from "@/lib/constants/municipalities";
// import { SearchableSelect } from "@/components/ui/searchable-select";

// // Fields sequence for the AI guide
// const ONBOARDING_SEQUENCE = [
//   { id: "first_name", question: "Please enter your first name", step: 1 },
//   { id: "middle_name", question: "What is your middle name? (Optional)", step: 1 },
//   { id: "last_name", question: "Enter your last name", step: 1 },
//   { id: "suffix", question: "Any suffix like Jr. or Sr.?", step: 1 },
//   { id: "date_of_birth", question: "When is your birthday?", step: 1 },
//   { id: "gender", question: "Select your gender", step: 1 },
//   { id: "marital_status", question: "What's your marital status?", step: 1 },
//   { id: "religion", question: "What is your religion?", step: 2 },
//   { id: "occupation", question: "What is your occupation?", step: 2 },
//   { id: "phone_number", question: "What is your phone number?", step: 2 },
//   { id: "municipality", question: "Select your municipality", step: 3 },
//   { id: "barangay", question: "Select your barangay", step: 3 },
//   { id: "address", question: "Enter your complete home address", step: 3 },
// ];

// const STEPS_CONFIG = [
//   { id: 1, title: "Personal Details", icon: User },
//   { id: 2, title: "Personal Information", icon: Calendar },
//   { id: 3, title: "Address & Contact", icon: Briefcase },
// ];

// export default function CreateProfilePage() {
//   const { data: session, status } = useSession();
//   const [currentStep, setCurrentStep] = useState(1);
//   const [guideIndex, setGuideIndex] = useState(0);
//   const [spotlight, setSpotlight] = useState({ top: 0, left: 0, width: 0, height: 0 });
//   const [formData, setFormData] = useState({
//     first_name: "", middle_name: "", last_name: "", suffix: "",
//     date_of_birth: "", age: "", gender: "", marital_status: "",
//     religion: "", occupation: "", phone_number: "", municipality: "",
//     barangay: "", address: "",
//   });

//   const activeField = ONBOARDING_SEQUENCE[guideIndex];

//   // AI Voice
//   const speak = useCallback((text) => {
//     if (typeof window !== "undefined" && window.speechSynthesis) {
//       window.speechSynthesis.cancel();
//       const utterance = new SpeechSynthesisUtterance(text);
//       utterance.rate = 1;
//       window.speechSynthesis.speak(utterance);
//     }
//   }, []);

//   // Sync spotlight with field
//   useEffect(() => {
//     const el = document.getElementById(activeField.id);
//     if (el) {
//       const rect = el.getBoundingClientRect();
//       setSpotlight({
//         top: rect.top + window.scrollY,
//         left: rect.left + window.scrollX,
//         width: rect.width,
//         height: rect.height
//       });
//       speak(activeField.question);
//       if (activeField.step !== currentStep) setCurrentStep(activeField.step);
//     }
//   }, [guideIndex, currentStep, speak, activeField]);

//   const handleNextGuide = () => {
//     const value = formData[activeField.id];
//     if (activeField.id !== "middle_name" && activeField.id !== "suffix" && !value) {
//       toast.error("Please fill this field to continue.");
//       return;
//     }
//     if (guideIndex < ONBOARDING_SEQUENCE.length - 1) setGuideIndex(guideIndex + 1);
//   };

//   const handleInputChange = (field, value) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative">

//       {/* 1. BLUR OVERLAY */}
//       <div className="fixed inset-0 z-[100] pointer-events-none transition-all duration-500"
//         style={{
//           background: `rgba(0, 0, 0, 0.4)`,
//           backdropFilter: 'blur(3px)',
//           clipPath: `polygon(0% 0%, 0% 100%, ${spotlight.left - 8}px 100%, ${spotlight.left - 8}px ${spotlight.top - 8}px, ${spotlight.left + spotlight.width + 8}px ${spotlight.top - 8}px, ${spotlight.left + spotlight.width + 8}px ${spotlight.top + spotlight.height + 8}px, ${spotlight.left - 8}px ${spotlight.top + spotlight.height + 8}px, ${spotlight.left - 8}px 100%, 100% 100%, 100% 0%)`
//         }}
//       />

//       {/* 2. FLOATING AI POPUP (Left Side) */}
//       <div className="fixed z-[110] transition-all duration-500 flex items-center"
//         style={{ top: spotlight.top + (spotlight.height / 2) - 40, left: spotlight.left - 310 }}
//       >
//         <div className="w-[280px] bg-white p-4 rounded-xl shadow-2xl border-l-4 border-primary">
//           <div className="flex items-center gap-2 mb-2">
//             <Sparkles className="w-4 h-4 text-primary" />
//             <span className="text-[10px] font-bold text-primary uppercase">AI Onboarding</span>
//           </div>
//           <p className="text-gray-900 font-semibold text-sm mb-3">{activeField.question}</p>
//           <Button size="sm" onClick={handleNextGuide} className="w-full h-8 text-xs">Next Step</Button>
//         </div>
//         <div className="w-0 h-0 border-y-[8px] border-y-transparent border-l-[12px] border-l-white" />
//       </div>

//       {/* 3. ORIGINAL FORM DESIGN */}
//       <div className="relative z-10 flex items-center justify-center p-4 py-8">
//         <div className="w-full max-w-5xl">
//           <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
//             <CardHeader className="text-center pb-8 pt-8 px-8 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 border-b">
//               <div className="mb-4 flex justify-center">
//                 <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg">
//                   <User className="w-8 h-8 text-white" />
//                 </div>
//               </div>
//               <CardTitle className="text-3xl font-bold text-gray-900">Complete Your Profile</CardTitle>
//               <CardDescription className="text-gray-600 max-w-md mx-auto mt-2">
//                 Please provide your information to complete your registration.
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="p-8">
//               {/* ORIGINAL STEP INDICATOR */}
//               <div className="mb-10 relative flex items-center justify-between">
//                 <div className="hidden sm:block absolute top-6 left-0 right-0 h-0.5 bg-gray-200 -z-0">
//                   <div className="h-full bg-primary transition-all duration-500" style={{ width: `${((currentStep - 1) / 2) * 100}%` }} />
//                 </div>
//                 {STEPS_CONFIG.map((step) => (
//                   <div key={step.id} className="flex flex-col items-center flex-1 relative z-10">
//                     <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${currentStep >= step.id ? 'bg-primary border-primary text-white scale-110 shadow-lg' : 'bg-white border-gray-300 text-gray-400'}`}>
//                       {currentStep > step.id ? <CheckCircle2 className="w-6 h-6" /> : <step.icon className="w-5 h-5" />}
//                     </div>
//                     <span className={`text-xs font-bold mt-2 ${currentStep >= step.id ? 'text-primary' : 'text-gray-500'}`}>{step.title}</span>
//                   </div>
//                 ))}
//               </div>

//               {/* FORM FIELDS (Restoring Grid and Styles) */}
//               <div className="space-y-6">
//                 {currentStep === 1 && (
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div className="space-y-2">
//                       <Label className="flex items-center gap-2">First Name <span className="text-red-500">*</span></Label>
//                       <Input id="first_name" value={formData.first_name} onChange={(e) => handleInputChange("first_name", e.target.value)} className={`h-11 ${activeField.id === 'first_name' ? 'relative z-[111] bg-white ring-2 ring-primary border-primary' : 'opacity-40 pointer-events-none'}`} />
//                     </div>
//                     <div className="space-y-2">
//                       <Label>Middle Name</Label>
//                       <Input id="middle_name" value={formData.middle_name} onChange={(e) => handleInputChange("middle_name", e.target.value)} className={`h-11 ${activeField.id === 'middle_name' ? 'relative z-[111] bg-white ring-2 ring-primary border-primary' : 'opacity-40 pointer-events-none'}`} />
//                     </div>
//                     <div className="space-y-2">
//                       <Label>Last Name *</Label>
//                       <Input id="last_name" value={formData.last_name} onChange={(e) => handleInputChange("last_name", e.target.value)} className={`h-11 ${activeField.id === 'last_name' ? 'relative z-[111] bg-white ring-2 ring-primary border-primary' : 'opacity-40 pointer-events-none'}`} />
//                     </div>
//                     <div className="space-y-2">
//                       <Label>Suffix</Label>
//                       <Input id="suffix" value={formData.suffix} onChange={(e) => handleInputChange("suffix", e.target.value)} className={`h-11 ${activeField.id === 'suffix' ? 'relative z-[111] bg-white ring-2 ring-primary border-primary' : 'opacity-40 pointer-events-none'}`} />
//                     </div>
//                     <div className="space-y-2">
//                       <Label>Date of Birth *</Label>
//                       <Input id="date_of_birth" type="date" value={formData.date_of_birth} onChange={(e) => handleInputChange("date_of_birth", e.target.value)} className={`h-11 ${activeField.id === 'date_of_birth' ? 'relative z-[111] bg-white ring-2 ring-primary border-primary' : 'opacity-40 pointer-events-none'}`} />
//                     </div>
//                     <div className="space-y-2">
//                       <Label>Gender *</Label>
//                       <div id="gender" className={activeField.id === 'gender' ? 'relative z-[111] bg-white rounded-md ring-2 ring-primary' : 'opacity-40 pointer-events-none'}>
//                         <Select onValueChange={(v) => handleInputChange("gender", v)} value={formData.gender}>
//                           <SelectTrigger className="h-11"><SelectValue placeholder="Select gender" /></SelectTrigger>
//                           <SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem></SelectContent>
//                         </Select>
//                       </div>
//                     </div>
//                     <div className="space-y-2">
//                       <Label>Marital Status *</Label>
//                       <div id="marital_status" className={activeField.id === 'marital_status' ? 'relative z-[111] bg-white rounded-md ring-2 ring-primary' : 'opacity-40 pointer-events-none'}>
//                         <Select onValueChange={(v) => handleInputChange("marital_status", v)} value={formData.marital_status}>
//                           <SelectTrigger className="h-11"><SelectValue placeholder="Select marital status" /></SelectTrigger>
//                           <SelectContent><SelectItem value="Single">Single</SelectItem><SelectItem value="Married">Married</SelectItem></SelectContent>
//                         </Select>
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {/* Step 2 & 3 similarly structured with id checks... */}
//               </div>

//               {/* Progress Footer */}
//               <div className="mt-12 pt-6 border-t flex justify-between">
//                 <Button variant="outline" disabled={currentStep === 1} className="h-11 px-6">
//                   <ChevronLeft className="w-4 h-4 mr-2" /> Previous
//                 </Button>
//                 <div className="text-sm font-medium text-gray-400">Step {currentStep} of 3</div>
//                 <Button className="h-11 px-8 bg-primary" disabled={guideIndex < ONBOARDING_SEQUENCE.length - 1}>
//                   Finish Profile <ChevronRight className="w-4 h-4 ml-2" />
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div >
//   );
// }

// "use client";

// import { useState, useEffect, useCallback, useMemo } from "react";
// import { User, Calendar, Briefcase, CheckCircle2, ChevronLeft, ChevronRight, AlertCircle } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
// import { Label } from "@/components/ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { toast } from "sonner";
// import {
//   GetAllMunicipalities,
//   BarangayCityofMati,
//   BarangayMunicipalityofBanaybanay,
//   BarangayMunicipalityofLupon,
//   BarangayMunicipalityofSanIsidro,
//   BarangayMunicipalityofGovernorGeneroso,
// } from "@/lib/constants/municipalities";

// const ONBOARDING_SEQUENCE = [
//   { id: "first_name", question: "Please enter your first name", step: 1, optional: false },
//   { id: "middle_name", question: "What is your middle name?", step: 1, optional: true },
//   { id: "last_name", question: "Enter your last name", step: 1, optional: false },
//   { id: "suffix", question: "Any suffix like Jr. or Sr.?", step: 1, optional: true },
//   { id: "date_of_birth", question: "When is your birthday?", step: 1, optional: false },
//   { id: "gender", question: "Select your gender", step: 1, optional: false },
//   { id: "marital_status", question: "What's your marital status?", step: 1, optional: false },
//   { id: "religion", question: "What is your religion?", step: 2, optional: false },
//   { id: "occupation", question: "What is your occupation?", step: 2, optional: false },
//   { id: "phone_number", question: "Enter your 11-digit phone number (starts with 09)", step: 2, optional: false },
//   { id: "municipality", question: "Select your municipality", step: 3, optional: false },
//   { id: "barangay", question: "Select your barangay", step: 3, optional: false },
//   { id: "precinct_number", question: "Enter your precinct number (optional)", step: 3, optional: true },
//   { id: "designation", question: "Enter your designation (optional)", step: 3, optional: true },
//   { id: "address", question: "Enter your complete home address", step: 3, optional: false },
// ];

// const STEPS_CONFIG = [
//   { id: 1, title: "Personal Details", icon: User },
//   { id: 2, title: "Personal Information", icon: Calendar },
//   { id: 3, title: "Address & Contact", icon: Briefcase },
// ];

// export default function CreateProfilePage() {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [guideIndex, setGuideIndex] = useState(0);
//   const [isFinished, setIsFinished] = useState(false);
//   const [mounted, setMounted] = useState(false);
//   const [spotlightReady, setSpotlightReady] = useState(false);
//   const [errors, setErrors] = useState({}); // Error state
//   const [spotlight, setSpotlight] = useState({ top: 0, left: 0, width: 0, height: 0 });
//   const [formData, setFormData] = useState({
//     first_name: "", middle_name: "", last_name: "", suffix: "",
//     date_of_birth: "", gender: "", marital_status: "",
//     religion: "", occupation: "", phone_number: "", municipality: "",
//     barangay: "", precinct_number: "", designation: "", address: "",
//   });

//   const activeField = ONBOARDING_SEQUENCE[guideIndex];

//   const barangayOptions = useMemo(() => {
//     switch (formData.municipality) {
//       case "City of Mati": return BarangayCityofMati;
//       case "Municipality of Banaybanay": return BarangayMunicipalityofBanaybanay;
//       case "Municipality of Lupon": return BarangayMunicipalityofLupon;
//       case "Municipality of San Isidro": return BarangayMunicipalityofSanIsidro;
//       case "Municipality of Governor Generoso": return BarangayMunicipalityofGovernorGeneroso;
//       default: return [];
//     }
//   }, [formData.municipality]);

//   const speak = useCallback((text) => {
//     if (typeof window !== "undefined" && window.speechSynthesis) {
//       window.speechSynthesis.cancel();
//       const utterance = new SpeechSynthesisUtterance(text);
//       window.speechSynthesis.speak(utterance);
//     }
//   }, []);

//   const updateSpotlight = useCallback(() => {
//     if (isFinished || !mounted) return;
//     const el = document.getElementById(`container-${activeField.id}`);
//     if (el) {
//       const rect = el.getBoundingClientRect();
//       const paddingX = 22;
//       const paddingY = 10;
//       setSpotlight({
//         top: rect.top + window.scrollY - paddingY,
//         left: rect.left + window.scrollX - paddingX,
//         width: rect.width + (paddingX * 2),
//         height: rect.height + (paddingY * 2)
//       });
//       setSpotlightReady(true);
//     }
//   }, [activeField, isFinished, mounted]);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   useEffect(() => {
//     if (!mounted) return;

//     // Multiple attempts to ensure the spotlight catches the element after all transitions/layout
//     const attempts = [0, 100, 300, 800, 1500];
//     const timers = attempts.map(delay => setTimeout(updateSpotlight, delay));

//     window.addEventListener('scroll', updateSpotlight, { passive: true });
//     window.addEventListener('resize', updateSpotlight);

//     // Slight delay for the very first speak call to ensure speechSynthesis is ready
//     let speakTimer;
//     if (!isFinished) {
//       if (guideIndex === 0) {
//         speakTimer = setTimeout(() => speak(activeField.question), 1000);
//       } else {
//         speak(activeField.question);
//       }
//     }

//     return () => {
//       timers.forEach(clearTimeout);
//       if (speakTimer) clearTimeout(speakTimer);
//       window.removeEventListener('scroll', updateSpotlight);
//       window.removeEventListener('resize', updateSpotlight);
//     };
//   }, [guideIndex, activeField, speak, isFinished, updateSpotlight, mounted]);

//   const handleNextGuide = useCallback(() => {
//     const value = formData[activeField.id];

//     // Error Handling
//     if (!activeField.optional && !value) {
//       const errorMsg = `${activeField.id.replace('_', ' ')} is required`;
//       setErrors({ [activeField.id]: errorMsg });
//       toast.error(errorMsg);
//       speak(`Please fill the ${activeField.id.replace('_', ' ')} field to continue.`);
//       return;
//     }

//     // Clear errors if field is filled
//     setErrors({});

//     if (guideIndex < ONBOARDING_SEQUENCE.length - 1) {
//       const nextField = ONBOARDING_SEQUENCE[guideIndex + 1];
//       if (nextField.step !== currentStep) setCurrentStep(nextField.step);
//       setGuideIndex(guideIndex + 1);
//     } else {
//       setIsFinished(true);
//       toast.success("All fields ready! You can now create your profile.");
//     }
//   }, [activeField, formData, guideIndex, currentStep, speak]);

//   const handlePrevGuide = () => {
//     if (guideIndex > 0) {
//       const prevField = ONBOARDING_SEQUENCE[guideIndex - 1];
//       if (prevField.step !== currentStep) setCurrentStep(prevField.step);
//       setGuideIndex(guideIndex - 1);
//       setErrors({});
//       if (isFinished) setIsFinished(false);
//     }
//   };

//   // Gradient style from your request
//   const primaryGradient = "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-200/50";

//   return (
//     <div className="min-h-screen bg-slate-50 relative pb-20 overflow-x-hidden">

//       {!isFinished && mounted && (
//         <div className={`transition-opacity duration-300 ${spotlightReady ? 'opacity-100' : 'opacity-0'}`}>
//           <div className="fixed inset-0 z-[100] pointer-events-none bg-black/45 backdrop-blur-[0.5px] transition-all duration-100"
//             style={{
//               clipPath: `path('M 0 0 h ${window.innerWidth} v ${window.innerHeight} h -${window.innerWidth} Z M ${spotlight.left} ${spotlight.top - window.scrollY} a 12 12 0 0 0 -12 12 v ${spotlight.height - 24} a 12 12 0 0 0 12 12 h ${spotlight.width - 24} a 12 12 0 0 0 12 -12 v -${spotlight.height - 24} a 12 12 0 0 0 -12 -12 z')`,
//               fillRule: 'evenodd'
//             }}
//           />

//           <div className="fixed z-[120] transition-all duration-100 px-6 py-4 bg-white shadow-2xl rounded-2xl flex flex-col gap-3 min-w-[340px] border border-gray-100"
//             style={{
//               top: (spotlight.top - window.scrollY) - 140,
//               left: Math.max(20, spotlight.left)
//             }}>
//             <p className="text-[#1A1C1E] text-base font-bold leading-tight">{activeField.question}</p>
//             <div className="flex items-center justify-between mt-1">
//               <div className="text-gray-400 font-bold tracking-tighter text-sm">
//                 <span className="text-gray-900">{guideIndex + 1}</span>
//                 <span className="opacity-30">/{ONBOARDING_SEQUENCE.length}</span>
//               </div>
//               <div className="flex gap-2">
//                 {guideIndex > 0 && (
//                   <button onClick={handlePrevGuide} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full font-bold text-xs hover:bg-gray-200 transition-all">Back</button>
//                 )}
//                 <button onClick={handleNextGuide} className={`text-white px-8 py-2 rounded-full font-bold text-sm shadow-md hover:scale-105 active:scale-95 transition-all ${primaryGradient}`}>Next</button>
//               </div>
//             </div>
//             <div className="absolute -bottom-2 left-8 w-4 h-4 bg-white rotate-45 border-r border-b border-gray-100" />
//           </div>
//         </div>
//       )}

//       <div className="relative z-10 flex flex-col items-center p-4 pt-16">
//         <Card className="w-full max-w-5xl shadow-2xl border-0 bg-white rounded-3xl overflow-hidden">
//           <CardHeader className="text-center pb-8 pt-12 px-8 bg-slate-50/50 border-b">
//             <div className="mb-4 flex justify-center">
//               <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg ${primaryGradient}`}>
//                 <User className="w-8 h-8 text-white" />
//               </div>
//             </div>
//             <CardTitle className="text-3xl font-bold text-[#1A1C1E]">Complete Your Profile</CardTitle>
//             <CardDescription className="text-gray-500 mt-2 text-sm font-medium">Please provide your information to complete your registration.</CardDescription>
//           </CardHeader>

//           <CardContent className="p-10">
//             {/* Step Indicators with your Gradient */}
//             <div className="mb-14 flex justify-between">
//               {STEPS_CONFIG.map((step) => (
//                 <div key={step.id} className="flex flex-col items-center flex-1">
//                   <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${currentStep >= step.id ? `${primaryGradient} border-transparent text-white` : 'bg-white text-gray-300'}`}>
//                     {currentStep > step.id ? <CheckCircle2 size={20} /> : <step.icon size={18} />}
//                   </div>
//                   <span className={`text-[10px] font-bold mt-2 uppercase tracking-tighter ${currentStep >= step.id ? 'text-blue-600' : 'text-gray-400'}`}>{step.title}</span>
//                 </div>
//               ))}
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
//               {ONBOARDING_SEQUENCE.filter(f => f.step === currentStep).map((field) => {
//                 const isActive = activeField.id === field.id && !isFinished;
//                 const hasError = errors[field.id];

//                 return (
//                   <div key={field.id} id={`container-${field.id}`}
//                     className={`flex flex-col gap-2 transition-all duration-300 relative 
//                     ${isFinished ? 'opacity-100 z-10' : isActive ? 'z-[110] opacity-100 scale-[1.02]' : 'opacity-10 pointer-events-none'}`}>

//                     <Label className={`font-bold text-[11px] uppercase tracking-widest px-1 transition-colors ${hasError ? 'text-red-500' : 'text-gray-400'}`}>
//                       {field.id.replace('_', ' ')} {field.optional ? "(optional)" : "*"}
//                     </Label>

//                     {["gender", "marital_status", "municipality", "barangay"].includes(field.id) ? (
//                       <Select onValueChange={(v) => { setFormData({ ...formData, [field.id]: v }); setErrors({}); }} value={formData[field.id]}>
//                         <SelectTrigger className={`h-12 border-gray-200 bg-white font-semibold shadow-sm rounded-xl transition-all ${hasError ? 'border-red-500 ring-1 ring-red-100' : 'focus:border-blue-600'}`}>
//                           <SelectValue placeholder={`Select ${field.id.replace('_', ' ')}`} />
//                         </SelectTrigger>
//                         <SelectContent className="z-[300]">
//                           {field.id === "gender" && <><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem></>}
//                           {field.id === "marital_status" && <><SelectItem value="Single">Single</SelectItem><SelectItem value="Married">Married</SelectItem></>}
//                           {field.id === "municipality" && GetAllMunicipalities.map(m => <SelectItem key={m.name} value={m.name}>{m.name}</SelectItem>)}
//                           {field.id === "barangay" && barangayOptions.map(b => <SelectItem key={b.name} value={b.name}>{b.name}</SelectItem>)}
//                         </SelectContent>
//                       </Select>
//                     ) : (
//                       <Input
//                         type={field.id === "date_of_birth" ? "date" : "text"}
//                         value={formData[field.id]}
//                         onChange={(e) => { setFormData({ ...formData, [field.id]: e.target.value }); setErrors({}); }}
//                         onKeyDown={(e) => e.key === "Enter" && handleNextGuide()}
//                         className={`h-12 border-gray-200 bg-white font-semibold shadow-sm rounded-xl transition-all ${hasError ? 'border-red-500 ring-1 ring-red-100 focus:border-red-500' : 'focus:border-blue-600'}`}
//                         placeholder={`Enter your ${field.id.replace('_', ' ')}`}
//                         autoComplete="off"
//                       />
//                     )}

//                     {/* Error Message UI */}
//                     {hasError && (
//                       <div className="flex items-center gap-1 mt-1 px-1 text-red-500 animate-in fade-in slide-in-from-top-1">
//                         <AlertCircle size={12} />
//                         <span className="text-[10px] font-bold italic">{hasError}</span>
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>

//             <div className={`mt-16 pt-8 border-t flex items-center justify-between transition-opacity duration-500 ${isFinished ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
//               <Button variant="outline" className="rounded-xl px-6 h-12" onClick={() => { setIsFinished(false); setGuideIndex(ONBOARDING_SEQUENCE.length - 1); }}>
//                 <ChevronLeft className="w-4 h-4 mr-2" /> Back to Edit
//               </Button>
//               <Button className={`rounded-xl px-10 h-12 text-white font-bold shadow-lg transition-all hover:scale-105 active:scale-95 ${primaryGradient}`}>
//                 Create Profile <ChevronRight className="w-4 h-4 ml-2" />
//               </Button>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { User, Calendar, Briefcase, CheckCircle2, ChevronLeft, ChevronRight, AlertCircle, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import {
  GetAllMunicipalities,
  BarangayCityofMati,
  BarangayMunicipalityofBanaybanay,
  BarangayMunicipalityofLupon,
  BarangayMunicipalityofSanIsidro,
  BarangayMunicipalityofGovernorGeneroso,
} from "@/lib/constants/municipalities";

// --- Translations Mapping ---
const TRANSLATIONS = {
  English: {
    title: "Complete Your Profile",
    description: "Please provide your information to complete your registration.",
    steps: ["Personal Details", "Personal Information", "Address & Contact"],
    labels: {
      first_name: "First Name", middle_name: "Middle Name", last_name: "Last Name", suffix: "Suffix",
      date_of_birth: "Date of Birth", gender: "Gender", marital_status: "Marital Status",
      religion: "Religion", occupation: "Occupation", phone_number: "Phone Number",
      municipality: "Municipality", barangay: "Barangay", precinct_number: "Precinct Number",
      designation: "Designation", address: "Home Address", optional: "(optional)"
    },
    questions: {
      first_name: "Please enter your first name",
      middle_name: "What is your middle name?",
      last_name: "Enter your last name",
      suffix: "Any suffix like Jr. or Sr.?",
      date_of_birth: "When is your birthday?",
      gender: "Select your gender",
      marital_status: "What's your marital status?",
      religion: "What is your religion?",
      occupation: "What is your occupation?",
      phone_number: "Enter your 11-digit phone number (starts with 09)",
      municipality: "Select your municipality",
      barangay: "Select your barangay",
      precinct_number: "Enter your precinct number (optional)",
      designation: "Enter your designation (optional)",
      address: "Enter your complete home address",
    },
    ui: { back: "Back", next: "Next", create: "Create Profile", edit: "Back to Edit", required: "is required", fill: "Please fill the field to continue." }
  },
  Filipino: {
    title: "Kumpletuhin ang Iyong Profile",
    description: "Mangyaring ibigay ang iyong impormasyon upang makumpleto ang pagpaparehistro.",
    steps: ["Personal na Detalye", "Personal na Impormasyon", "Address at Contact"],
    labels: {
      first_name: "Pangalan", middle_name: "Gitnang Pangalan", last_name: "Apelyido", suffix: "Suffix",
      date_of_birth: "Araw ng Kapanganakan", gender: "Kasarian", marital_status: "Katayuang Sibil",
      religion: "Relihiyon", occupation: "Trabaho", phone_number: "Numero ng Telepono",
      municipality: "Munisipalidad", barangay: "Barangay", precinct_number: "Numero ng Precinto",
      designation: "Designasyon", address: "Tirahan", optional: "(opsyonal)"
    },
    questions: {
      first_name: "Mangyaring ilagay ang iyong unang pangalan",
      middle_name: "Ano ang iyong gitnang pangalan?",
      last_name: "Ilagay ang iyong apelyido",
      suffix: "Mayroon ka bang suffix tulad ng Jr. o Sr.?",
      date_of_birth: "Kailan ang iyong kaarawan?",
      gender: "Pumili ng iyong kasarian",
      marital_status: "Ano ang iyong katayuang sibil?",
      religion: "Ano ang iyong relihiyon?",
      occupation: "Ano ang iyong trabaho?",
      phone_number: "Ilagay ang iyong 11-digit na numero ng telepono",
      municipality: "Pumili ng iyong munisipalidad",
      barangay: "Pumili ng iyong barangay",
      precinct_number: "Ilagay ang numero ng iyong precinto (opsyonal)",
      designation: "Ilagay ang iyong designasyon (opsyonal)",
      address: "Ilagay ang iyong kumpletong address ng bahay",
    },
    ui: { back: "Bumalik", next: "Susunod", create: "Lumikha ng Profile", edit: "Bumalik sa Pag-edit", required: "ay kailangan", fill: "Mangyaring punan ang field para magpatuloy." }
  },
  Cebuano: {
    title: "Kompletuhon ang Imong Profile",
    description: "Palihug ihatag ang imong impormasyon aron makompleto ang pagparehistro.",
    steps: ["Personal nga Detalye", "Personal nga Impormasyon", "Address ug Contact"],
    labels: {
      first_name: "Unang Pangalan", middle_name: "Tunga nga Pangalan", last_name: "Apelyido", suffix: "Suffix",
      date_of_birth: "Adlaw nga Natawhan", gender: "Kasarian", marital_status: "Status sa Pagpuyo",
      religion: "Relihiyon", occupation: "Trabaho", phone_number: "Numero sa Telepono",
      municipality: "Munisipyo", barangay: "Barangay", precinct_number: "Numero sa Precinto",
      designation: "Designasyon", address: "Address sa Balay", optional: "(opsyonal)"
    },
    questions: {
      first_name: "Palihug isulod ang imong unang pangalan",
      middle_name: "Unsa ang imong tunga nga pangalan?",
      last_name: "Isulod ang imong apelyido",
      suffix: "Naa ba kay suffix sama sa Jr. o Sr.?",
      date_of_birth: "Kanus-a ang imong adlaw nga natawhan?",
      gender: "Pilia ang imong kasarian",
      marital_status: "Unsa ang imong status sa pagpuyo?",
      religion: "Unsa ang imong relihiyon?",
      occupation: "Unsa ang imong trabaho?",
      phone_number: "Isulod ang imong 11-digit nga numero sa telepono",
      municipality: "Pilia ang imong munisipyo",
      barangay: "Pilia ang imong barangay",
      precinct_number: "Isulod ang numero sa imong precinto (opsyonal)",
      designation: "Isulod ang imong designasyon (opsyonal)",
      address: "Isulod ang imong kompleto nga address sa balay",
    },
    ui: { back: "Balik", next: "Sunod", create: "Paghimo og Profile", edit: "Balik sa Pag-edit", required: "gikinahanglan", fill: "Palihug sulati ang field aron magpadayon." }
  }
};

const ONBOARDING_SEQUENCE = [
  { id: "first_name", step: 1, optional: false },
  { id: "middle_name", step: 1, optional: true },
  { id: "last_name", step: 1, optional: false },
  { id: "suffix", step: 1, optional: true },
  { id: "date_of_birth", step: 1, optional: false },
  { id: "gender", step: 1, optional: false },
  { id: "marital_status", step: 1, optional: false },
  { id: "religion", step: 2, optional: false },
  { id: "occupation", step: 2, optional: false },
  { id: "phone_number", step: 2, optional: false },
  { id: "municipality", step: 3, optional: false },
  { id: "barangay", step: 3, optional: false },
  { id: "precinct_number", step: 3, optional: true },
  { id: "designation", step: 3, optional: true },
  { id: "address", step: 3, optional: false },
];

export default function CreateProfilePage() {
  const [language, setLanguage] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [guideIndex, setGuideIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [spotlightReady, setSpotlightReady] = useState(false);
  const [errors, setErrors] = useState({});
  const [spotlight, setSpotlight] = useState({ top: 0, left: 0, width: 0, height: 0 });
  const [formData, setFormData] = useState({
    first_name: "", middle_name: "", last_name: "", suffix: "",
    date_of_birth: "", gender: "", marital_status: "",
    religion: "", occupation: "", phone_number: "", municipality: "",
    barangay: "", precinct_number: "", designation: "", address: "",
  });

  // Use a fallback to prevent "null" errors
  const t = useMemo(() => (language ? TRANSLATIONS[language] : TRANSLATIONS["English"]), [language]);

  const activeField = ONBOARDING_SEQUENCE[guideIndex];

  const barangayOptions = useMemo(() => {
    switch (formData.municipality) {
      case "City of Mati": return BarangayCityofMati;
      case "Municipality of Banaybanay": return BarangayMunicipalityofBanaybanay;
      case "Municipality of Lupon": return BarangayMunicipalityofLupon;
      case "Municipality of San Isidro": return BarangayMunicipalityofSanIsidro;
      case "Municipality of Governor Generoso": return BarangayMunicipalityofGovernorGeneroso;
      default: return [];
    }
  }, [formData.municipality]);

 const speak = useCallback((text) => {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    const synth = window.speechSynthesis;

    // Stop previous speech
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Get all available voices
    const voices = synth.getVoices();

    // Try to find a more natural voice
    let selectedVoice =
      voices.find(v => v.name.includes("Google") && v.lang.includes("en")) ||
      voices.find(v => v.name.includes("Microsoft") && v.lang.includes("en")) ||
      voices.find(v => v.lang === "en-US") ||
      voices[0];

    // Language handling
    if (language === "Filipino") {
      selectedVoice =
        voices.find(v => v.lang.includes("fil")) ||
        voices.find(v => v.lang.includes("en")) ||
        selectedVoice;
      utterance.lang = "fil-PH";
    } else if (language === "Cebuano") {
      utterance.lang = "en-US"; // Cebuano voices limited → fallback
    } else {
      utterance.lang = "en-US";
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    // 🔥 Human-like tuning
    utterance.rate = 0.9;   // slower = more natural
    utterance.pitch = 1;    // natural pitch
    utterance.volume = 1;

    synth.speak(utterance);
  }
}, [language]);

  const updateSpotlight = useCallback(() => {
    if (isFinished || !mounted || !language) return;
    const el = document.getElementById(`container-${activeField.id}`);
    if (el) {
      const rect = el.getBoundingClientRect();
      const paddingX = 22;
      const paddingY = 10;
      setSpotlight({
        top: rect.top + window.scrollY - paddingY,
        left: rect.left + window.scrollX - paddingX,
        width: rect.width + (paddingX * 2),
        height: rect.height + (paddingY * 2)
      });
      setSpotlightReady(true);
    }
  }, [activeField, isFinished, mounted, language]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.getVoices();

    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }
}, []);

  useEffect(() => {
    if (!mounted || !language) return;

    const attempts = [0, 100, 300, 800, 1500];
    const timers = attempts.map(delay => setTimeout(updateSpotlight, delay));

    window.addEventListener('scroll', updateSpotlight, { passive: true });
    window.addEventListener('resize', updateSpotlight);

    let speakTimer;
    if (!isFinished && t) {
      const questionText = t.questions[activeField.id];
      if (guideIndex === 0) {
        speakTimer = setTimeout(() => speak(questionText), 1000);
      } else {
        speak(questionText);
      }
    }

    return () => {
      timers.forEach(clearTimeout);
      if (speakTimer) clearTimeout(speakTimer);
      window.removeEventListener('scroll', updateSpotlight);
      window.removeEventListener('resize', updateSpotlight);
    };
  }, [guideIndex, activeField, speak, isFinished, updateSpotlight, mounted, language, t]);

  const handleNextGuide = useCallback(() => {
    const value = formData[activeField.id];

    if (!activeField.optional && !value) {
      const fieldLabel = t.labels[activeField.id];
      const errorMsg = `${fieldLabel} ${t.ui.required}`;
      setErrors({ [activeField.id]: errorMsg });
      toast.error(errorMsg);
      speak(`${t.ui.fill} ${fieldLabel}`);
      return;
    }

    setErrors({});

    if (guideIndex < ONBOARDING_SEQUENCE.length - 1) {
      const nextField = ONBOARDING_SEQUENCE[guideIndex + 1];
      if (nextField.step !== currentStep) setCurrentStep(nextField.step);
      setGuideIndex(guideIndex + 1);
    } else {
      setIsFinished(true);
      toast.success("Profile creation ready!");
    }
  }, [activeField, formData, guideIndex, currentStep, speak, t]);

  const handlePrevGuide = () => {
    if (guideIndex > 0) {
      const prevField = ONBOARDING_SEQUENCE[guideIndex - 1];
      if (prevField.step !== currentStep) setCurrentStep(prevField.step);
      setGuideIndex(guideIndex - 1);
      setErrors({});
      if (isFinished) setIsFinished(false);
    }
  };

  const primaryGradient = "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-200/50";

  // Check mounted first to avoid hydration mismatch
  if (!mounted) return null;

  // Step 0: Language Selection
  if (!language) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl border-0 bg-white rounded-3xl overflow-hidden">
          <CardHeader className="text-center pb-8 pt-12 px-8">
            <div className="mb-4 flex justify-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg ${primaryGradient}`}>
                <Languages className="w-8 h-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-[#1A1C1E]">Select Your Language</CardTitle>
            <CardDescription className="text-gray-500 mt-2">Pumili ng wika / Palihug pagpili og pinulongan</CardDescription>
          </CardHeader>
          <CardContent className="p-8 flex flex-col gap-4">
            {["English", "Filipino", "Cebuano"].map((lang) => (
              <Button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`h-14 rounded-2xl text-lg font-bold transition-all hover:scale-[1.02] active:scale-95 ${primaryGradient}`}
              >
                {lang}
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  const STEPS_CONFIG = [
    { id: 1, title: t.steps[0], icon: User },
    { id: 2, title: t.steps[1], icon: Calendar },
    { id: 3, title: t.steps[2], icon: Briefcase },
  ];

  return (
    <div className="min-h-screen bg-slate-50 relative pb-20 overflow-x-hidden">
      {!isFinished && t && (
        <div className={`transition-opacity duration-300 ${spotlightReady ? 'opacity-100' : 'opacity-0'}`}>
          <div className="fixed inset-0 z-[100] pointer-events-none bg-black/45 backdrop-blur-[0.5px] transition-all duration-100"
            style={{
              clipPath: `path('M 0 0 h ${window.innerWidth} v ${window.innerHeight} h -${window.innerWidth} Z M ${spotlight.left} ${spotlight.top - window.scrollY} a 12 12 0 0 0 -12 12 v ${spotlight.height - 24} a 12 12 0 0 0 12 12 h ${spotlight.width - 24} a 12 12 0 0 0 12 -12 v -${spotlight.height - 24} a 12 12 0 0 0 -12 -12 z')`,
              fillRule: 'evenodd'
            }}
          />

          <div className="fixed z-[120] transition-all duration-100 px-6 py-4 bg-white shadow-2xl rounded-2xl flex flex-col gap-3 min-w-[340px] border border-gray-100"
            style={{
              top: (spotlight.top - window.scrollY) - 140,
              left: Math.max(20, spotlight.left)
            }}>
            <p className="text-[#1A1C1E] text-base font-bold leading-tight">{t.questions[activeField.id]}</p>
            <div className="flex items-center justify-between mt-1">
              <div className="text-gray-400 font-bold tracking-tighter text-sm">
                <span className="text-gray-900">{guideIndex + 1}</span>
                <span className="opacity-30">/{ONBOARDING_SEQUENCE.length}</span>
              </div>
              <div className="flex gap-2">
                {guideIndex > 0 && (
                  <button onClick={handlePrevGuide} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full font-bold text-xs hover:bg-gray-200 transition-all">{t.ui.back}</button>
                )}
                <button onClick={handleNextGuide} className={`text-white px-8 py-2 rounded-full font-bold text-sm shadow-md hover:scale-105 active:scale-95 transition-all ${primaryGradient}`}>{t.ui.next}</button>
              </div>
            </div>
            <div className="absolute -bottom-2 left-8 w-4 h-4 bg-white rotate-45 border-r border-b border-gray-100" />
          </div>
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center p-4 pt-16">
        <Card className="w-full max-w-5xl shadow-2xl border-0 bg-white rounded-3xl overflow-hidden">
          <CardHeader className="text-center pb-8 pt-12 px-8 bg-slate-50/50 border-b">
            <div className="mb-4 flex justify-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg ${primaryGradient}`}>
                <User className="w-8 h-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl font-bold text-[#1A1C1E]">{t.title}</CardTitle>
            <CardDescription className="text-gray-500 mt-2 text-sm font-medium">{t.description}</CardDescription>
          </CardHeader>

          <CardContent className="p-10">
            <div className="mb-14 flex justify-between">
              {STEPS_CONFIG.map((step) => (
                <div key={step.id} className="flex flex-col items-center flex-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${currentStep >= step.id ? `${primaryGradient} border-transparent text-white` : 'bg-white text-gray-300'}`}>
                    {currentStep > step.id ? <CheckCircle2 size={20} /> : <step.icon size={18} />}
                  </div>
                  <span className={`text-[10px] font-bold mt-2 uppercase tracking-tighter ${currentStep >= step.id ? 'text-blue-600' : 'text-gray-400'}`}>{step.title}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {ONBOARDING_SEQUENCE.filter(f => f.step === currentStep).map((field) => {
                const isActive = activeField.id === field.id && !isFinished;
                const hasError = errors[field.id];

                return (
                  <div key={field.id} id={`container-${field.id}`}
                    className={`flex flex-col gap-2 transition-all duration-300 relative 
                    ${isFinished ? 'opacity-100 z-10' : isActive ? 'z-[110] opacity-100 scale-[1.02]' : 'opacity-10 pointer-events-none'}`}>

                    <Label className={`font-bold text-[11px] uppercase tracking-widest px-1 transition-colors ${hasError ? 'text-red-500' : 'text-gray-400'}`}>
                      {t.labels[field.id]} {field.optional ? t.labels.optional : "*"}
                    </Label>

                    {["gender", "marital_status", "municipality", "barangay"].includes(field.id) ? (
                      <Select onValueChange={(v) => { setFormData({ ...formData, [field.id]: v }); setErrors({}); }} value={formData[field.id]}>
                        <SelectTrigger className={`h-12 border-gray-200 bg-white font-semibold shadow-sm rounded-xl transition-all ${hasError ? 'border-red-500 ring-1 ring-red-100' : 'focus:border-blue-600'}`}>
                          <SelectValue placeholder={`${language === "English" ? "Select" : "Pumili"} ${t.labels[field.id]}`} />
                        </SelectTrigger>
                        <SelectContent className="z-[300]">
                          {field.id === "gender" && <><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem></>}
                          {field.id === "marital_status" && <><SelectItem value="Single">Single</SelectItem><SelectItem value="Married">Married</SelectItem></>}
                          {field.id === "municipality" && GetAllMunicipalities.map(m => <SelectItem key={m.name} value={m.name}>{m.name}</SelectItem>)}
                          {field.id === "barangay" && barangayOptions.map(b => <SelectItem key={b.name} value={b.name}>{b.name}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    ) : (
                      <Input
                        type={field.id === "date_of_birth" ? "date" : "text"}
                        value={formData[field.id]}
                        onChange={(e) => { setFormData({ ...formData, [field.id]: e.target.value }); setErrors({}); }}
                        onKeyDown={(e) => e.key === "Enter" && handleNextGuide()}
                        className={`h-12 border-gray-200 bg-white font-semibold shadow-sm rounded-xl transition-all ${hasError ? 'border-red-500 ring-1 ring-red-100 focus:border-red-500' : 'focus:border-blue-600'}`}
                        placeholder={`${language === "English" ? "Enter" : "Ilagay"} ${t.labels[field.id]}`}
                        autoComplete="off"
                      />
                    )}

                    {hasError && (
                      <div className="flex items-center gap-1 mt-1 px-1 text-red-500 animate-in fade-in slide-in-from-top-1">
                        <AlertCircle size={12} />
                        <span className="text-[10px] font-bold italic">{hasError}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className={`mt-16 pt-8 border-t flex items-center justify-between transition-opacity duration-500 ${isFinished ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
              <Button variant="outline" className="rounded-xl px-6 h-12" onClick={() => { setIsFinished(false); setGuideIndex(ONBOARDING_SEQUENCE.length - 1); }}>
                <ChevronLeft className="w-4 h-4 mr-2" /> {t.ui.edit}
              </Button>
              <Button className={`rounded-xl px-10 h-12 text-white font-bold shadow-lg transition-all hover:scale-105 active:scale-95 ${primaryGradient}`}>
                {t.ui.create} <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}