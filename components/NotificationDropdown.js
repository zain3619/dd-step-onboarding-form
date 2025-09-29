'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { t } from '@/lib/translations';
import { useUserStore } from '@/lib/store';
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
  // Get display name from profile or user data
  const displayName = userData.profile?.full_name;
  const userEmail = userData.profile?.user_email;
  const profile = userData.profile;
  // Fetch notifications
  const fetchNotifications = async () => {
console.log("Fetch notifications",profile)
    try {
      const response = await fetch('/api/fetch-notification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ clientId: profile?.name }),
      });

      const data = await response.json();
      if (data.success) {
        console.log('Fetched notifications:', data);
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
    const interval = setInterval(fetchNotifications, 120000); // Fetch notifications every 2 minutes

    return () => clearInterval(interval);
  }, [profile]);

  // Removed automatic fetch on dropdown open - notifications are now fetched only via 2-minute interval

  // Handle click outside to close dropdown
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

  // Handle marking notification as read
  const handleNotificationClick = async (notificationId) => {
    console.log('mark-notification-read', notificationId);

    try {
      const response = await fetch('/api/mark-notification-read', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ notificationId }),
      });

      const data = await response.json();
      console.log("mark-notification-read", data);

    
        fetchNotifications();
      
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
       variant="link"
        size="sm"
        className="relative  rounded-full cursor-pointer transition-colors hover:bg-gray-100"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bell className="h-6 w-6 text-gray-600" />

        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </Button>

      {/* Dropdown */}
      {isOpen && (
        <Card
          ref={dropdownRef}
          className="absolute right-0 py-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-80 max-h-100 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 border-b border-gray-100">
            <h3 className="text-base font-semibold text-gray-900">Notifications</h3>
          </div>

          {/* Notifications List */}
          <div className="max-h-80 mt-2 overflow-y-auto">
            {loading ? (
              <div className="p-6 text-center text-gray-500">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p>Loading notifications...</p>
              </div>
            ) : notifications.length === 0 ? (
              <div className="p-6 text-center text-gray-500">
                <Bell className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                <p>No notifications</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.name}
                  className={`px-3 py-2 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${notification.notification_read === 0 ? 'bg-blue-50' : ''
                    }`}
                  onClick={() => handleNotificationClick(notification.name)}
                >
                  <div className="flex items-start  space-x-2">
                    <div className="flex-shrink-0 mt-2">
                      <UserCircle className="h-7 w-7 text-blue-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div onClick={() => handleRowClick(notification?.assistance_id)} className="flex-1 ">
                          <p
                            className={`text-sm font-normal ${notification.notification_read === 0
                                ? 'text-gray-900'
                                : 'text-gray-700'
                              }`}
                          >
                            {notification.title}{' '}

                          </p>
                          <p className="text-sm flex justify-between items-center text-gray-600 mt-1">
                            <span className="line-clamp-1">{notification.message}</span>
                            <span className="text-xs flex whitespace-nowrap text-gray-400">
                              {moment(notification.creation).fromNow().replace(/^in\s|\sago$/g, '')}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      )}
    </div>
  );
};

export default NotificationDropdown;