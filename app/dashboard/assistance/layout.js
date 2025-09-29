"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function AssistanceLayout({ children }) {
  const pathname = usePathname();
  
  return (
    <div>
      <div className="mb-0">
        {/* <nav className="flex space-x-4 border-b pb-4">
          <Link 
            href="/dashboard/assistance" 
            className={`px-1 py-2 text-sm font-medium ${pathname === '/dashboard/assistance' ? 'text-gray-900 border-b-2 border-primary' : 'text-gray-600 hover:text-gray-900'}`}
          >
            General Support
          </Link>
          <Link 
            href="/dashboard/assistance/cases" 
            className={`px-1 py-2 text-sm font-medium ${pathname.includes('/dashboard/assistance/cases') ? 'text-gray-900 border-b-2 border-primary' : 'text-gray-600 hover:text-gray-900'}`}
          >
            My Cases
          </Link>
          <Link 
            href="/dashboard/assistance/tickets" 
            className={`px-1 py-2 text-sm font-medium ${pathname.includes('/dashboard/assistance/tickets') ? 'text-gray-900 border-b-2 border-primary' : 'text-gray-600 hover:text-gray-900'}`}
          >
            Support Tickets
          </Link>
          <Link 
            href="/dashboard/assistance/faq" 
            className={`px-1 py-2 text-sm font-medium ${pathname.includes('/dashboard/assistance/faq') ? 'text-gray-900 border-b-2 border-primary' : 'text-gray-600 hover:text-gray-900'}`}
          >
            FAQ
          </Link>
        </nav> */}
      </div>
      {children}
    </div>
  )
}