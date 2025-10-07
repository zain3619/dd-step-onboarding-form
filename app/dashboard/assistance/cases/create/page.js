'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, FileText, Upload, CheckCircle, AlertCircle } from 'lucide-react';
import { SERVICE_DOCUMENT_MAP } from '@/lib/constants/document-requirements';
import { useUserStore } from '@/lib/store';
import { t } from '@/lib/translations';

export default function CreateCasePage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    caseTitle: '',
    caseSummary: '',
    caseReason: '',
    selectedService: '',
  });
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [uploadStatus, setUploadStatus] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const userData = useUserStore();
  const profile = userData.profile;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const getRequiredDocuments = () => {
    return SERVICE_DOCUMENT_MAP[formData.selectedService] || [];
  };

  const handleFileUpload = async (file, documentType) => {
    if (!file) return;

    setUploadStatus(prev => ({
      ...prev,
      [documentType]: 'uploading'
    }));

    try {
      const formDataUpload = new FormData();
      formDataUpload.append('file', file);
      formDataUpload.append('documentType', documentType);

      const response = await fetch('/api/upload-file', {
        method: 'POST',
        body: formDataUpload,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setUploadedFiles(prev => ({
          ...prev,
          [documentType]: result.data.file_url
        }));
        setUploadStatus(prev => ({
          ...prev,
          [documentType]: 'success'
        }));
      } else {
        throw new Error(result.message || 'Upload failed');
      }
    } catch (error) {
      console.error('File upload error:', error);
      setUploadStatus(prev => ({
        ...prev,
        [documentType]: 'error'
      }));
    }
  };
  const handleSubmit = async (e) => {
    console.log("created");

    e.preventDefault();
    setError(null);
    setLoading(true);

    // Validation
    if (!formData.caseTitle || !formData.caseSummary || !formData.caseReason || !formData.selectedService) {
      setError('pleaseFillAllRequiredFields');
      setLoading(false);
      return;
    }

    // Check if all required documents are uploaded
    const requiredDocs = getRequiredDocuments();
    console.log(requiredDocs);

    const missingDocs = requiredDocs.filter(doc => !uploadedFiles[doc.file_type]);
    if (missingDocs.length > 0) {
      setError('pleaseUploadAllRequiredDocuments', { documents: missingDocs.map(doc => doc.file_type).join(', ') });
      setLoading(false);
      return;
    }
    console.log(
      profile?.name)
    try {
      const response = await fetch('/api/create-assistance-case', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          profileName: profile?.name,
          attachments: uploadedFiles,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => {
          router.push('/dashboard/assistance');
        }, 2000);
      } else {
        throw new Error(result.error || t('failedToCreateCase'));
      }
    } catch (error) {
      console.error('Case creation error:', error);
      if (
        error == "Error: frappe.exceptions.ValidationError: You cannot create a new Assistance Request because your last request is not Resolved. Current status: Open"
      ) {
        setError("You cannot create a new Assistance Request because your last request is not Resolved. Current status: Open");

      } else {
        setError(error);
      }

    } finally {
      setLoading(false);
    }
  };





  if (success) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="text-center py-8">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-700 mb-2">{t('caseCreatedSuccessfully')}</h2>
            <p className="text-gray-600 mb-4">{t('caseSubmittedAndProcessing')}</p>
            <p className="text-sm text-gray-500">{t('redirectingToAssistanceCases')}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-2 py-4">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-gray-900 mb-2">
          {t('createNewAssistanceCase')}
        </h1>
        <p className="text-gray-600">
          {t('fillFormToSubmitRequest')}
        </p>
      </div>

      <Card className="">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-6 w-6" />
            {t('caseInformation')}
          </CardTitle>
          <CardDescription>
            {t('provideDetailsAboutRequest')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
           

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="caseTitle">{t('caseTitle')} *</Label>
                <Input
                  id="caseTitle"
                  name="caseTitle"
                  value={formData.caseTitle}
                  onChange={handleInputChange}
                  placeholder={t('briefTitleForCase')}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="selectedService">{t('assistanceType')} *</Label>
                <select
                  id="selectedService"
                  name="selectedService"
                  value={formData.selectedService}
                  onChange={handleInputChange}
                  className="w-full h-9 text-base px-3 py-2 text-sm border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
                  required
                >
                  <option value="">{t('selectAssistanceType')}</option>
                  <option value="AKAP DSWD Medical Assistance">{t('medicalAssistance')}</option>
                  <option value="AKAP DSWD Burial Assistance">{t('burialAssistance')}</option>
                  {/* <option value="DOH MAIFIP">DOH MAIFIP</option> */}
                  <option value="Financial Assistance for Crisis">{t('crisisAssistance')}</option>
                  <option value="Educational Assistance">{t('educationalAssistance')}</option>
                  {/* <option value="Financial Assistance for Burial">Financial Assistance for Burial</option> */}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="caseReason">{t('reasonForAssistance')} *</Label>
              <Input
                id="caseReason"
                name="caseReason"
                value={formData.caseReason}
                onChange={handleInputChange}
                placeholder={t('whyNeedAssistance')}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="caseSummary">{t('caseSummary')} *</Label>
              <Textarea
                id="caseSummary"
                name="caseSummary"
                value={formData.caseSummary}
                onChange={handleInputChange}
                placeholder={t('provideDetailedInformation')}
                rows={4}
                required
              />
            </div>

            {/* Document Requirements */}
            {formData.selectedService && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">{t('requiredDocuments')}</h3>
                <div className="grid gap-4">
                  {getRequiredDocuments().map((document, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{document.file_type}</span>
                        {uploadStatus[document.file_type] === 'success' && (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        )}
                        {uploadStatus[document.file_type] === 'uploading' && (
                          <Loader2 className="h-5 w-5 animate-spin text-blue-500" />
                        )}
                        {uploadStatus[document.file_type] === 'error' && (
                          <AlertCircle className="h-5 w-5 text-red-500" />
                        )}
                      </div>
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                        onChange={(e) => handleFileUpload(e.target.files[0], document.file_type)}
                        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
         {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{t(`${error}`)}</AlertDescription>
              </Alert>
            )}
            <div className="flex gap-4 flex justify-end itmes-center pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="flex"
              >
                {t('cancel')}
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="flex"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t('creatingCase')}
                  </>
                ) : (
                  t('createCase')
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}