'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useUserStore } from '@/lib/store';
import { useSessionExpired } from '@/contexts/SessionExpiredContext';
import { Bell, UserCircle } from 'lucide-react';
import moment from 'moment';
import { useRouter } from 'next/navigation';
const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  const router = useRouter();
  const userData = useUserStore();
  const profile = userData.profile;
  const { showSessionExpired } = useSessionExpired();

  const fetchNotifications = async () => {
    try {
      const response = await fetch('/api/fetch-notification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ clientId: profile?.name }),
      });

      const data = await response.json();
      
      // Check for session expiration
      if (data.session_expired || data.sessionExpired) {
        showSessionExpired();
        return;
      }
      
      if (data.success) {
        setNotifications(data.notifications || []);
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 120000);

    return () => clearInterval(interval);
  }, [profile]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNotificationClick = async (notificationId) => {
    try {
      const response = await fetch('/api/mark-notification-read', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ notificationId }),
      });

      const data = await response.json();
      
      // Check for session expiration
      if (data.session_expired || data.sessionExpired) {
        showSessionExpired();
        return;
      }
      
      if (data.success) {
        fetchNotifications();
      }
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const unreadCount = notifications.filter(n => n.notification_read === 0).length;

  const handleRowClick = (caseItem) => {
    router.push(`/dashboard/assistance/cases/${caseItem}`);
  };
  return (
    <div className="relative">
      {/* Notification Button */}
      <Button
        ref={buttonRef}
        variant="ghost"
        size="sm"
        className={`relative w-8 h-8 p-0 rounded-full bg-white border border-gray-200 shadow-sm transition-all duration-200 ${
          isOpen 
            ? 'bg-gray-50 border-gray-300 shadow-md scale-105' 
            : 'hover:bg-gray-50 hover:shadow-md hover:scale-105 hover:border-gray-300'
        }`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Notifications"
      >
        <div className="relative flex items-center justify-center w-full h-full">
          <Bell className={`h-5 w-5 transition-colors duration-200 ${
            isOpen ? 'text-primary' : 'text-gray-600'
          }`} />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg border-2 border-white">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </div>
      </Button>

      {/* Dropdown */}
      {isOpen && (
        <Card
          ref={dropdownRef}
          className="absolute right-0 mt-2 w-96 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full">
                  {unreadCount} new
                </span>
              )}
            </div>
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
            {loading ? (
              <div className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 mb-3">
                  <div className="animate-spin rounded-full h-8 w-8 border-3 border-primary border-t-transparent"></div>
                </div>
                <p className="text-sm text-gray-500">Loading notifications...</p>
              </div>
            ) : notifications.length === 0 ? (
              <div className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                  <Bell className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-sm font-medium text-gray-900 mb-1">No notifications</p>
                <p className="text-xs text-gray-500">You're all caught up!</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {notifications.map((notification) => (
                  <div
                    key={notification.name}
                    className={`group relative px-5 py-4 transition-all duration-200 cursor-pointer ${
                      notification.notification_read === 0
                        ? 'bg-primary/5 hover:bg-primary/10 border-l-4 border-l-primary'
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => handleNotificationClick(notification.name)}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`flex-shrink-0 mt-0.5 p-2 rounded-lg transition-colors ${
                        notification.notification_read === 0
                          ? 'bg-primary/10 text-primary'
                          : 'bg-gray-100 text-gray-400'
                      }`}>
                        <UserCircle className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0" onClick={(e) => {
                        e.stopPropagation();
                        handleRowClick(notification?.assistance_id);
                      }}>
                        <div className="flex items-start justify-between gap-2">
                          <p
                            className={`text-sm font-semibold leading-tight ${
                              notification.notification_read === 0
                                ? 'text-gray-900'
                                : 'text-gray-700'
                            }`}
                          >
                            {notification.title}
                          </p>
                          {notification.notification_read === 0 && (
                            <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-1.5"></div>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2 mb-2 leading-relaxed">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400 font-medium">
                            {moment(notification.creation).format('DD/MM/YYYY HH:mm')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
};

export default NotificationDropdown;