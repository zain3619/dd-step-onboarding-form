'use client';

import { useEffect } from 'react';
import { signOut } from 'next-auth/react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';

export default function SessionExpiredModal({ open, onOpenChange }) {
  const { language } = useLanguage();

  const handleLogout = async () => {
    // Clear all custom cookies before signing out
    document.cookie = "profileData=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = "hasProfile=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    
    await signOut({ callbackUrl: "/signin" });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <AlertCircle className="h-12 w-12 text-red-500" />
          </div>
          <DialogTitle className="text-center">
            {t('sessionExpired')}
          </DialogTitle>
          <DialogDescription className="text-center pt-2">
            {t('sessionExpiredMessage')}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-center">
          <Button onClick={handleLogout} className="w-full sm:w-auto">
            {t('logoutAndLogin')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

