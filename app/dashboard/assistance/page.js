'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Plus, Calendar, Clock, AlertCircle, CheckCircle, FileText, Eye } from 'lucide-react';
import { useUserStore } from '@/lib/store';
import { useSessionExpired } from '@/contexts/SessionExpiredContext';
import { t } from '@/lib/translations';
import CreateCasePage from './cases/create/page';

export default function AssistancePage() {

  const [cases, setCases] = useState([]);
  const [casesLoading, setCasesLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const userData = useUserStore();
  const { showSessionExpired } = useSessionExpired();

  const profile = userData.profile;




  const fetchCases = async (profileName) => {
  
    try {
      const response = await fetch('/api/fetch-assistance-case', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ profileName }),
      });
      
      const data = await response.json();
      
      // Check for session expiration
      if (data.session_expired || data.sessionExpired) {
        showSessionExpired();
        return;
      }
      
      if (data.success && data.cases) {
        setCases(data.cases);
      }
    } catch (error) {
      console.error('Failed to fetch cases:', error);
    } finally {
      setCasesLoading(false);
   
    }
  };
  useEffect(() => {
    console.log("profile", profile);
    if (profile?.name) {
      fetchCases(profile.name);
    }
  }, [profile]);
 
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'in progress':
        return 'text-blue-600 bg-blue-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'urgent':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'urgent':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="container mx-auto px-2 sm:px-2 py-4 sm:py-6">
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>  <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
            {t('clientAssistanceCases')}
          </h1>
            <p className="text-sm sm:text-base text-gray-600">
          {t('manageAssistanceRequests')}
        </p></div>


            <Button onClick={() => setIsDialogOpen(true)} className="w-full sm:w-auto">
              <Plus className="mr-2 h-4 w-4" />
              {t('createNewCase')}
            </Button>
        
        </div>
      
      </div>

      {/* Cases Section */}
      <div className="space-y-4 sm:space-y-6">
        {casesLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:gap-6">
            {[1,2].map((index) => (
              <Card key={index} >
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-16" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-5/6" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-16" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-3 border-t border-gray-100 gap-2">
                      <Skeleton className="h-4 w-32" />
                      <div className="flex items-center gap-2">
                        <Skeleton className="h-8 w-24" />
                        <Skeleton className="h-10 w-28" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : cases.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-8 sm:py-12">
              <FileText className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400 mb-4" />
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                {t('noCasesFoundTitle')}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 text-center mb-4">
                {t('noCasesFoundDescription')}
              </p>
            
                <Button onClick={() => setIsDialogOpen(true)} className="w-full sm:w-auto">
                  <Plus className="mr-2 h-4 w-4" />
                  {t('createYourFirstCase')}
                </Button>
              
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1   gap-4 sm:gap-6">
            {cases.map((caseItem, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                    <div className="flex-1">
                      <CardTitle className="text-base sm:text-lg font-semibold text-gray-900">
                        {caseItem.case_title || t('untitledCase')}
                      </CardTitle>
                      <CardDescription className="mt-1 text-sm">
                        {t('services')}: {caseItem.selected_service || t('notSpecified')}
                      </CardDescription>
                    </div>
                    <div
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-medium ${getStatusColor(
                        caseItem.case_status
                      )}`}
                    >
                      {getStatusIcon(caseItem.case_status)}
                      <span className="ml-1">{caseItem.case_status || t('pending')}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {caseItem.case_summary && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-1">{t('summary')}</h4>
                        <p className="text-sm text-gray-600">{caseItem.case_summary}</p>
                      </div>
                    )}
                    {caseItem.reason && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-1">{t('reason')}</h4>
                        <p className="text-sm text-gray-600">{caseItem.reason}</p>
                      </div>
                    )}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-3 border-t border-gray-100 gap-2">
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="h-4 w-4 mr-1" />
                        {t('created')}: {caseItem.creation ? new Date(caseItem.creation).toLocaleDateString() : t('unknown')}
                      </div>
                      <div className="flex items-center gap-2 sm:gap-3">
                        {caseItem.attachments && caseItem.attachments.length > 0 && (
                          <div className="flex items-center text-sm text-gray-500">
                            <FileText className="h-4 w-4 mr-1" />
                            {caseItem.attachments.length} {t('attachments')}
                          </div>
                        )}
                        <Link href={`/dashboard/assistance/cases/${caseItem.name}`}>
                          <Button variant="outline" size="sm" className="w-full sm:w-auto">
                            <Eye className="h-4 w-4 mr-1" />
                            {t('viewDetails')}
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      <CreateCasePage 
        isDialogOpen={isDialogOpen} 
        setIsDialogOpen={setIsDialogOpen}
        onCaseCreated={() => {
          if (profile?.name) {
            fetchCases(profile.name);
          }
        }}
      />
    </div>
  );
}