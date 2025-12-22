'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useUserStore } from '@/lib/store';
import { useSessionExpired } from '@/contexts/SessionExpiredContext';
import { t } from '@/lib/translations';
import { ArrowLeft, Loader2, Calendar, FileText, AlertCircle, CheckCircle, Clock, Save, DockIcon } from 'lucide-react';
import Link from 'next/link';
import moment from 'moment';
export default function CaseDetailsPage() {
  const params = useParams();
  const caseId = params.id;
  const [caseData, setCaseData] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [assistanceData, setAssistanceData] = useState([]);
  const userData = useUserStore();
  const profile = userData.profile;
  const { showSessionExpired } = useSessionExpired();

  const fetchCaseDetails = async (profileName) => {
    try {
      const response = await fetch('/api/case-details', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ profileName, caseId }),
      });
      const data = await response.json();
      
      // Check for session expiration
      if (data.session_expired || data.sessionExpired) {
        showSessionExpired();
        return;
      }
      
      if (data.success && data.case) {
        setCaseData(data.case);
        setAssistanceData(data?.case?.assistance_requests_reasons || []);
        setFormData({
          case_title: data.case.case_title || '',
          case_summary: data.case.case_summary || '',
          reason: data.case.reason || ''
        });
      } else {
        setError('caseNotFoundOrAccessDenied');
      }
    } catch (error) {
      setError('failedToFetchCaseDetails');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (profile?.name) {
      fetchCaseDetails(profile.name);
    }
  }, [caseId, profile?.name]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (successMessage) setSuccessMessage('');
  };

  const validateForm = () => {
    const errors = [];
    
    if (!formData.case_title || formData.case_title.trim().length === 0) {
      errors.push('caseTitleRequired');
    }
    
    if (!formData.case_summary || formData.case_summary.trim().length === 0) {
      errors.push('caseSummaryRequired');
    }
    
    if (!formData.reason || formData.reason.trim().length === 0) {
      errors.push('reasonRequired');
    }
    
    if (formData.case_title && formData.case_title.length > 200) {
      errors.push('caseTitleTooLong');
    }
    
    if (formData.case_summary && formData.case_summary.length > 1000) {
      errors.push('caseSummaryTooLong');
    }
    
    if (formData.reason && formData.reason.length > 500) {
      errors.push('reasonTooLong');
    }
    
    return errors;
  };

  const handleSave = async () => {
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setError(validationErrors.join('. '));
      return;
    }
    
    setSaving(true);
    setError('');
    setSuccessMessage('');
    
    try {
      const response = await fetch('/api/update-case', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          caseId: caseId,
          profileName: profile?.name,
          ...formData
        }),
      });
      
      const data = await response.json();
      
      // Check for session expiration
      if (data.session_expired || data.sessionExpired) {
        showSessionExpired();
        return;
      }
      
      if (data.success) {
        setSuccessMessage('caseUpdatedSuccessfully');
        setCaseData(prev => ({
          ...prev,
          ...formData
        }));
      } else {
        setError(data.message || 'failedToUpdateCase');
      }
    } catch (error) {
      setError('failedToUpdateCase');
    } finally {
      setSaving(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'open': return 'bg-orange-100 text-orange-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'urgent': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-2 sm:px-0 lg:px-0 pb-4">
        {/* Header Skeleton */}
        <div className="flex items-center justify-end mb-4">
          <Skeleton className="h-10 w-32" />
        </div>

        {/* Main Layout Skeleton */}
        <div className="flex flex-col lg:grid lg:grid-cols-5 gap-6 lg:gap-4">
          {/* Decision Details Skeleton */}
          <div className="order-4 lg:order-2 lg:col-span-2">
            <Card className="border border-gray-200 rounded-lg bg-white shadow-sm">
              <CardHeader>
                <Skeleton className="h-6 w-40" />
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-4 w-24 ml-auto" />
                </div>
                <div className="border-t border-dashed border-gray-300 my-2"></div>
                <div className="space-y-2">
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-4 w-24 ml-auto" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Case Details Skeleton */}
          <div className="order-2 lg:order-1 lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-3 w-16" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-3 w-20" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-3 w-16" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-10 w-full" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Documents Skeleton */}
          <div className="order-3 lg:col-span-5">
            <Card>
              <CardHeader>
                <Skeleton className="h-6 w-48" />
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[1, 2, 3].map((index) => (
                    <div key={index} className="flex items-center p-3 border rounded-lg">
                      <Skeleton className="h-8 w-8 rounded" />
                      <div className="flex-1 ml-3 space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-20" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Timeline Skeleton */}
          <div className="order-4 lg:col-span-5">
            <Card>
              <CardHeader>
                <Skeleton className="h-6 w-32" />
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Skeleton className="w-2 h-2 rounded-full mt-2" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-40" />
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Skeleton className="w-2 h-2 rounded-full mt-2" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-28" />
                      <Skeleton className="h-3 w-40" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <AlertCircle className="h-12 w-12 text-red-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('error')}</h3>
            <p className="text-gray-600 text-center mb-4">{t(`${error}`)}</p>
            <Link href="/dashboard/assistance">
              <Button  variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t('backToCases')}
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!caseData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('caseNotFound')}</h3>
            <p className="text-gray-600 text-center mb-4">{t('caseNotFoundDescription')}</p>
            <Link href="/dashboard/assistance">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t('backToCases')}
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-2 sm:px-0 lg:px-0 pb-4">
      {/* Success/Error Messages */}
      {successMessage && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
          <div className="flex items-center">
            <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
            <span className="text-green-800 text-sm">{t(`${successMessage}`)}</span>
          </div>
        </div>
      )}
      
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <div className="flex items-center">
            <AlertCircle className="h-4 w-4 text-red-600 mr-2" />
            <span className="text-red-800 text-sm">{error}</span>
          </div>
        </div>
      )}

      {/* Header with Save Button */}
      <div className="flex items-center justify-end mb-4">
        <Button 
          onClick={handleSave} 
          disabled={saving}
        >
          {saving ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}
          {saving ? t('saving') : t('saveChanges')}
        </Button>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col lg:grid lg:grid-cols-5 gap-6 lg:gap-4">
        {/* Decision Details - Shown first on mobile, second on desktop */}
        <div className="order-4 lg:order-2 lg:col-span-2">
          <Card className="border border-gray-200 rounded-lg bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg font-semibold text-gray-800">
                <DockIcon className="h-5 w-5" />
                {t('decisionDetails') || 'Notes'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 overflow-y-auto max-h-[300px] sm:max-h-[400px]">
              {assistanceData?.length > 0 ? (
                assistanceData.map((item, index) => (
                  <div key={index} className="space-y-2">
                    {index > 0 && <div className="border-t border-dashed border-gray-300 my-2"></div>}
                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded min-h-[60px]">
                      {item?.assistance_reason || t('noReasonProvided') || 'No Reason Provided'}
                    </p>
                    <span className="text-xs text-gray-600 flex justify-end">
                      {moment(item?.creation).format("DD/MM/YYYY, hh:mm A")}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">
                  {t('noReason') || 'No Reason'}
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Case Details (3 columns on large screens) */}
        <div className="order-2 lg:order-1 lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  {t('caseInformation')}
                </CardTitle>
                <Badge className={`${getStatusColor(caseData.case_status)} flex items-center gap-1`}>
                  {getStatusIcon(caseData.case_status)}
                  {caseData.case_status || t('pending')}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="case_title">{t('caseTitle')} *</Label>
                <Input
                  id="case_title"
                  value={formData.case_title || ''}
                  onChange={(e) => handleInputChange('case_title', e.target.value)}
                  className={`mt-1 ${!formData.case_title || formData.case_title.trim().length === 0 ? 'border-red-300' : ''}`}
                  placeholder={t('enterCaseTitle')}
                  maxLength={200}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.case_title ? formData.case_title.length : 0}/200 {t('characters')}
                </p>
              </div>
              
              <div>
                <Label htmlFor="case_summary">{t('caseSummary')} *</Label>
                <Textarea
                  id="case_summary"
                  value={formData.case_summary || ''}
                  onChange={(e) => handleInputChange('case_summary', e.target.value)}
                  className={`mt-1 min-h-[100px] ${!formData.case_summary || formData.case_summary.trim().length === 0 ? 'border-red-300' : ''}`}
                  placeholder={t('enterCaseSummary')}
                  maxLength={1000}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.case_summary ? formData.case_summary.length : 0}/1000 {t('characters')}
                </p>
              </div>
              
              <div>
                <Label htmlFor="reason">{t('reason')} *</Label>
                <Textarea
                  id="reason"
                  value={formData.reason || ''}
                  onChange={(e) => handleInputChange('reason', e.target.value)}
                  className={`mt-1 min-h-[80px] ${!formData.reason || formData.reason.trim().length === 0 ? 'border-red-300' : ''}`}
                  placeholder={t('enterReasonForCase')}
                  maxLength={500}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.reason ? formData.reason.length : 0}/500 {t('characters')}
                </p>
              </div>
              
              <div>
                <Label htmlFor="selected_service">{t('assistanceType')} ({t('readOnly')})</Label>
                <Input
                  id="selected_service"
                  value={caseData.selected_service || t('notSpecified')}
                  readOnly
                  className="mt-1 bg-gray-50"
                />
              </div>
              
              <div>
                <Label htmlFor="case_status">{t('caseStatus')} ({t('readOnly')})</Label>
                <Input
                  id="case_status"
                  value={caseData.case_status || t('pending')}
                  readOnly
                  className="mt-1 bg-gray-50"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Documents and Attachments */}
        <div className="order-3 lg:col-span-5">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {t('documentsAndAttachments')}
                {caseData.attachments && caseData.attachments.length > 0 && (
                  <span className="text-sm font-normal text-gray-500">({caseData.attachments.length})</span>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {/* Existing Attachments */}
              {caseData.attachments && caseData.attachments.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">{t('existingDocuments')}</h4>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {caseData.attachments.map((attachment, index) => (
                      <div key={index} className="flex items-center p-3 border rounded-lg hover:bg-gray-50">
                        <FileText className="h-8 w-8 text-blue-500 mr-3" />
                        <div className="flex-1 min-w-0">
                          <a 
                            href={`https://portal.digitaldistrict.ph${attachment.file_url}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-gray-900 line-clamp-1 hover:text-blue-600 transition-colors"
                          >
                            {attachment.file_name || `Attachment ${index + 1}`}
                          </a>
                          <p className="text-xs text-gray-500">
                            {attachment.file_size || t('unknownSize')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {(!caseData.attachments || caseData.attachments.length === 0) && (
                <p className="text-center text-gray-500 text-sm py-4">{t('noDocumentsUploaded')}</p>
              )}
            </CardContent>
          </Card>
        </div>

       
        <div className="order-4 lg:col-span-5">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                {t('caseTimeline')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{t('caseCreated')}</p>
                    <p className="text-xs text-gray-500">
                      {moment(caseData.creation).format("DD/MM/YYYY, hh:mm A")}
                    </p>
                  </div>
                </div>
                
                {caseData.modified !== caseData.creation && (
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{t('lastModified')}</p>
                      <p className="text-xs text-gray-500">
                        {moment(caseData.modified).format("DD/MM/YYYY, hh:mm A")}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}