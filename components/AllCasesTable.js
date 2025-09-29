"use client";

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Import useRouter from next/navigation
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Clock, FileText, Plus } from 'lucide-react';
import { t } from '@/lib/translations';
import { useUserStore } from '@/lib/store';

const AllCasesTable = ({
  cases = [],
  loading = false,

  title = null,
  description = null,
  onRowClick = null,
  showCreateButton = true,
  createButtonHref = "/dashboard/create-case"
}) => {
  const userData = useUserStore();
  // Get display name from profile or user data
  const displayName = userData.profile?.full_name;
  const userEmail = userData.profile?.user_email;
  const profile = userData.profile;
  const router = useRouter(); // Initialize useRouter

  // Use translation keys as defaults if title/description not provided
  const displayTitle = title || t('allCases');
  const displayDescription = description || t('allCasesDescription');

  const handleRowClick = (caseItem) => {
    console.log(caseItem);
    if (onRowClick) {
      onRowClick(caseItem); // Call custom onRowClick if provided
    } else {
      router.push(`/dashboard/assistance/cases/${caseItem?.id}`); // Use router.push for navigation
    }
  };

  return (
    <TooltipProvider>
      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-gray-50">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center text-xl">
                <div className="p-2 bg-green-100 rounded-lg mr-3 group">
                  <Clock
                    className={`
                      h-5 w-5 text-green-600 
                      group-hover:text-blue-500 transition-colors duration-200
                    `}
                  />
                </div>
                {displayTitle}
              </CardTitle>
              <CardDescription className="text-base text-gray-600 mt-2">
                {displayDescription}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {( loading) ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="ml-2 text-gray-600">{t('loadingCases')}...</span>
            </div>
          ) : cases.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">{t('noCasesFound')}</p>
              <p className="text-sm text-gray-500">{t('createFirstCase')}</p>
              {showCreateButton && (
                <Link href={createButtonHref} className="inline-block mt-4">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="h-4 w-4 mr-2" />
                    {t('createCase')}
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-100">
                    <th className="text-left py-2 px-2 font-[500] text-gray-700">{t('caseTitle')}</th>
                    <th className="text-left py-2 px-2 font-[500] text-gray-700">{t('reason')}</th>
                    <th className="text-left py-2 px-2 font-[500] text-gray-700">{t('description')}</th>
                    <th className="text-left py-2 px-2 font-[500] text-gray-700">{t('status')}</th>
                  </tr>
                </thead>
                <tbody>
                  {cases.map((case_item) => (
                    <tr
                      key={case_item.id}
                      className="border-b border-gray-100 hover:bg-blue-50 cursor-pointer transition-colors duration-200 group"
                      onClick={() => handleRowClick(case_item)}
                    >
                      <td className="py-2 px-2">
                        <div className=" text-gray-900 group-hover:text-blue-500 transition-colors">
                          {case_item.title || t('untitledCase')}
                        </div>
                      </td>
                      <td className="py-2 px-2">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="text-gray-700 max-w-xs cursor-help group-hover:text-blue-500 transition-colors">
                              {case_item.reason && case_item.reason.length > 50
                                ? `${case_item.reason.substring(0, 50)}...`
                                : case_item.reason || t('noReason')}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs">{case_item.reason || t('noReason')}</p>
                          </TooltipContent>
                        </Tooltip>
                      </td>
                      <td className="py-2 px-2">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="text-gray-700 max-w-xs cursor-help group-hover:text-blue-500 transition-colors">
                              {case_item.description && case_item.description.length > 50
                                ? `${case_item.description.substring(0, 50)}...`
                                : case_item.description || t('noDescription')}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs">{case_item.description || t('noDescription')}</p>
                          </TooltipContent>
                        </Tooltip>
                      </td>
                      <td className="py-2 px-2">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                            case_item.status === 'Completed' || case_item.status === 'Closed'
                              ? 'text-green-700 bg-green-100 border border-green-200'
                              : case_item.status === 'In Progress' || case_item.status === 'Open'
                              ? 'text-yellow-700 bg-yellow-100 border border-yellow-200'
                              : 'text-gray-700 bg-gray-100 border border-gray-200'
                          }`}
                        >
                          {case_item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </TooltipProvider>
  );
};

export default AllCasesTable;