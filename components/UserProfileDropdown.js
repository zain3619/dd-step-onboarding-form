'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { signOut, useSession } from 'next-auth/react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { User, Settings, LogOut, ChevronDown, Home, Bell, Globe } from 'lucide-react';
import Link from 'next/link';
import LanguageSelectorDropdown from '@/components/LanguageSelectorDropdown';
import { t } from '@/lib/translations';
import { useUserStore } from '@/lib/store';

export default function UserProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();
  const userData = useUserStore();
  const router = useRouter();


   const handleSignOut = async () => {
    // Clear all custom cookies before signing out
    document.cookie = "profileData=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = "hasProfile=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    
    await signOut({ callbackUrl: "/" })
  }


 

  const handleProfileClick = () => {
    setIsOpen(false);
    router.push('/dashboard/profile');
  };

  const handleBackToHome = () => {
    setIsOpen(false);
    router.push('/');
  };

  // Get display name from profile or user data
  const displayName = userData?.profile?.full_name ;
  const userEmail = userData?.profile?.user_email ;


  const profilePicture = userData?.profile?.picture ;
  const hasProfilePicture = profilePicture && profilePicture.trim() !== '';

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen} className="py-0">
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={`relative w-12 h-12 p-0 rounded-full bg-white border-2 border-gray-600 shadow-sm transition-all duration-200 ${
            isOpen 
              ? 'bg-gray-50 border-gray-300 shadow-md scale-105' 
              : 'hover:bg-gray-50 hover:shadow-md hover:scale-105 hover:border-gray-300'
          }`}
        >
          <div className="relative flex items-center justify-center w-full h-full overflow-hidden">
            {hasProfilePicture ? (
              <img
                src={`https://portal.digitaldistrict.ph${profilePicture}`}
                alt={displayName}
                className="w-full h-full rounded-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <div
              className={`w-full h-full bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center ${
                hasProfilePicture ? 'hidden' : ''
              }`}
            >
              <User className="h-4 w-4 text-white" />
            </div>
          </div>
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-64 p-0" align="end">
        <div className="">
          {/* User Info Header */}
          <div className="px-2.5 py-2 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              {hasProfilePicture ? (
                <img
                  src={`https://portal.digitaldistrict.ph${profilePicture}`}
                  alt={displayName}
                  className="w-14 h-14 rounded-full object-cover border-2 border-blue-500"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              <div
                className={`w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center ${
                  hasProfilePicture ? 'hidden' : ''
                }`}
              >
                <User className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{displayName}</p>
                <p className="text-xs text-gray-500 truncate">{userEmail}</p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="">
            <button
              onClick={handleProfileClick}
              className="w-full flex items-center cursor-pointer gap-2 px-2.5 py-2.5 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <User className="h-4 w-4  text-gray-500" />
              {t('profile')}
            </button>

          

            {/* Language Selector */}
            <div className="px-2.5 py-2 flex flex-1 border-t border-gray-100">
              <LanguageSelectorDropdown className="w-full flex-1" />
            </div>

            <button
              onClick={handleSignOut}
              className="w-full flex items-center cursor-pointer px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100"
            >
              <LogOut className="h-4 w-4 mr-3 text-red-500" />
              {t('signOut')}
            </button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}