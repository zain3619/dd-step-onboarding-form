'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowLeft, User, Mail, Phone, MapPin, Edit, Save, X, Loader2, Calendar, Home, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import ProfilePictureUpload from '@/components/ProfilePictureUpload';
import {
  GetAllMunicipalities,
  BarangayMunicipalityofBanaybanay,
  BarangayMunicipalityofLupon,
  BarangayMunicipalityofSanIsidro,
  BarangayMunicipalityofGovernorGeneroso,
  BarangayCityofMati,
} from '@/lib/constants/municipalities';
import { t } from '@/lib/translations';
import { useUserStore } from '@/lib/store';
import { SearchableSelect } from '@/components/ui/searchable-select';
import { useSession, signOut, signIn } from 'next-auth/react';


export default function ProfilePage() {
      const { data: session, update } = useSession();
      const { setProfile } = useUserStore();
  const router = useRouter();
  
  const STEPS = [
    { id: 1, title: t('personalDetails'), icon: User },
    { id: 2, title: t('personalInformation'), icon: Calendar },
    { id: 3, title: t('addressAndContact'), icon: Home },
  ];
  const [isEditing, setIsEditing] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({});
  const [profilePictureUrl, setProfilePictureUrl] = useState(null);
  const [profilePicturePreview, setProfilePicturePreview] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [availableBarangays, setAvailableBarangays] = useState([]);
  const [fieldErrors, setFieldErrors] = useState({});
  const userData = useUserStore();
  // Get display name from profile or user data
  const displayName = userData.profile?.full_name ;
  const userEmail = userData.profile?.user_email ;
const profile  = userData.profile;
  // Helper functions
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

  const calculateAge = (dateOfBirth) => {
    if (!dateOfBirth) return "";
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    if (isNaN(birthDate.getTime())) return "";
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age.toString();
  };

  useEffect(() => {
    if (profile) {
      const formattedData = {
        // Personal Details
        first_name: profile.first_name || '',
        middle_name: profile.middle_name || '',
        last_name: profile.last_name || '',
        suffix: profile.suffix || '',
        date_of_birth: profile.date_of_birth || '',
        age: calculateAge(profile.date_of_birth) || profile.age || '',
        gender: profile.gender || '',
        marital_status: profile.marital_status || '',
        religion: profile.religion || '',
        // Contact & Address
        phone_number: profile.phone_number || '',
        user_email: profile.user_email ,
        address: profile.address || '',
        municipality: profile.municipality || '',
        barangay: profile.barangay || '',
        precinct_number: profile.precinct_number || '',
        designation: profile.designation || ''
      };
      
      // Set profile picture preview if exists
      if (profile.picture) {
        setProfilePicturePreview(profile.picture);
        setProfilePictureUrl(profile.picture);
      };
      setFormData(formattedData);
      
      // Set available barangays based on municipality
      if (formattedData.municipality) {
        setAvailableBarangays(getBarangaysByMunicipality(formattedData.municipality));
      }
    }
  }, [session,userData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleProfilePictureChange = (fileUrl, previewUrl) => {
    setProfilePictureUrl(fileUrl);
    setProfilePicturePreview(previewUrl);
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    
    // Validate all steps before saving
    let allErrors = {};
    for (let step = 1; step <= STEPS.length; step++) {
      const stepErrors = validateStep(step);
      allErrors = { ...allErrors, ...stepErrors };
    }
    
    setFieldErrors(allErrors);
    
    if (Object.keys(allErrors).length > 0) {
      setError('Please fill in all required fields before saving');
      setSaving(false);
      return;
    }
    
    try {
      // Prepare JSON data with profile picture URL
      const profileDataToSend = {
        ...formData
      };
      
      // Add profile picture URL if selected
      if (profilePictureUrl) {
        profileDataToSend.picture = profilePictureUrl;
      }
console.log("profileDataToSend",profileDataToSend);


      const response = await fetch('/api/update-profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileDataToSend),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        setIsEditing(false);
        
        const savedPictureUrl = profilePictureUrl;
        
        setProfilePictureUrl(null);
        if (savedPictureUrl) {
          setProfilePicturePreview(savedPictureUrl);
        }
        
        // Update the user store with the new profile data
        console.log('Updating profile in localStorage:', data.profile);
        if (data.success && data.profile) {
          
          // First update the profile separately to ensure it's properly updated
          useUserStore.getState().setProfile(data.profile);
          
          // Create updated user object with the new profile data
          const updatedUser = {
            ...session.user,
            hasProfile: true,
            profile: data.profile
          };
          
          // Then update the user store with the complete user data
          useUserStore.getState().setUser(updatedUser);
          
          // Force localStorage update by accessing the store state
          const currentState = useUserStore.getState();
          console.log('Updated store state:', { 
            hasProfile: currentState.hasProfile, 
            profile: currentState.profile 
          });
          
          // Set a cookie to indicate profile update success
          document.cookie = `hasProfile=true; path=/; max-age=${60*60*24*30}`; // 30 days
          
          // Call the setup-frappe-cookies API to ensure all cookies are properly set
          await fetch("/api/setup-frappe-cookies", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              sid: session.user.sid,
              hasProfile: true,
              profileData: data.profile
            }),
          });
          
          // Update NextAuth session with new profile to keep session.user in sync
          await update({
            user: {
              ...session.user,
              hasProfile: true,
              profile: data.profile,
            }
          });
          
          // Session updated; store and cookies already reflect the latest profile
        }
        
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError(data.details || data.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Failed to update profile:', error);
      setError('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const validateStep = (step) => {
    const errors = {};
    
    if (step === 1) {
      if (!formData.first_name?.trim()) errors.first_name = t('firstNameRequired');
      if (!formData.last_name?.trim()) errors.last_name = t('lastNameRequired');
      if (!formData.date_of_birth) errors.date_of_birth = t('dateOfBirthRequired');
      if (!formData.gender) errors.gender = t('genderRequired');
    }
    
    if (step === 2) {
      if (!formData.marital_status) errors.marital_status = t('maritalStatusRequired');
      if (!formData.religion?.trim()) errors.religion = t('religionRequired');
    }
    
    if (step === 3) {
      if (!formData.municipality) errors.municipality = t('municipalityRequired');
      if (!formData.barangay) errors.barangay = t('barangayRequired');
      if (!formData.address?.trim()) errors.address = t('addressRequired');
      if (!formData.phone_number?.trim()) errors.phone_number = t('phoneNumberRequired');
    }
    
    return errors;
  };

  const handleNext = () => {
    const stepErrors = validateStep(currentStep);
    setFieldErrors(stepErrors);
    
    if (Object.keys(stepErrors).length > 0) {
      setError(t('pleaseFillAllRequiredFields'));
      return;
    }
    
    setError(null);
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setCurrentStep(1);
    setError(null);
    setFieldErrors({});
    if (profile) {
      const formattedData = {
        first_name: profile.first_name || '',
        middle_name: profile.middle_name || '',
        last_name: profile.last_name || '',
        suffix: profile.suffix || '',
        date_of_birth: profile.date_of_birth || '',
        age: profile.age || calculateAge(profile.date_of_birth),
        gender: profile.gender || '',
        marital_status: profile.marital_status || '',
        religion: profile.religion || '',
        phone_number: profile.phone_number || '',
        user_email: profile.user_email || user?.email || '',
        address: profile.address || '',
        municipality: profile.municipality || '',
        barangay: profile.barangay || '',
        precinct_number: profile.precinct_number || '',
        designation: profile.designation || ''
      };
      setFormData(formattedData);
    }
  };

//   if (userLoading) {
//     return (
//       <div className="container mx-auto px-4 py-8">
//         <Card>
//           <CardContent className="flex flex-col items-center justify-center py-12">
//             <Loader2 className="h-8 w-8 animate-spin mb-4" />
//             <p className="text-gray-600">{t('loadingProfile')}</p>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

//   if (userError) {
//     return (
//       <div className="container mx-auto px-4 py-8">
//         <Card>
//           <CardContent className="flex flex-col items-center justify-center py-12">
//             <User className="h-12 w-12 text-red-400 mb-4" />
//             <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('profileError')}</h3>
//             <p className="text-gray-600 text-center mb-4">{t('failedToLoadUserProfile')}</p>
//             <Link href="/dashboard">
//               <Button variant="outline">
//                 <ArrowLeft className="mr-2 h-4 w-4" />
//                 {t('backToDashboard')}
//               </Button>
//             </Link>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

  return (
    <div className="container mx-auto px-2 py-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          {/* <Link href="/dashboard">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </Link> */}
          <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('profile')}</h1>
          <p className="text-gray-600">{t('manageAccountInformation')}</p>
        </div>
        </div>
        
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)}>
            <Edit className="mr-2 h-4 w-4" />
            {t('editProfile')}
          </Button>
        ) : (
          <div className="flex space-x-2">
            <Button onClick={handleCancel} variant="outline" disabled={saving}>
              <X className="mr-2 h-4 w-4" />
              {t('cancel')}
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              {saving ? t('saving') : t('saveChanges')}
            </Button>
          </div>
        )}
      </div>

      {/* Success Message */}
      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-green-800">
                {t('profileUpdatedSuccessfully')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-red-800">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Profile Information */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="mr-2 h-5 w-5" />
                {isEditing ? `${t('step')} ${currentStep}: ${STEPS[currentStep - 1]?.title}` : t('personalInformation')}
              </CardTitle>
              <CardDescription>
                {isEditing ? t('updateProfileInformation') : t('basicProfileInformation')}
              </CardDescription>
              {isEditing && (
                <div className="mt-4">
                  <Progress value={(currentStep / STEPS.length) * 100} className="mb-2" />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{t('step')} {currentStep} {t('of')} {STEPS.length}</span>
                    <span>{Math.round((currentStep / STEPS.length) * 100)}% {t('complete')}</span>
                  </div>
                </div>
              )}
            </CardHeader>
            <CardContent className="space-y-6">
              {isEditing ? (
                <div className="space-y-6">
                  {/* Step 1: Personal Details */}
                  {currentStep === 1 && (
                    <div className="space-y-4">
                      {/* Profile Picture Upload */}
                      <ProfilePictureUpload
                        currentImage={profilePicturePreview}
                        onImageChange={handleProfilePictureChange}
                        className="mb-6"
                      />
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="first_name">{t('firstName')} *</Label>
                          <Input
                            id="first_name"
                            value={formData.first_name || ''}
                            onChange={(e) => {
                              handleInputChange('first_name', e.target.value);
                              if (fieldErrors.first_name) {
                                setFieldErrors(prev => ({ ...prev, first_name: null }));
                              }
                            }}
                            placeholder={t('enterFirstName')}
                            className={fieldErrors.first_name ? 'border-red-500' : ''}
                          />
                          {fieldErrors.first_name && (
                            <p className="text-sm text-red-500">{fieldErrors.first_name}</p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="middle_name">{t('middleName')}</Label>
                          <Input
                            id="middle_name"
                            value={formData.middle_name || ''}
                            onChange={(e) => handleInputChange('middle_name', e.target.value)}
                            placeholder={t('enterMiddleName')}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="last_name">{t('lastName')} *</Label>
                          <Input
                            id="last_name"
                            value={formData.last_name || ''}
                            onChange={(e) => {
                              handleInputChange('last_name', e.target.value);
                              if (fieldErrors.last_name) {
                                setFieldErrors(prev => ({ ...prev, last_name: null }));
                              }
                            }}
                            placeholder={t('enterLastName')}
                            className={fieldErrors.last_name ? 'border-red-500' : ''}
                          />
                          {fieldErrors.last_name && (
                            <p className="text-sm text-red-500">{fieldErrors.last_name}</p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="suffix">{t('suffix')}</Label>
                            <Input 
                            id="suffix"
                            value={formData.suffix || ''}
                            onChange={(e) => {
                              handleInputChange('suffix', e.target.value);
                              if (fieldErrors.suffix) {
                                setFieldErrors(prev => ({ ...prev, suffix: null }));
                              }
                            }}
                            placeholder={t('enterSuffix')}/>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="date_of_birth">{t('dateOfBirth')} *</Label>
                          <Input
                            id="date_of_birth"
                            type="date"
                            value={formData.date_of_birth || ''}
                            onChange={(e) => {
                              const newDate = e.target.value;
                              handleInputChange('date_of_birth', newDate);
                              handleInputChange('age', calculateAge(newDate));
                              if (fieldErrors.date_of_birth) {
                                setFieldErrors(prev => ({ ...prev, date_of_birth: null }));
                              }
                            }}
                            className={fieldErrors.date_of_birth ? 'border-red-500' : ''}
                          />
                          {fieldErrors.date_of_birth && (
                            <p className="text-sm text-red-500">{fieldErrors.date_of_birth}</p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="age">Age</Label>
                          <Input
                            id="age"
                            value={formData.age || ''}
                            readOnly
                            placeholder="Auto-calculated"
                            className="bg-gray-50"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="gender">{t('gender')} *</Label>
                          <Select value={formData.gender || ''} onValueChange={(value) => {
                            handleInputChange('gender', value);
                            if (fieldErrors.gender) {
                              setFieldErrors(prev => ({ ...prev, gender: null }));
                            }
                          }}>
                            <SelectTrigger className={fieldErrors.gender ? 'border-red-500' : ''}>
                              <SelectValue placeholder={t('selectGender')} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Male">{t('male')}</SelectItem>
                              <SelectItem value="Female">{t('female')}</SelectItem>
                            </SelectContent>
                          </Select>
                          {fieldErrors.gender && (
                            <p className="text-sm text-red-500">{fieldErrors.gender}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Personal Information */}
                  {currentStep === 2 && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="marital_status">{t('maritalStatus')} *</Label>
                          <Select value={formData.marital_status || ''} onValueChange={(value) => {
                            handleInputChange('marital_status', value);
                            if (fieldErrors.marital_status) {
                              setFieldErrors(prev => ({ ...prev, marital_status: null }));
                            }
                          }}>
                            <SelectTrigger className={fieldErrors.marital_status ? 'border-red-500' : ''}>
                              <SelectValue placeholder={t('selectMaritalStatus')} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Single">{t('single')}</SelectItem>
                              <SelectItem value="Married">{t('married')}</SelectItem>
                              <SelectItem value="Divorced">{t('divorced')}</SelectItem>
                              <SelectItem value="Widowed">{t('widowed')}</SelectItem>
                            </SelectContent>
                          </Select>
                          {fieldErrors.marital_status && (
                            <p className="text-sm text-red-500">{fieldErrors.marital_status}</p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="religion">{t('religion')} *</Label>
                          <Input
                            id="religion"
                            value={formData.religion || ''}
                            onChange={(e) => {
                              handleInputChange('religion', e.target.value);
                              if (fieldErrors.religion) {
                                setFieldErrors(prev => ({ ...prev, religion: null }));
                              }
                            }}
                            placeholder={t('enterReligion')}
                            className={fieldErrors.religion ? 'border-red-500' : ''}
                          />
                          {fieldErrors.religion && (
                            <p className="text-sm text-red-500">{fieldErrors.religion}</p>
                          )}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="user_email">Email Address (Read-only)</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="user_email"
                            type="email"
                            value={formData.user_email || ''}
                            readOnly
                            className="pl-10 bg-gray-50"
                          />
                        </div>
                        <p className="text-sm text-gray-500">Email cannot be changed from this form</p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="designation">Designation</Label>
                        <Input
                          id="designation"
                          value={formData.designation || ''}
                          onChange={(e) => handleInputChange('designation', e.target.value)}
                          placeholder="Enter your designation or job title"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 3: Address & Contact */}
                  {currentStep === 3 && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="municipality">{t('municipality')} *</Label>
                          <SearchableSelect
                            options={GetAllMunicipalities?.map(m => ({ value: m.name, label: m.name }))}
                            value={formData.municipality || ''}
                            onValueChange={(value) => {
                              handleInputChange('municipality', value);
                              handleInputChange('barangay', '');
                              setAvailableBarangays(getBarangaysByMunicipality(value));
                              if (fieldErrors.municipality) {
                                setFieldErrors(prev => ({ ...prev, municipality: null }));
                              }
                            }}
                            placeholder={t('selectMunicipality')}
                            className={fieldErrors.municipality ? 'border-red-500' : ''}
                          />
                          {fieldErrors.municipality && (
                            <p className="text-sm text-red-500">{fieldErrors.municipality}</p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="barangay">{t('barangay')} *</Label>
                          <SearchableSelect
                            options={availableBarangays.map(b => ({ value: b.name, label: b.name }))}
                            value={formData.barangay || ''}
                            onValueChange={(value) => {
                              handleInputChange('barangay', value);
                              if (fieldErrors.barangay) {
                                setFieldErrors(prev => ({ ...prev, barangay: null }));
                              }
                            }}
                            placeholder={t('selectBarangay')}
                            disabled={!formData.municipality}
                            className={fieldErrors.barangay ? 'border-red-500' : ''}
                          />
                          {fieldErrors.barangay && (
                            <p className="text-sm text-red-500">{fieldErrors.barangay}</p>
                          )}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="address">{t('completeAddress')} *</Label>
                        <Textarea
                          id="address"
                          value={formData.address || ''}
                          onChange={(e) => {
                            handleInputChange('address', e.target.value);
                            if (fieldErrors.address) {
                              setFieldErrors(prev => ({ ...prev, address: null }));
                            }
                          }}
                          placeholder={t('enterCompleteAddress')}
                          rows={3}
                          className={fieldErrors.address ? 'border-red-500' : ''}
                        />
                        {fieldErrors.address && (
                          <p className="text-sm text-red-500">{fieldErrors.address}</p>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone_number">{t('phoneNumber')} *</Label>
                          <Input
                            id="phone_number"
                            value={formData.phone_number || ''}
                            onChange={(e) => {
                              handleInputChange('phone_number', e.target.value);
                              if (fieldErrors.phone_number) {
                                setFieldErrors(prev => ({ ...prev, phone_number: null }));
                              }
                            }}
                            placeholder={t('enterPhoneNumber')}
                            className={fieldErrors.phone_number ? 'border-red-500' : ''}
                          />
                          {fieldErrors.phone_number && (
                            <p className="text-sm text-red-500">{fieldErrors.phone_number}</p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="precinct_number">{t('precinctNumber')}</Label>
                          <Input
                            id="precinct_number"
                            value={formData.precinct_number || ''}
                            onChange={(e) => handleInputChange('precinct_number', e.target.value)}
                            placeholder={t('enterPrecinctNumber')}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between pt-6 border-t">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handlePrevious}
                      disabled={currentStep === 1 || saving}
                    >
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      {t('previous')}
                    </Button>
                    
                    {currentStep < STEPS.length ? (
                      <Button
                        type="button"
                        onClick={handleNext}
                        disabled={saving}
                      >
                        {t('next')}
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        onClick={handleSave}
                        disabled={saving}
                      >
                        {saving ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            {t('saving')}
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4 mr-2" />
                            {t('saveChanges')}
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              ) : (
                /* Display Mode - Box Layout */
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Full Name Box */}
                    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                      <Label className="text-sm font-medium text-gray-500">{t('fullName')}</Label>
                      <p className="text-gray-900 font-medium mt-1">
                        {[formData.first_name, formData.middle_name, formData.last_name, formData.suffix]
                          .filter(Boolean)
                          .join(' ') || t('notProvided')}
                      </p>
                    </div>
                    {/* Email Box */}
                    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                      <Label className="text-sm font-medium text-gray-500">{t('emailAddress')}</Label>
                      <div className="flex items-center space-x-2 mt-1">
                        <Mail className="h-4 w-4 text-gray-400 flex-shrink-0" />
                        <p className="text-gray-900 break-all">{formData.user_email || t('notProvided')}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Date of Birth Box */}
                    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                      <Label className="text-sm font-medium text-gray-500">{t('dateOfBirth')}</Label>
                      <p className="text-gray-900 mt-1">{formData.date_of_birth || t('notProvided')}</p>
                    </div>
                    {/* Age Box */}
                    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                      <Label className="text-sm font-medium text-gray-500">{t('age')}</Label>
                      <p className="text-gray-900 mt-1">{formData.age || t('notProvided')}</p>
                    </div>
                    {/* Gender Box */}
                    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                      <Label className="text-sm font-medium text-gray-500">{t('gender')}</Label>
                      <p className="text-gray-900 mt-1">{formData.gender || t('notProvided')}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Marital Status Box */}
                    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                      <Label className="text-sm font-medium text-gray-500">{t('maritalStatus')}</Label>
                      <p className="text-gray-900 mt-1">{formData.marital_status || t('notProvided')}</p>
                    </div>
                    {/* Religion Box */}
                    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                      <Label className="text-sm font-medium text-gray-500">{t('religion')}</Label>
                      <p className="text-gray-900 mt-1">{formData.religion || t('notProvided')}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Phone Number Box */}
                    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                      <Label className="text-sm font-medium text-gray-500">{t('phoneNumber')}</Label>
                      <div className="flex items-center space-x-2 mt-1">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <p className="text-gray-900">{formData.phone_number || t('notProvided')}</p>
                      </div>
                    </div>
                    {/* Designation Box - If exists */}
                  {formData.designation && (
                    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                      <Label className="text-sm font-medium text-gray-500">{t('designation')}</Label>
                      <p className="text-gray-900 mt-1">{formData.designation}</p>
                    </div>
                  )}
                  </div>
                  
                  {/* Address Box - Full Width */}
                  <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <Label className="text-sm font-medium text-gray-500">{t('address')}</Label>
                    <div className="flex items-start space-x-2 mt-1">
                      <MapPin className="h-4 w-4 text-gray-400 mt-1" />
                      <div>
                        <p className="text-gray-900">{formData.address || t('notProvided')}</p>
                        {(formData.barangay || formData.municipality) && (
                          <p className="text-sm text-gray-500 mt-1">
                            {[formData.barangay, formData.municipality].filter(Boolean).join(', ')}
                          </p>
                        )}
                        {formData.precinct_number && (
                          <p className="text-sm text-gray-500 mt-1">
                            {t('precinct')}: {formData.precinct_number}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  
                 
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Account Summary */}
        <div className="space-y-6">
          {/* Profile Picture Display */}
          <Card>
            <CardHeader>
              <CardTitle>{t('profilePicture')}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-4">
              <div className="relative">
                {profilePicturePreview || profile?.picture ? (
                  <img 
                    src={"https://portal.digitaldistrict.ph"+profilePicturePreview || "https://portal.digitaldistrict.ph"+profile?.picture} 
                    alt={displayName}
                    className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div className={`w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center border-4 border-gray-200 ${(profilePicturePreview || profile?.picture) ? 'hidden' : ''}`}>
                  <User className="h-12 w-12 text-white" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-gray-900">{displayName}</p>
                <p className="text-xs text-gray-500">{userEmail}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>{t('accountSummary')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{t('accountStatus')}</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  {t('active')}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{t('memberSince')}</span>
                <span className="text-sm font-medium">
                  {profile?.creation ? new Date(profile.creation).toLocaleDateString() : 'N/A'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{t('profileCompletion')}</span>
                <span className="text-sm font-medium">
                  {profile ? '85%' : '0%'}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('quickActions')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/dashboard" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  {t('backToDashboard')}
                </Button>
              </Link>
              <Link href="/dashboard/assistance" className="block">
                <Button variant="outline" className="w-full justify-start">
                  {t('viewMyCases')}
                </Button>
              </Link>
              {/* <Link href="/dashboard/assistance" className="block">
                <Button variant="outline" className="w-full justify-start">
                  {t('createNewCase')}
                </Button>
              </Link> */}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}