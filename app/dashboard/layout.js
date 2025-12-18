// "use client"

// import { useSession } from "next-auth/react"
// import { useRouter } from "next/navigation"
// import Link from "next/link"

// export default function DashboardLayout({ children }) {
//   const { data: session, status } = useSession()
//   const router = useRouter()

//   if (status === "loading") {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
//           <p className="mt-2 text-muted-foreground">Loading...</p>
//         </div>
//       </div>
//     )
//   }

//   if (status === "unauthenticated") {
//     router.push("/signin")
//     return null
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <header className="bg-white shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center py-6">
//             <div className="flex items-center">
//               <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
//             </div>
//             <div className="flex items-center space-x-4">
//               <nav className="flex space-x-4 mr-4">
//                 <Link href="/dashboard" className="text-gray-900 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">
//                   Dashboard
//                 </Link>
//                 <Link href="/dashboard/assistance" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
//                   Assistance
//                 </Link>
//               </nav>
//               <div className="flex items-center space-x-3">
//                 {/* User profile and sign out button will be in page.js */}
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {children}
//       </main>
//     </div>
//   )
// }


'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import Image from 'next/image'
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import UserProfileDropdown from '@/components/UserProfileDropdown';
import NotificationDropdown from '@/components/NotificationDropdown';

import {
  FileText,
  Plus,
  List,
  Menu,
  X,
  LogOut,
  User,
  UserCircle,
  Bell,
  Users,
  Clock,
  MessageSquare
} from 'lucide-react';

const sidebarItems = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: FileText,
  },
  {
    name: 'Assistance Cases',
    href: '/dashboard/assistance',
    icon: User,
  }
];

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const { language } = useLanguage();

  const handleSignOut = async () => {
    // Clear all custom cookies before signing out
    document.cookie = "profileData=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = "hasProfile=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    
    await signOut({ callbackUrl: "/" })
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="flex bg-gray-50">
     
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75"></div>
        </div>
      )}

      {/* Enhanced Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 h-screen xl:w-72 bg-[#001A8B] shadow-2xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 lg:flex-shrink-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between h-16 px-6 xl:px-8 border-b border-blue-600">
          <div className="flex items-center space-x-3">
           <Image
              src="/images/cda-logo.png"
              alt="CDA Logo"
              width={80}
              height={80}
              className="object-contain"
            />
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md text-blue-200 hover:text-white hover:bg-blue-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="mt-6 px-3 xl:px-3">
          <div className="mb-6">
            <ul className="space-y-2 xl:space-y-3">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`
                          group flex items-center px-4 xl:px-2 py-3 xl:py-2 text-sm xl:text-base font-medium rounded-xl transition-all duration-200
                          ${isActive
                          ? 'bg-blue-700 text-white shadow-lg'
                          : 'text-blue-100 hover:bg-blue-700 hover:text-white'
                        }
                        `}
                      onClick={() => setSidebarOpen(false)}>
                      <div className={`p-2 xl:p-2 rounded-lg mr-2 xl:mr-4 transition-all duration-200 ${isActive
                          ? 'bg-white/20'
                          : 'group-hover:bg-blue-700'
                        }`}>
                        <Icon className="h-4 w-4 xl:h-5 xl:w-5" />
                      </div>
                      {item.name}
                      {isActive && (
                        <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* Enhanced User section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 xl:p-4 border-t border-blue-600">

          <Button
            onClick={handleSignOut}
            variant="outline"
            size="sm"
            className="w-full xl:py-3 bg-transparent border-blue-400 text-blue-100 hover:bg-blue-600 hover:text-white hover:border-blue-300 transition-colors text-sm xl:text-base"
          >
            <LogOut className="mr-2 h-4 w-4 xl:h-5 xl:w-5" />
            {t('signOut')}
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Enhanced Top bar */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <Menu className="h-5 w-5" />
              </button>

             
            </div>

            <div className="flex items-center space-x-4 sm:space-x-6">
           
              <NotificationDropdown />

            
              <UserProfileDropdown /> 
            </div>
          </div>
        </div>

        {/* Enhanced Page content */}
        <main className="flex-1 overflow-y-auto  bg-gray-50">
          <div className="p-4 sm:p-4 lg:p-4 xl:p-4 h-screen  md:h-[38rem]">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}