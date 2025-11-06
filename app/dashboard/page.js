"use client"

import { useSession, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/LanguageContext"
import { t } from "@/lib/translations"
import {
  FileText,
  Plus,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Sun,
  Moon,
  Sunrise,
  Loader2,
  TimerIcon
} from 'lucide-react';
import { useEffect, useState } from "react"
import { useUserStore } from '@/lib/store';
import Link from "next/link"
import AllCasesTable from "@/components/AllCasesTable"
import CreateCasePage from "./assistance/cases/create/page"
export default function DashboardPage() {
  const { data: session } = useSession()
  const { language } = useLanguage()
  const [greeting, setGreeting] = useState('');
  const [timeIcon, setTimeIcon] = useState(Sun);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
 const userData = useUserStore();
  // Get display name from profile or user data
  const displayName = userData.profile?.full_name ;
  const userEmail = userData.profile?.user_email ;
const profile  = userData.profile;

  const [cases, setCases] = useState([]);
  const [casesLoading, setCasesLoading] = useState(false);
  const [stats, setStats] = useState([
    {
      title: t('totalCases'),
      value: '0',
      description: t('allTimeCases'),
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: t('pendingCases'),
      value: '0',
      description: t('currentlyInProgress'),
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      title: t('resolvedCases'),
      value: '0',
      description: t('successfullyResolved'),
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: t('successRate'),
      value: '0%',
      description: t('resolutionSuccessRate'),
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ]);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('goodMorning');
      setTimeIcon(Sunrise);
    } else if (hour < 18) {
      setGreeting('goodAfternoon');
      setTimeIcon(Sun);
    } else {
      setGreeting('goodEvening');
      setTimeIcon(Moon);
    }
  }, [t]);
 useEffect(() => {
    const fetchCases = async () => {
    
      try {
        setCasesLoading(true);
        console.log(">>>>>>>>>>>>>>>>>>>", profile?.name);

        // Fetch assistance cases
        const casesResponse = await fetch('/api/fetch-assistance-case', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            profileName: profile?.name
          })
        });

        const casesData = await casesResponse.json();

        if (casesData.success && casesData.cases) {
          const fetchedCases = casesData.cases.map(case_item => ({
            id: case_item.name,
            title: case_item.case_title || t('untitledCase'),
            reason: case_item.reason || 'No reason provided',
            description: case_item.case_summary || 'No description provided',
            status: case_item.case_status || 'Pending',
            priority: case_item.priority || 'Medium',
            createdAt: new Date(case_item.creation).toLocaleDateString(),
            statusColor: getStatusColor(case_item.case_status)
          }));

          setCases(fetchedCases);

          // Calculate stats
          const totalCases = fetchedCases.length;
          const activeCases = fetchedCases.filter(c => c.status === 'In Progress' || c.status === 'Open').length;
          const completedCases = fetchedCases.filter(c => c.status === 'Completed' || c.status === 'Closed').length;
          const urgentCases = fetchedCases.filter(c => c.priority === 'Critical' || c.priority === 'High').length;

          setStats(prevStats => [
            { ...prevStats[0], value: totalCases.toString() },
            { ...prevStats[1], value: activeCases.toString() },
            { ...prevStats[2], value: completedCases.toString() },
            { ...prevStats[3], value: urgentCases.toString() }
          ]);
        }
      } catch (error) {
        console.error('Failed to fetch cases:', error);
      } finally {
        setCasesLoading(false);
      }
    };

    fetchCases();
  }, [profile]);
  const handleSignOut = async () => {
    // Clear all custom cookies before signing out
    document.cookie = "profileData=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = "hasProfile=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    
    await signOut({ callbackUrl: "/" })
  }

  const user = session?.user
  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : user?.email?.[0]?.toUpperCase() || "U"
 const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
      case 'closed':
        return 'text-green-600 bg-green-100';
      case 'in progress':
      case 'open':
        return 'text-yellow-600 bg-yellow-100';
      case 'pending':
        return 'text-gray-600 bg-gray-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };
  return (
    <>
        <div className="space-y-6 sm:space-y-8 pb-6">
      {/* Enhanced Welcome Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-transparent"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
        <div className="relative ">
          <div className="flex items-center space-x-3 mb-4">
            <TimerIcon className="h-6 w-6 sm:h-8 sm:w-8 text-blue-200" />
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{t(`${greeting}`)}, {profile?.first_name || t('user')}!</h1>
          </div>
          <p className="text-blue-100 text-base sm:text-lg leading-relaxed max-w-2xl">
            {t('welcomeToDashboard')}
          </p>
          <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
         

          </div>
        </div>
      </div>

     
      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-gray-50">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center text-xl">
            <div className="p-2 bg-blue-100 rounded-lg mr-3">
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
            {t('quickActions')}
          </CardTitle>
          <CardDescription className="text-base text-gray-600">
            {t('streamlineWorkflow')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div onClick={() => setIsDialogOpen(true)} className="group">
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-xl p-6 text-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10"></div>
                <div className="relative ">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-white/20 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <Plus className="h-6 w-6" />
                    </div>
                    <div className="text-blue-200 text-sm font-medium">{t('new')}</div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{t('createNewCase')}</h3>
                  <p className="text-blue-100 text-sm">{t('startNewRequest')}</p>
                </div>
              </div>
            </div>
            <Link href="/dashboard/assistance" className="group">
              <div className="relative overflow-hidden bg-gradient-to-br from-gray-700 to-gray-800 hover:from-gray-800 hover:to-gray-900 rounded-xl p-6 text-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10"></div>
                <div className="relative ">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-white/20 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div className="text-gray-300 text-sm font-medium">{t('view')}</div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{t('viewAllCases')}</h3>
                  <p className="text-gray-300 text-sm">{t('browseManageCases')}</p>
                </div>
              </div>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* All Cases Table */}
      <AllCasesTable
         cases={cases} 
         loading={casesLoading} 
         showCreateButton={true} 
         createButtonHref="/dashboard/assistance/cases/create" 
       />

      {/* Demo: Global Profile Data Access */}
      {/* <UserProfileDisplay /> */}
    </div>
    <CreateCasePage isDialogOpen={isDialogOpen} setIsDialogOpen={setIsDialogOpen} />
      
       

    </>
  )
}

function Label({ children, className, ...props }) {
  return (
    <label
      className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className || ""}`}
      {...props}
    >
      {children}
    </label>
  )
}
