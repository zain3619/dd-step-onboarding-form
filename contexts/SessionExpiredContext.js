'use client';

import { createContext, useContext, useState, useCallback } from 'react';
import SessionExpiredModal from '@/components/SessionExpiredModal';

const SessionExpiredContext = createContext(null);

export function SessionExpiredProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const showSessionExpired = useCallback(() => {
    setIsOpen(true);
  }, []);

  const hideSessionExpired = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <SessionExpiredContext.Provider value={{ showSessionExpired, hideSessionExpired }}>
      {children}
      <SessionExpiredModal open={isOpen} onOpenChange={setIsOpen} />
    </SessionExpiredContext.Provider>
  );
}

export function useSessionExpired() {
  const context = useContext(SessionExpiredContext);
  if (!context) {
    throw new Error('useSessionExpired must be used within SessionExpiredProvider');
  }
  return context;
}

