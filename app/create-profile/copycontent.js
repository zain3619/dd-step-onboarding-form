// 'use client';

// import { useState, useMemo, useEffect } from 'react';
// import { useRouter } from 'next/navigation';
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Textarea } from '@/components/ui/textarea';
// import { Alert, AlertDescription } from '@/components/ui/alert';
// import { Progress } from '@/components/ui/progress';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';
// import {
//   Loader2,
//   FileText,
//   CheckCircle,
//   AlertCircle,
//   User,
//   HelpCircle,
//   Clock,
//   Sparkles,
//   Edit,
//   Upload,
//   Bot,
//   MessageCircle,

//   Globe,
// } from 'lucide-react';
// import { SERVICE_DOCUMENT_MAP } from '@/lib/constants/document-requirements';
// import { useUserStore } from '@/lib/store';
// import { useLanguage } from '@/contexts/LanguageContext';
// import { t, getTranslation } from '@/lib/translations';
// import { SearchableSelect } from '@/components/ui/searchable-select';
// import {
//   GetAllMunicipalities,
//   BarangayMunicipalityofBanaybanay,
//   BarangayMunicipalityofLupon,
//   BarangayMunicipalityofSanIsidro,
//   BarangayMunicipalityofGovernorGeneroso,
//   BarangayCityofMati,
// } from '@/lib/constants/municipalities';
// import { collageList } from '@/lib/collage-list/collage-list';

// const languageOptions = [
//   { code: 'en', name: 'English', nativeName: 'English', flag: 'US' },
//   { code: 'fil', name: 'Filipino', nativeName: 'Filipino', flag: 'PH' },
//   { code: 'ceb', name: 'Cebuano', nativeName: 'Cebuano', flag: 'PH' },

// ];

// // Public OpenAI key (client-side only)
// const getPublicOpenAIKey = () => {
//   if (typeof window === 'undefined') return '';
//   return (
//     process?.env?.NEXT_PUBLIC_VITE_OPENAI_API_KEY ||
//     process?.env?.NEXT_PUBLIC_OPENAI_API_KEY ||
//     ''
//   );
// };

// const SERVICES = [
//   { label: 'Medical Assistance', value: 'Medical Assistance' },
//   { label: 'Educational Assistance', value: 'Educational Assistance' },
//   { label: 'Burial Assistance (DSWD)', value: 'Burial Assistance (DSWD)' },
// ];

// const URGENCY_LEVELS = [
//   { value: 'Low', label: 'Low', description: 'Can wait a few weeks', color: 'bg-green-500' },
//   { value: 'Medium', label: 'Medium', description: 'Needs attention within a week', color: 'bg-yellow-500' },
//   { value: 'High', label: 'High', description: 'Urgent - needs immediate attention', color: 'bg-orange-500' },
//   { value: 'Critical', label: 'Critical', description: 'Emergency - requires immediate action', color: 'bg-red-500' },
// ];

// const TOTAL_STEPS = 8; // Previous Assistance step removed

// export default function CreateCasePage({ isDialogOpen,
//   setIsDialogOpen }) {
//   const router = useRouter();
//   const { profile } = useUserStore();
//   const { language, changeLanguage } = useLanguage();

//   // ---------- State ----------
//   const [step, setStep] = useState(0);
//   const [selectedLanguage, setSelectedLanguage] = useState('');

//   // Helper function to get translation with current language
//   const getT = useMemo(() => {
//     return (key) => {
//       const currentLang = selectedLanguage || language;
//       return getTranslation(key, currentLang);
//     };
//   }, [selectedLanguage, language]);
//   const [whoFor, setWhoFor] = useState('');
//   const [age, setAge] = useState('');
//   const [ageSubmitted, setAgeSubmitted] = useState(false);
//   const [municipality, setMunicipality] = useState('');
//   const [barangay, setBarangay] = useState('');
//   const [availableBarangays, setAvailableBarangays] = useState([]);
//   const [selectedService, setSelectedService] = useState('');
//   const [serviceSubmitted, setServiceSubmitted] = useState(false);
//   const [userReason, setUserReason] = useState('');
//   const [urgency, setUrgency] = useState('');
//   // Medical Assistance fields
//   const [medicalAssistanceType, setMedicalAssistanceType] = useState(''); // 'Medicine (DSWD)' or 'Hospital (DOH / DSWD – rare)'
//   const [medicalAssistanceTypeSubmitted, setMedicalAssistanceTypeSubmitted] = useState(false);
//   const [medicalStep, setMedicalStep] = useState(0); // Track medical sub-steps: 0=type selection, 1=documents
//   // Educational Assistance fields
//   const [selectedSchool, setSelectedSchool] = useState('');
//   const [schoolSubmitted, setSchoolSubmitted] = useState(false);
//   const [startingYear, setStartingYear] = useState('');
//   const [startingYearSubmitted, setStartingYearSubmitted] = useState(false);
//   const [endingYear, setEndingYear] = useState('');
//   const [endingYearSubmitted, setEndingYearSubmitted] = useState(false);
//   const [semester, setSemester] = useState('');
//   const [semesterSubmitted, setSemesterSubmitted] = useState(false);
//   const [selectedCourse, setSelectedCourse] = useState('');
//   const [courseSubmitted, setCourseSubmitted] = useState(false);
//   const [assistanceType, setAssistanceType] = useState(''); // 'DSWD' or 'CHED'
//   const [dswdAssistanceType, setDswdAssistanceType] = useState(''); // 'Thesis' or 'OJT'
//   const [educationalStep, setEducationalStep] = useState(0); // Track educational sub-steps: 0=school, 1=startingYear, 2=endingYear, 3=semester, 4=course, 5=assistance type
//   // Burial Assistance fields
//   const [burialStep, setBurialStep] = useState(0); // Track burial sub-steps: 0=documents
//   const [generating, setGenerating] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState(null);
//   const [uploadStatus, setUploadStatus] = useState({});
//   const [uploads, setUploads] = useState({});
//   const [aiData, setAiData] = useState({
//     case_title: '',
//     case_reason: '',
//     case_summary: '',
//   });

//   const [chatMessages, setChatMessages] = useState([]);
//   const [showTyping, setShowTyping] = useState(false);
//   // const [isDialogOpen, setIsDialogOpen] = useState(true);

//   // ---------- Helpers ----------
//   const getBarangaysByMunicipality = (municipalityName) => {
//     switch (municipalityName) {
//       case 'Municipality of Banaybanay':
//         return BarangayMunicipalityofBanaybanay;
//       case 'Municipality of Lupon':
//         return BarangayMunicipalityofLupon;
//       case 'Municipality of San Isidro':
//         return BarangayMunicipalityofSanIsidro;
//       case 'Municipality of Governor Generoso':
//         return BarangayMunicipalityofGovernorGeneroso;
//       case 'City of Mati':
//         return BarangayCityofMati;
//       default:
//         return [];
//     }
//   };

//   const requiredDocs = useMemo(() => {
//     // For Medical Assistance, use sub-type
//     if (selectedService === 'Medical Assistance' && medicalAssistanceType) {
//       return SERVICE_DOCUMENT_MAP[medicalAssistanceType] ?? [];
//     }
//     // For Burial Assistance, use specific documents
//     if (selectedService === 'Burial Assistance (DSWD)') {
//       return SERVICE_DOCUMENT_MAP['Burial Assistance (DSWD)'] ?? [];
//     }
//     // For Educational Assistance and others, use selected service
//     return SERVICE_DOCUMENT_MAP[selectedService] ?? [];
//   }, [selectedService, medicalAssistanceType]);

//   const allDocumentsUploaded = useMemo(() => {
//     if (requiredDocs.length === 0) return true;
//     return requiredDocs.every((doc) => uploadStatus[doc.file_type] === 'success');
//   }, [requiredDocs, uploadStatus]);

//   const progressPercentage = ((step + 1) / TOTAL_STEPS) * 100;

//   const addBotMessage = (message, delay = 0) => {
//     setTimeout(() => {
//       setShowTyping(true);
//       setTimeout(() => {
//         setShowTyping(false);
//         setChatMessages((prev) => [...prev, { type: 'bot', message, timestamp: Date.now() }]);
//       }, 800);
//     }, delay);
//   };

//   const addUserMessage = (message) => {
//     setChatMessages((prev) => [...prev, { type: 'user', message, timestamp: Date.now() }]);
//   };

//   // ---------- AI Generation ----------
//   const handleGenerate = async () => {
//     const apiKey = getPublicOpenAIKey();
//     if (!apiKey) {
//       setError('Missing public OpenAI API key.');
//       return;
//     }
//     setError(null);
//     setGenerating(true);

//     try {
//       const languageName = languageOptions.find((l) => l.code === selectedLanguage)?.nativeName ?? 'English';

//       const system = 'You are a friendly, formal, and supportive chatbot assistant that helps users create social assistance cases. You return ONLY valid JSON with keys: case_title, case_reason, case_summary.';
//       const prompt = `You are a friendly, formal, and supportive chatbot assistant that helps users create social assistance cases.

// **IMPORTANT: Generate the case details in ${languageName} language. All output (case_title, case_reason, case_summary) must be written in ${languageName}.**

// Your task:
// 1. Read the user's provided information carefully.
// 2. Generate a clean, formal, and concise case report in ${languageName}.
// 3. Format your output strictly as JSON.

// User-provided information:
// - Who is this for: ${whoFor}
// - Age: ${age}
// - Municipality: ${municipality}
// - Barangay: ${barangay}
// - Selected service type: ${selectedService}
// ${selectedService === 'Medical Assistance' && medicalAssistanceType ? `
// - Medical Assistance Type: ${medicalAssistanceType}
// ` : ''}
// ${selectedService === 'Educational Assistance' ? `
// - School: ${selectedSchool || 'Not specified'}
// - Starting Year: ${startingYear || 'Not specified'}
// - Ending Year: ${endingYear || 'Not specified'}
// - Semester: ${semester || 'Not specified'}
// - Course: ${selectedCourse || 'Not specified'}
// - Assistance Type: ${assistanceType || 'Not specified'}${assistanceType === 'DSWD' && dswdAssistanceType ? ` (${dswdAssistanceType === 'Thesis' ? 'Thesis Assistance' : 'On-The-Job Training Assistance'})` : ''}${assistanceType === 'CHED' ? ' (Multi-year Scholarship)' : ''}
// ` : ''}
// - User explanation: ${userReason}
// - Urgency level: ${urgency}

// Output format (JSON only):
// {
//   "case_title": "Short 5-8 word title in ${languageName}",
//   "case_reason": "1-2 sentence explanation of why assistance is needed in ${languageName}",
//   "case_summary": "3-6 sentence detailed description, summarizing the situation clearly and respectfully in ${languageName}"
// }

// Guidelines:
// - Tone: warm, human, supportive.
// - Mention relevant context based on service type.
// - Do NOT repeat user answers verbatim.
// - Return ONLY valid JSON.`;

//       const resp = await fetch('https://api.openai.com/v1/chat/completions', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${apiKey}`,
//         },
//         body: JSON.stringify({
//           model: 'gpt-4o-mini',
//           messages: [
//             { role: 'system', content: system },
//             { role: 'user', content: prompt },
//           ],
//           temperature: 0.4,
//         }),
//       });

//       if (!resp.ok) throw new Error('OpenAI API error');

//       const data = await resp.json();
//       let content = data?.choices?.[0]?.message?.content ?? '{}';
//       content = content.trim();
//       if (content.startsWith('```json')) content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '');
//       else if (content.startsWith('```')) content = content.replace(/```\n?/g, '');

//       const parsed = JSON.parse(content);
//       setAiData({
//         case_title: parsed.case_title ?? '',
//         case_reason: parsed.case_reason ?? '',
//         case_summary: parsed.case_summary ?? '',
//       });
//       addBotMessage(getT('caseDetailsGenerated'), 500);
//       setStep(7); // Review step
//     } catch (e) {
//       setError('Failed to generate with AI.');
//     } finally {
//       setGenerating(false);
//     }
//   };

//   const handleRegenerate = () => handleGenerate();

//   // ---------- File Upload ----------
//   const handleLocalUpload = (file, docType) => {
//     if (!file) return;
//     setUploadStatus((prev) => ({ ...prev, [docType]: 'uploading' }));
//     setTimeout(() => {
//       setUploads((prev) => ({ ...prev, [docType]: { name: file.name, file } }));
//       setUploadStatus((prev) => ({ ...prev, [docType]: 'success' }));
//     }, 600);
//   };

//   // ---------- Submit ----------
//   const handleSubmit = async () => {
//     try {
//       setError(null);
//       setSubmitting(true);

//       // 1. Upload files
//       const formData = new FormData();
//       const entries = Object.entries(uploads);
//       for (const [type, info] of entries) {
//         if (info?.file) {
//           formData.append('files', info.file);
//           formData.append('types', type);
//         }
//       }

//       const attachmentsMap = {};
//       if (entries.length > 0) {
//         const uploadRes = await fetch('/api/upload-files', { method: 'POST', body: formData });
//         const uploadJson = await uploadRes.json();
//         if (!uploadRes.ok || !uploadJson.success) {
//           throw new Error(uploadJson.message ?? 'Failed to upload files');
//         }
//         uploadJson.files?.forEach((item) => {
//           attachmentsMap[item.type] = item.file_url;
//         });
//       }

//       // 2. Create case
//       const payload = {
//         profileName: profile?.name ?? '',
//         caseTitle: aiData.case_title,
//         caseReason: aiData.case_reason,
//         caseSummary: aiData.case_summary,
//         selectedService,
//         attachments: attachmentsMap,
//       };

//       const createRes = await fetch('/api/create-assistance-case', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload),
//       });
//       const createJson = await createRes.json();
//       console.log('createJson?????????',createJson);

//       if (!createRes.ok || !createJson.success) {
//         const msg = createJson.error ?? createJson.message ?? createJson.error_message ?? '';
//         if (msg.toLowerCase().includes('not resolved') || msg.toLowerCase().includes('still open')) {
//           throw new Error('VALIDATION_ERROR_PREVIOUS_CASE');
//         }
//         throw new Error(msg || 'Failed to create case');
//       }

//       router.replace('/dashboard/assistance');
//     } catch (e) {
//       if (e.message === 'VALIDATION_ERROR_PREVIOUS_CASE') {
//         setError('VALIDATION_ERROR_PREVIOUS_CASE');
//       } else {
//         setError(e.message || t('submissionFailed'));
//       }
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // ---------- Navigation ----------
//   const canProceed = () => {
//     switch (step) {
//       case 0:
//         return !!selectedLanguage;
//       case 1:
//         return !!whoFor;
//       case 2:
//         return !!age;
//       case 3:
//         return !!municipality && !!barangay;
//       case 4:
//         return !!selectedService;
//       case 5:
//         // If Medical Assistance, check medical sub-steps
//         if (selectedService === 'Medical Assistance') {
//           switch (medicalStep) {
//             case 0: // Type selection
//               return !!medicalAssistanceType;
//             case 1: // Documents + Reason (combined)
//               return !!userReason.trim() && allDocumentsUploaded;
//             default:
//               return false;
//           }
//         }
//         // If Educational Assistance, check educational sub-steps
//         if (selectedService === 'Educational Assistance') {
//           switch (educationalStep) {
//             case 0: // School selection
//               return !!selectedSchool;
//             case 1: // Starting year selection
//               return !!startingYear.trim();
//             case 2: // Ending year selection
//               return !!endingYear.trim();
//             case 3: // Semester selection
//               return !!semester.trim();
//             case 4: // Course selection
//               return !!selectedCourse.trim();
//             case 5: // Assistance type selection
//               if (assistanceType === 'DSWD') {
//                 return !!dswdAssistanceType;
//               }
//               return !!assistanceType;
//             default:
//               // After educational steps, check reason and documents
//               return !!userReason.trim() && allDocumentsUploaded;
//           }
//         }
//         // If Burial Assistance, check documents + reason (combined)
//         if (selectedService === 'Burial Assistance (DSWD)') {
//           return !!userReason.trim() && allDocumentsUploaded;
//         }
//         // For other services, check reason and documents
//         return !!userReason.trim() && allDocumentsUploaded;
//       case 6:
//         return !!urgency;
//       case 7:
//         return true;
//       default:
//         return false;
//     }
//   };

//   const handleNext = () => {
//     if (step === 5 && selectedService === 'Medical Assistance') {
//       // Handle medical assistance sub-steps
//       if (medicalStep === 0 && canProceed()) {
//         // After type selection, move to documents + reason (combined)
//         setMedicalStep(1);
//         setError(null);
//         return;
//       } else if (medicalStep === 1 && canProceed()) {
//         // After documents + reason, move to urgency
//         setStep(6);
//         setError(null);
//         return;
//       }
//     }
//     if (step === 5 && selectedService === 'Educational Assistance') {
//       // Handle educational assistance sub-steps
//       if (educationalStep < 5 && canProceed()) {
//         setEducationalStep(educationalStep + 1);
//         setError(null);
//         return;
//       } else if (educationalStep === 5 && canProceed()) {
//         // Completed assistance type selection, move to reason/documents
//         setEducationalStep(6);
//         setError(null);
//         return;
//       }
//     }
//     if (step === 5 && selectedService === 'Burial Assistance (DSWD)') {
//       // Handle burial assistance - after documents + reason, move to urgency
//       if (burialStep === 0 && canProceed()) {
//         setStep(6);
//         setError(null);
//         return;
//       }
//     }
//     if (step < TOTAL_STEPS && canProceed()) {
//       setStep(step + 1);
//       setError(null);
//     }
//   };

//   const handleBack = () => {
//     if (step === 5 && selectedService === 'Medical Assistance' && medicalStep > 0) {
//       // Handle medical assistance sub-steps back navigation
//       setMedicalStep(medicalStep - 1);
//       setError(null);
//       return;
//     }
//     if (step === 6 && selectedService === 'Medical Assistance') {
//       // Going back from urgency to documents + reason for medical assistance
//       setMedicalStep(1);
//       setStep(5);
//       setError(null);
//       return;
//     }
//     if (step === 5 && selectedService === 'Educational Assistance' && educationalStep > 0) {
//       // Handle educational assistance sub-steps back navigation
//       if (educationalStep === 6) {
//         // Going back from reason/documents to assistance type
//         setEducationalStep(5);
//       } else {
//         setEducationalStep(educationalStep - 1);
//       }
//       setError(null);
//       return;
//     }
//       if (step === 6 && selectedService === 'Educational Assistance') {
//       // Going back from urgency to reason/documents for educational assistance
//       setEducationalStep(6);
//       setStep(5);
//       setError(null);
//       return;
//     }
//     if (step === 5 && selectedService === 'Burial Assistance (DSWD)' && burialStep > 0) {
//       // Handle burial assistance sub-steps back navigation
//       setBurialStep(burialStep - 1);
//       setError(null);
//       return;
//     }
//     if (step === 6 && selectedService === 'Burial Assistance (DSWD)') {
//       // Going back from urgency to documents + reason for burial assistance
//       setBurialStep(0);
//       setStep(5);
//       setError(null);
//       return;
//     }
//     if (step > 1) {
//       setStep(step - 1);
//       setError(null);
//       // Reset sub-steps when going back from step 5 to step 4
//       if (step === 5) {
//         if (selectedService === 'Educational Assistance') {
//           setEducationalStep(0);
//         } else if (selectedService === 'Medical Assistance') {
//           setMedicalStep(0);
//         } else if (selectedService === 'Burial Assistance (DSWD)') {
//           setBurialStep(0);
//         }
//       }
//     }
//   };

//   // ---------- Effects ----------
//   useEffect(() => {
//     if (municipality) {
//       const barangays = getBarangaysByMunicipality(municipality);
//       setAvailableBarangays(barangays);
//       if (barangays.length === 0) setBarangay('');
//     } else {
//       setAvailableBarangays([]);
//       setBarangay('');
//     }
//   }, [municipality]);

//   useEffect(() => {
//     if (step === 0 && chatMessages.length === 0) {
//       const msg = t('selectLanguageFirst');
//       addBotMessage(msg && msg !== 'selectLanguageFirst' ? msg : 'Please select your preferred language first', 300);
//     }
//   }, [step, chatMessages.length]);

//   useEffect(() => {
//     if (error === 'VALIDATION_ERROR_PREVIOUS_CASE') {
//       const timer = setTimeout(() => router.replace('/dashboard/assistance'), 10000);
//       return () => clearTimeout(timer);
//     }
//   }, [error, router]);


//   return (

//     <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen} >




//       {/* Chat Dialog */}

//       <DialogContent className="max-w-4xl w-full h-[90vh] flex flex-col p-0 !translate-x-[-50%] !translate-y-[-50%] !left-[50%] !top-[50%] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:!slide-out-to-left-0 data-[state=closed]:!slide-out-to-top-0 data-[state=open]:!slide-in-from-left-0 data-[state=open]:!slide-in-from-top-0">

//         <DialogHeader className="px-6 pt-6 pb-4 border-b">
//           <DialogTitle className="flex items-center gap-2">
//             <MessageCircle className="h-6 w-6 text-primary" />
//             {t('assistanceCase')}
//           </DialogTitle>
//           <DialogDescription>{t('chatWithAssistant')}</DialogDescription>
//         </DialogHeader>

//         {/* Chat Area */}
//         <div className="flex-1 overflow-y-auto p-6 space-y-4">
//           {/* Existing messages */}
//           {chatMessages.map((msg, idx) => (
//             <div
//               key={idx}
//               className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
//             >
//               <div
//                 className={`max-w-[80%] rounded-2xl px-4 py-3 ${msg.type === 'user'
//                   ? 'bg-primary text-primary-foreground rounded-br-sm'
//                   : 'bg-gray-100 text-gray-900 rounded-bl-sm'
//                   }`}
//               >
//                 <div className="flex items-start gap-2">
//                   {msg.type === 'bot' && <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />}
//                   <p className="text-sm leading-relaxed">{msg.message}</p>
//                 </div>
//               </div>
//             </div>
//           ))}

//           {/* Typing indicator */}
//           {showTyping && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3">
//                 <div className="flex items-center gap-2">
//                   <Sparkles className="h-5 w-5 text-primary" />
//                   <div className="flex gap-1">
//                     <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
//                     <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
//                     <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 0: Language */}
//           {step === 0 && !selectedLanguage && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div>
//                     <p className="text-sm text-gray-900 mb-3">{t('selectLanguageFirst')}</p>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                       {languageOptions.map((lang) => (
//                         <Button
//                           key={lang.code}
//                           type="button"
//                           variant="outline"
//                           size="sm"
//                           className="justify-start bg-white hover:bg-primary hover:text-primary-foreground"
//                           onClick={() => {
//                             setSelectedLanguage(lang.code);
//                             changeLanguage(lang.code);
//                             addUserMessage(lang.nativeName);
//                             // Use getTranslation directly with the selected language to ensure correct translation
//                             const gotItMessage = getTranslation('gotIt', lang.code);
//                             addBotMessage(gotItMessage, 500);
//                             // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                             setTimeout(() => {
//                             setStep(1);
//                             }, 1300);
//                           }}
//                         >
//                           <Globe className="mr-2 h-4 w-4" />
//                           <span className="mr-2">{lang.flag}</span>
//                           {lang.nativeName}
//                         </Button>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 1: Who For */}
//           {step === 1 && !whoFor && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div>
//                     <p className="text-sm text-gray-900 mb-3">{t('whoIsThisFor')}</p>
//                     <div className="flex flex-col gap-2">
//                       <Button
//                         type="button"
//                         variant="outline"
//                         size="sm"
//                         className="justify-start bg-white hover:bg-primary hover:text-primary-foreground"
//                         onClick={() => {
//                           setWhoFor(getT('myself'));
//                           addUserMessage(getT('myself'));
//                           addBotMessage(getT('gotIt'), 500);
//                           // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                           setTimeout(() => {
//                           setStep(2);
//                           }, 1300);
//                         }}
//                       >
//                         <User className="mr-2 h-4 w-4" />
//                         {t('myself')}
//                       </Button>
//                       <Button
//                         type="button"
//                         variant="outline"
//                         size="sm"
//                         className="justify-start bg-white hover:bg-primary hover:text-primary-foreground"
//                         onClick={() => {
//                           setWhoFor(getT('relative'));
//                           addUserMessage(getT('relative'));
//                           addBotMessage(getT('understand'), 500);
//                           // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                           setTimeout(() => {
//                           setStep(2);
//                           }, 1300);
//                         }}
//                       >
//                         <User className="mr-2 h-4 w-4" />
//                         {t('relative')}
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 2: Age */}
//           {step === 2 && !ageSubmitted && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div className="w-full">
//                     <p className="text-sm text-gray-900 mb-3">{t('enterAge')}</p>
//                     <Input
//                       type="number"
//                       min="0"
//                       max="120"
//                       value={age}
//                       onChange={(e) => setAge(e.target.value)}
//                       placeholder={t('enterAgePlaceholder')}
//                       className="text-sm border-gray-300 focus:border-primary"
//                       onKeyDown={(e) => {
//                         if (e.key === 'Enter' && age) {
//                           e.preventDefault();
//                           setAgeSubmitted(true);
//                           addUserMessage(age);
//                           addBotMessage(getT('gotIt'), 500);
//                           // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                           setTimeout(() => {
//                           setStep(3);
//                             setAgeSubmitted(false);
//                           }, 1300);
//                         }
//                       }}
//                     />
//                     <div className="flex justify-end mt-2">
//                       <Button
//                         type="button"
//                         size="sm"
//                         onClick={() => {
//                           if (age) {
//                             setAgeSubmitted(true);
//                             addUserMessage(age);
//                             addBotMessage(getT('gotIt'), 500);
//                             // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                             setTimeout(() => {
//                             setStep(3);
//                               setAgeSubmitted(false);
//                             }, 1300);
//                           }
//                         }}
//                         disabled={!age}
//                       >
//                         {t('continue')}
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 3: Municipality & Barangay */}
//           {step === 3 && (!municipality || !barangay) && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div className="w-full space-y-3">
//                     <p className="text-sm text-gray-900 mb-3">{t('selectMunicipality')}</p>
//                     <SearchableSelect
//                       options={GetAllMunicipalities.map((m) => ({ value: m.name, label: m.name }))}
//                       value={municipality}
//                       onValueChange={(value) => {
//                         setMunicipality(value);
//                         setBarangay('');
//                       }}
//                       placeholder={t('selectMunicipality')}
//                       searchPlaceholder={t('search')}
//                       className="w-full"
//                     />
//                     {municipality && (
//                       <>
//                         <p className="text-sm text-gray-900 mb-3">{t('selectBarangay')}</p>
//                         <SearchableSelect
//                           options={availableBarangays.map((b) => ({ value: b.name, label: b.name }))}
//                           value={barangay}
//                           onValueChange={(value) => {
//                             setBarangay(value);
//                             if (value) {
//                               addUserMessage(`${municipality}, ${value}`);
//                               addBotMessage(getT('gotIt'), 500);
//                               // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                               setTimeout(() => {
//                               setStep(4); // Next: Service Type
//                               }, 1300);
//                             }
//                           }}
//                           placeholder={t('selectBarangay')}
//                           searchPlaceholder={t('search')}
//                           className="w-full"
//                           disabled={!municipality}
//                         />
//                       </>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 4: Service Type */}
//           {step === 4 && !selectedService && !serviceSubmitted && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div>
//                     <p className="text-sm text-gray-900 mb-3">{t('selectServiceType')}</p>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                       {SERVICES.map((service) => (
//                         <Button
//                           key={service.value}
//                           type="button"
//                           variant="outline"
//                           size="sm"
//                           className="justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs"
//                           onClick={() => {
//                             setServiceSubmitted(true);
//                             setSelectedService(service.value);
//                             addUserMessage(service.label);
//                             if (service.value === 'Medical Assistance') {
//                             addBotMessage(getT('perfect').replace('{service}', service.label), 500);
//                               // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                               setTimeout(() => {
//                                 setMedicalStep(0); // Start with type selection
//                             setStep(5);
//                                 setServiceSubmitted(false);
//                               }, 1300);
//                             } else if (service.value === 'Educational Assistance') {
//                               addBotMessage(getT('perfect').replace('{service}', service.label), 500);
//                               // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                               setTimeout(() => {
//                                 setEducationalStep(0); // Start with school selection
//                                 setStep(5);
//                                 setServiceSubmitted(false);
//                               }, 1300);
//                             } else if (service.value === 'Burial Assistance (DSWD)') {
//                               addBotMessage(getT('perfect').replace('{service}', service.label), 500);
//                               // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                               setTimeout(() => {
//                                 setBurialStep(0); // Start with documents
//                                 setStep(5);
//                                 setServiceSubmitted(false);
//                               }, 1300);
//                             } else {
//                               addBotMessage(getT('perfect').replace('{service}', service.label), 500);
//                               // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                               setTimeout(() => {
//                                 setStep(5);
//                                 setServiceSubmitted(false);
//                               }, 1300);
//                             }
//                           }}
//                         >
//                           {service.label}
//                         </Button>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 5: Medical Assistance - Type Selection */}
//           {step === 5 && selectedService === 'Medical Assistance' && medicalStep === 0 && !medicalAssistanceTypeSubmitted && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div className="w-full">
//                     <p className="text-sm text-gray-900 mb-3">Which type of medical assistance do you need?</p>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                       <Button
//                         type="button"
//                         variant="outline"
//                         size="sm"
//                         className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${medicalAssistanceType === 'Medicine (DSWD)' ? 'bg-primary text-primary-foreground' : ''}`}
//                         onClick={() => {
//                           setMedicalAssistanceTypeSubmitted(true);
//                           setMedicalAssistanceType('Medicine (DSWD)');
//                           addUserMessage('Medicine (DSWD)');
//                           addBotMessage('Please upload the Prescription.', 500);
//                           // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                           setTimeout(() => {
//                             setMedicalStep(1);
//                             setMedicalAssistanceTypeSubmitted(false);
//                           }, 1300);
//                         }}
//                       >
//                         <div className="flex flex-col items-start">
//                           <span className="font-semibold">Medicine (DSWD)</span>
//                         </div>
//                       </Button>
//                       <Button
//                         type="button"
//                         variant="outline"
//                         size="sm"
//                         className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${medicalAssistanceType === 'Hospital (DOH / DSWD – rare)' ? 'bg-primary text-primary-foreground' : ''}`}
//                         onClick={() => {
//                           setMedicalAssistanceTypeSubmitted(true);
//                           setMedicalAssistanceType('Hospital (DOH / DSWD – rare)');
//                           addUserMessage('Hospital (DOH / DSWD – rare)');
//                           addBotMessage('Please upload the Statement of Account from the Hospital.', 500);
//                           // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                           setTimeout(() => {
//                             setMedicalStep(1);
//                             setMedicalAssistanceTypeSubmitted(false);
//                           }, 1300);
//                         }}
//                       >
//                         <div className="flex flex-col items-start">
//                           <span className="font-semibold">Hospital (DOH / DSWD – rare)</span>
//                         </div>
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 5: Medical Assistance - Documents + Reason */}
//           {step === 5 && selectedService === 'Medical Assistance' && medicalStep === 1 && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div className="w-full">
//                     <p className="text-sm text-gray-900 mb-3">{t('enterReasonDescription')}</p>
//                     <Textarea
//                       rows={4}
//                       value={userReason}
//                       onChange={(e) => setUserReason(e.target.value)}
//                       placeholder={t('reasonDescriptionPlaceholder')}
//                       className="resize-none text-sm border-gray-300 focus:border-primary mb-4"
//                       onKeyDown={(e) => {
//                         if (e.key === 'Enter' && !e.shiftKey && userReason.trim() && allDocumentsUploaded) {
//                           e.preventDefault();
//                           addUserMessage(userReason);
//                           addBotMessage(getT('thankYouForSharing'), 500);
//                           // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                           setTimeout(() => {
//                             setStep(6);
//                           }, 1300);
//                         }
//                       }}
//                     />
                    
//                     <p className="text-sm text-gray-900 mb-3">
//                       {medicalAssistanceType === 'Medicine (DSWD)' 
//                         ? 'Please upload the Prescription.' 
//                         : 'Please upload the Statement of Account from the Hospital.'}
//                     </p>
//                     {requiredDocs.length > 0 && (
//                       <div className="space-y-2">
//                         {requiredDocs.map((document) => (
//                           <div key={document.file_type} className="border border-gray-200 rounded-lg p-3 bg-white">
//                             <div className="flex items-center justify-between mb-2">
//                               <span className="font-medium text-sm text-gray-900">{document.file_type}</span>
//                               {uploadStatus[document.file_type] === 'success' && (
//                                 <span className="text-green-600 text-xs flex items-center gap-1">
//                                   <CheckCircle className="h-3 w-3" />
//                                   Uploaded
//                                 </span>
//                               )}
//                               {uploadStatus[document.file_type] === 'uploading' && (
//                                 <span className="text-blue-600 text-xs flex items-center gap-1">
//                                   <Loader2 className="h-3 w-3 animate-spin" /> Uploading...
//                                 </span>
//                               )}
//                             </div>
//                             <input
//                               type="file"
//                               accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
//                               onChange={(e) => handleLocalUpload(e.target.files?.[0], document.file_type)}
//                               className="w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
//                             />
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                     <div className="flex justify-end mt-3">
//                       <Button
//                         type="button"
//                         size="sm"
//                         onClick={() => {
//                           if (userReason.trim() && allDocumentsUploaded) {
//                             addUserMessage(userReason);
//                             addBotMessage(getT('thankYouForSharing'), 500);
//                             // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                             setTimeout(() => {
//                               setStep(6);
//                             }, 1300);
//                           }
//                         }}
//                         disabled={!userReason.trim() || !allDocumentsUploaded}
//                       >
//                         {t('continue')}
//                       </Button>
//                     </div>
//                     {requiredDocs.length > 0 && !allDocumentsUploaded && (
//                       <p className="text-xs text-amber-600 mt-2 text-right">
//                         {t('pleaseUploadAllRequiredDocuments') || 'Please upload all required documents to continue'}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 5: Burial Assistance - Documents + Reason */}
//           {step === 5 && selectedService === 'Burial Assistance (DSWD)' && burialStep === 0 && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div className="w-full">
//                     <p className="text-sm text-gray-900 mb-3">{t('enterReasonDescription')}</p>
//                     <Textarea
//                       rows={4}
//                       value={userReason}
//                       onChange={(e) => setUserReason(e.target.value)}
//                       placeholder={t('reasonDescriptionPlaceholder')}
//                       className="resize-none text-sm border-gray-300 focus:border-primary mb-4"
//                       onKeyDown={(e) => {
//                         if (e.key === 'Enter' && !e.shiftKey && userReason.trim() && allDocumentsUploaded) {
//                           e.preventDefault();
//                           addUserMessage(userReason);
//                           addBotMessage(getT('thankYouForSharing'), 500);
//                           // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                           setTimeout(() => {
//                             setStep(6);
//                           }, 1300);
//                         }
//                       }}
//                     />
                    
//                     <p className="text-sm text-gray-900 mb-3">Please upload the Death Certificate.</p>
//                     {requiredDocs.length > 0 && (
//                       <div className="space-y-2">
//                         {requiredDocs.map((document) => (
//                           <div key={document.file_type} className="border border-gray-200 rounded-lg p-3 bg-white">
//                             <div className="flex items-center justify-between mb-2">
//                               <span className="font-medium text-sm text-gray-900">{document.file_type}</span>
//                               {uploadStatus[document.file_type] === 'success' && (
//                                 <span className="text-green-600 text-xs flex items-center gap-1">
//                                   <CheckCircle className="h-3 w-3" />
//                                   Uploaded
//                                 </span>
//                               )}
//                               {uploadStatus[document.file_type] === 'uploading' && (
//                                 <span className="text-blue-600 text-xs flex items-center gap-1">
//                                   <Loader2 className="h-3 w-3 animate-spin" /> Uploading...
//                                 </span>
//                               )}
//                             </div>
//                             <input
//                               type="file"
//                               accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
//                               onChange={(e) => handleLocalUpload(e.target.files?.[0], document.file_type)}
//                               className="w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
//                             />
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                     <div className="flex justify-end mt-3">
//                       <Button
//                         type="button"
//                         size="sm"
//                         onClick={() => {
//                           if (userReason.trim() && allDocumentsUploaded) {
//                             addUserMessage(userReason);
//                             addBotMessage(getT('thankYouForSharing'), 500);
//                             setStep(6);
//                           }
//                         }}
//                         disabled={!userReason.trim() || !allDocumentsUploaded}
//                       >
//                         {t('continue')}
//                       </Button>
//                     </div>
//                     {requiredDocs.length > 0 && !allDocumentsUploaded && (
//                       <p className="text-xs text-amber-600 mt-2 text-right">
//                         {t('pleaseUploadAllRequiredDocuments') || 'Please upload all required documents to continue'}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 5: Educational Assistance - School Selection */}
//           {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 0 && !schoolSubmitted && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div className="w-full">
//                     <p className="text-sm text-gray-900 mb-3">Which school are you applying to?</p>
//                     <SearchableSelect
//                       options={collageList.map((college) => ({
//                         value: college.college,
//                         label: college.college,
//                       }))}
//                       value={selectedSchool}
//                       onValueChange={(value) => {
//                         setSelectedSchool(value);
//                         if (value) {
//                           setSchoolSubmitted(true);
//                           addUserMessage(value);
//                           addBotMessage(getT('gotIt'), 500);
//                           // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                           setTimeout(() => {
//                             setEducationalStep(1);
//                             setSchoolSubmitted(false);
//                           }, 1300);
//                         }
//                       }}
//                       placeholder="Search and select school..."
//                       searchPlaceholder="Type to search schools..."
//                       className="w-full"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 5: Educational Assistance - Starting Year Selection */}
//           {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 1 && !startingYearSubmitted && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div className="w-full">
//                     <p className="text-sm text-gray-900 mb-3">What is the starting year?</p>
//                     <Input
//                       type="text"
//                       value={startingYear}
//                       onChange={(e) => setStartingYear(e.target.value)}
//                       placeholder="e.g., 2024, 2025, etc."
//                       className="text-sm border-gray-300 focus:border-primary"
//                       onKeyDown={(e) => {
//                         if (e.key === 'Enter' && startingYear.trim()) {
//                           e.preventDefault();
//                           setStartingYearSubmitted(true);
//                           addUserMessage(`Starting Year: ${startingYear}`);
//                           addBotMessage(getT('gotIt'), 500);
//                           // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                           setTimeout(() => {
//                             setEducationalStep(2);
//                             setStartingYearSubmitted(false);
//                           }, 1300);
//                         }
//                       }}
//                     />
//                     <div className="flex justify-end mt-2">
//                       <Button
//                         type="button"
//                         size="sm"
//                         onClick={() => {
//                           if (startingYear.trim()) {
//                             setStartingYearSubmitted(true);
//                             addUserMessage(`Starting Year: ${startingYear}`);
//                             addBotMessage(getT('gotIt'), 500);
//                             // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                             setTimeout(() => {
//                               setEducationalStep(2);
//                               setStartingYearSubmitted(false);
//                             }, 1300);
//                           }
//                         }}
//                         disabled={!startingYear.trim()}
//                       >
//                         {t('continue')}
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 5: Educational Assistance - Ending Year Selection */}
//           {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 2 && !endingYearSubmitted && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div className="w-full">
//                     <p className="text-sm text-gray-900 mb-3">What is the ending year?</p>
//                     <Input
//                       type="text"
//                       value={endingYear}
//                       onChange={(e) => setEndingYear(e.target.value)}
//                       placeholder="e.g., 2028, 2029, etc."
//                       className="text-sm border-gray-300 focus:border-primary"
//                       onKeyDown={(e) => {
//                         if (e.key === 'Enter' && endingYear.trim()) {
//                           e.preventDefault();
//                           setEndingYearSubmitted(true);
//                           addUserMessage(`Ending Year: ${endingYear}`);
//                           addBotMessage(getT('gotIt'), 500);
//                           // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                           setTimeout(() => {
//                             setEducationalStep(3);
//                             setEndingYearSubmitted(false);
//                           }, 1300);
//                         }
//                       }}
//                     />
//                     <div className="flex justify-end mt-2">
//                       <Button
//                         type="button"
//                         size="sm"
//                         onClick={() => {
//                           if (endingYear.trim()) {
//                             setEndingYearSubmitted(true);
//                             addUserMessage(`Ending Year: ${endingYear}`);
//                             addBotMessage(getT('gotIt'), 500);
//                             // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                             setTimeout(() => {
//                               setEducationalStep(3);
//                               setEndingYearSubmitted(false);
//                             }, 1300);
//                           }
//                         }}
//                         disabled={!endingYear.trim()}
//                       >
//                         {t('continue')}
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 5: Educational Assistance - Semester Selection (Master's) */}
//           {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 3 && !semesterSubmitted && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div className="w-full">
//                     <p className="text-sm text-gray-900 mb-3">What semester? (Master's separate)</p>
//                     <Input
//                       type="text"
//                       value={semester}
//                       onChange={(e) => setSemester(e.target.value)}
//                       placeholder="e.g., 1st Semester, 2nd Semester, Full Year, etc."
//                       className="text-sm border-gray-300 focus:border-primary"
//                       onKeyDown={(e) => {
//                         if (e.key === 'Enter' && semester.trim()) {
//                           e.preventDefault();
//                           setSemesterSubmitted(true);
//                           addUserMessage(`Semester: ${semester}`);
//                           addBotMessage(getT('gotIt'), 500);
//                           // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                           setTimeout(() => {
//                             setEducationalStep(4);
//                             setSemesterSubmitted(false);
//                           }, 1300);
//                         }
//                       }}
//                     />
//                     <div className="flex justify-end mt-2">
//                       <Button
//                         type="button"
//                         size="sm"
//                         onClick={() => {
//                           if (semester.trim()) {
//                             setSemesterSubmitted(true);
//                             addUserMessage(`Semester: ${semester}`);
//                             addBotMessage(getT('gotIt'), 500);
//                             // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                             setTimeout(() => {
//                               setEducationalStep(4);
//                               setSemesterSubmitted(false);
//                             }, 1300);
//                           }
//                         }}
//                         disabled={!semester.trim()}
//                       >
//                         {t('continue')}
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 5: Educational Assistance - Course Selection */}
//           {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 4 && !courseSubmitted && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div className="w-full">
//                     <p className="text-sm text-gray-900 mb-3">What course are you applying for?</p>
//                     <Input
//                       type="text"
//                       value={selectedCourse}
//                       onChange={(e) => setSelectedCourse(e.target.value)}
//                       placeholder="e.g., Bachelor of Science in Computer Science, Nursing, etc."
//                       className="text-sm border-gray-300 focus:border-primary"
//                       onKeyDown={(e) => {
//                         if (e.key === 'Enter' && selectedCourse.trim()) {
//                           e.preventDefault();
//                           setCourseSubmitted(true);
//                           addUserMessage(selectedCourse);
//                           addBotMessage(getT('gotIt'), 500);
//                           // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                           setTimeout(() => {
//                             setEducationalStep(5);
//                             setCourseSubmitted(false);
//                           }, 1300);
//                         }
//                       }}
//                     />
//                     <div className="flex justify-end mt-2">
//                       <Button
//                         type="button"
//                         size="sm"
//                         onClick={() => {
//                           if (selectedCourse.trim()) {
//                             setCourseSubmitted(true);
//                             addUserMessage(selectedCourse);
//                             addBotMessage(getT('gotIt'), 500);
//                             // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                             setTimeout(() => {
//                               setEducationalStep(5);
//                               setCourseSubmitted(false);
//                             }, 1300);
//                           }
//                         }}
//                         disabled={!selectedCourse.trim()}
//                       >
//                         {t('continue')}
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 5: Educational Assistance - Assistance Type Selection */}
//           {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 5 && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div className="w-full">
//                     <p className="text-sm text-gray-900 mb-3">Which type of educational assistance are you applying for?</p>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
//                       <Button
//                         type="button"
//                         variant="outline"
//                         size="sm"
//                         className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${assistanceType === 'DSWD' ? 'bg-primary text-primary-foreground' : ''}`}
//                         onClick={() => {
//                           setAssistanceType('DSWD');
//                           addUserMessage('DSWD (Educational Assistance)');
//                         }}
//                       >
//                         <div className="flex flex-col items-start">
//                           <span className="font-semibold">DSWD (Educational Assistance)</span>
//                           <span className="text-xs opacity-75 font-normal">Small amounts</span>
//                         </div>
//                       </Button>
//                       <Button
//                         type="button"
//                         variant="outline"
//                         size="sm"
//                         className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${assistanceType === 'CHED' ? 'bg-primary text-primary-foreground' : ''}`}
//                         onClick={() => {
//                           setAssistanceType('CHED');
//                           addUserMessage('CHED (Scholarship)');
//                           addBotMessage('This gives actual multi-year scholarship.', 500);
//                           // CHED doesn't need sub-selection, wait for bot message to complete (500ms delay + 800ms typing = 1300ms) then move to next step
//                           setTimeout(() => {
//                             setEducationalStep(6);
//                           }, 1300);
//                         }}
//                       >
//                         <div className="flex flex-col items-start">
//                           <span className="font-semibold">CHED (Commission on Higher Education Scholarships)</span>
//                           <span className="text-xs opacity-75 font-normal">This gives actual multi-year scholarship</span>
//                         </div>
//                       </Button>
//                     </div>
                    
//                     {/* DSWD Sub-options */}
//                     {assistanceType === 'DSWD' && (
//                       <div className="mt-3 space-y-2">
//                         <p className="text-xs text-gray-600 mb-2">(DSWD can only offer small amounts)</p>
//                         <Button
//                           type="button"
//                           variant="outline"
//                           size="sm"
//                           className={`w-full justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${dswdAssistanceType === 'Thesis' ? 'bg-primary text-primary-foreground' : ''}`}
//                           onClick={() => {
//                             setDswdAssistanceType('Thesis');
//                             addUserMessage('Thesis Assistance');
//                             addBotMessage(getT('gotIt'), 500);
//                             // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                             setTimeout(() => {
//                               setEducationalStep(6);
//                             }, 1300);
//                           }}
//                         >
//                           1. Thesis Assistance
//                         </Button>
//                         <Button
//                           type="button"
//                           variant="outline"
//                           size="sm"
//                           className={`w-full justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${dswdAssistanceType === 'OJT' ? 'bg-primary text-primary-foreground' : ''}`}
//                           onClick={() => {
//                             setDswdAssistanceType('OJT');
//                             addUserMessage('On-The-Job Training Assistance');
//                             addBotMessage(getT('gotIt'), 500);
//                             // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                             setTimeout(() => {
//                               setEducationalStep(6);
//                             }, 1300);
//                           }}
//                         >
//                           2. On-The-Job Training Assistance
//                         </Button>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 5: Reason + Documents (for all services except Medical and Burial Assistance, or after educational steps) */}
//           {step === 5 && 
//            selectedService !== 'Medical Assistance' && 
//            selectedService !== 'Burial Assistance (DSWD)' && 
//            (selectedService !== 'Educational Assistance' || educationalStep === 6) && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div className="w-full">
//                     <p className="text-sm text-gray-900 mb-3">{t('enterReasonDescription')}</p>
//                     <Textarea
//                       rows={4}
//                       value={userReason}
//                       onChange={(e) => setUserReason(e.target.value)}
//                       placeholder={t('reasonDescriptionPlaceholder')}
//                       className="resize-none text-sm border-gray-300 focus:border-primary"
//                       onKeyDown={(e) => {
//                         if (e.key === 'Enter' && !e.shiftKey && userReason.trim() && allDocumentsUploaded) {
//                           e.preventDefault();
//                           addUserMessage(userReason);
//                           addBotMessage(getT('thankYouForSharing'), 500);
//                           // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                           setTimeout(() => {
//                           setStep(6);
//                           }, 1300);
//                         }
//                       }}
//                     />

//                     {/* Required Documents */}
//                     {selectedService && requiredDocs.length > 0 && (
//                       <div className="mt-4">
//                         <p className="text-sm text-gray-900 mb-3">{t('uploadRequiredDocuments')}</p>
//                         <div className="space-y-2">
//                           {requiredDocs.map((document) => (
//                             <div key={document.file_type} className="border border-gray-200 rounded-lg p-3 bg-white">
//                               <div className="flex items-center justify-between mb-2">
//                                 <span className="font-medium text-sm text-gray-900">{document.file_type}</span>
//                                 {uploadStatus[document.file_type] === 'success' && (
//                                   <span className="text-green-600 text-xs flex items-center gap-1">
//                                     <CheckCircle className="h-3 w-3" />
//                                     Uploaded
//                                   </span>
//                                 )}
//                                 {uploadStatus[document.file_type] === 'uploading' && (
//                                   <span className="text-blue-600 text-xs flex items-center gap-1">
//                                     <Loader2 className="h-3 w-3 animate-spin" /> Uploading...
//                                   </span>
//                                 )}
//                               </div>
//                               <input
//                                 type="file"
//                                 accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
//                                 onChange={(e) => handleLocalUpload(e.target.files?.[0], document.file_type)}
//                                 className="w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
//                               />
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     )}

//                     <div className="flex justify-end mt-2">
//                       <Button
//                         type="button"
//                         size="sm"
//                         onClick={() => {
//                           if (userReason.trim() && allDocumentsUploaded) {
//                             addUserMessage(userReason);
//                             addBotMessage(getT('thankYouForSharing'), 500);
//                             // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                             setTimeout(() => {
//                             setStep(6);
//                             }, 1300);
//                           }
//                         }}
//                         disabled={!userReason.trim() || !allDocumentsUploaded}
//                       >
//                         {t('continue')}
//                       </Button>
//                     </div>
//                     {requiredDocs.length > 0 && !allDocumentsUploaded && (
//                       <p className="text-xs text-amber-600 mt-2 text-right">
//                         {t('pleaseUploadAllRequiredDocuments') || 'Please upload all required documents to continue'}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 6: Urgency */}
//           {step === 6 && !urgency && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div>
//                     <p className="text-sm text-gray-900 mb-3">{t('howUrgentIsThis')}</p>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                       {URGENCY_LEVELS.map((level) => (
//                         <Button
//                           key={level.value}
//                           type="button"
//                           variant="outline"
//                           size="sm"
//                           className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${urgency === level.value ? `${level.color} text-white` : ''
//                             }`}
//                           onClick={() => {
//                             setUrgency(level.value);
//                             addUserMessage(level.label);
//                             addBotMessage(getT('noted').replace('{urgency}', level.label), 500);
//                             // Wait for bot message to complete (500ms delay + 800ms typing = 1300ms)
//                             setTimeout(() => {
//                             setStep(7);
//                             }, 1300);
//                           }}
//                         >
//                           <div className="flex flex-col items-start">
//                             <span className="font-semibold">{level.label}</span>
//                             <span className="text-xs opacity-90">{level.description}</span>
//                           </div>
//                         </Button>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 7: Generate AI */}
//           {step === 7 && !aiData.case_title && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div>
//                     <p className="text-sm text-gray-900 mb-3">{t('perfectAllInfo')}</p>
//                     <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2 text-xs">
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">{t('whoIsThisFor')}:</span>
//                         <span className="font-medium">{whoFor}</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">{t('age')}:</span>
//                         <span className="font-medium">{age}</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">{t('municipality')}:</span>
//                         <span className="font-medium">{municipality}</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">{t('barangay')}:</span>
//                         <span className="font-medium">{barangay}</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">{t('selectServiceType')}:</span>
//                         <span className="font-medium">
//                           {SERVICES.find((s) => s.value === selectedService)?.label ?? selectedService}
//                         </span>
//                       </div>
//                       {selectedService === 'Medical Assistance' && medicalAssistanceType && (
//                         <div className="flex justify-between">
//                           <span className="text-gray-600">Medical Type:</span>
//                           <span className="font-medium">{medicalAssistanceType}</span>
//                         </div>
//                       )}
//                       {selectedService === 'Educational Assistance' && (
//                         <>
//                           {selectedSchool && (
//                             <div className="flex justify-between">
//                               <span className="text-gray-600">School:</span>
//                               <span className="font-medium">{selectedSchool}</span>
//                             </div>
//                           )}
//                           {startingYear && (
//                             <div className="flex justify-between">
//                               <span className="text-gray-600">Starting Year:</span>
//                               <span className="font-medium">{startingYear}</span>
//                             </div>
//                           )}
//                           {endingYear && (
//                             <div className="flex justify-between">
//                               <span className="text-gray-600">Ending Year:</span>
//                               <span className="font-medium">{endingYear}</span>
//                             </div>
//                           )}
//                           {semester && (
//                             <div className="flex justify-between">
//                               <span className="text-gray-600">Semester:</span>
//                               <span className="font-medium">{semester}</span>
//                             </div>
//                           )}
//                           {selectedCourse && (
//                             <div className="flex justify-between">
//                               <span className="text-gray-600">Course:</span>
//                               <span className="font-medium">{selectedCourse}</span>
//                             </div>
//                           )}
//                           {assistanceType && (
//                             <div className="flex justify-between">
//                               <span className="text-gray-600">Assistance Type:</span>
//                               <span className="font-medium">
//                                 {assistanceType}
//                                 {assistanceType === 'DSWD' && dswdAssistanceType && ` - ${dswdAssistanceType === 'Thesis' ? 'Thesis Assistance' : 'On-The-Job Training Assistance'}`}
//                                 {assistanceType === 'CHED' && ' (Scholarship)'}
//                               </span>
//                             </div>
//                           )}
//                         </>
//                       )}
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">{t('howUrgentIsThis')}:</span>
//                         <span className="font-medium">{urgency}</span>
//                       </div>
//                     </div>

//                     {!generating && (
//                       <div className="mt-3">
//                         <Button type="button" size="sm" onClick={handleGenerate} disabled={generating}>
//                           <Sparkles className="mr-2 h-4 w-4" />
//                           {t('generateCaseDetails')}
//                         </Button>
//                       </div>
//                     )}
//                     {generating && (
//                       <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
//                         <Loader2 className="h-4 w-4 animate-spin" />
//                         <span>{t('generatingCaseDetails')}</span>
//                       </div>
//                     )}
//                     {error && (
//                       <Alert variant="destructive" className="mt-3">
//                         <AlertCircle className="h-4 w-4" />
//                         <AlertDescription>{String(error)}</AlertDescription>
//                       </Alert>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Step 7: Review & Edit */}
//           {step === 7 && aiData.case_title && (
//             <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div className="w-full">
//                     <p className="text-sm text-gray-900 mb-3">{t('reviewCaseDetails')}</p>
//                     <div className="space-y-3 bg-white rounded-lg p-3 border border-gray-200">
//                       <div className="space-y-1">
//                         <Label htmlFor="case_title" className="text-xs font-semibold text-gray-700">
//                           {t('caseTitle')}
//                         </Label>
//                         <Input
//                           id="case_title"
//                           value={aiData.case_title}
//                           onChange={(e) => setAiData((prev) => ({ ...prev, case_title: e.target.value }))}
//                           className="text-sm h-9"
//                         />
//                       </div>
//                       <div className="space-y-1">
//                         <Label htmlFor="case_reason" className="text-xs font-semibold text-gray-700">
//                           {t('reason')}
//                         </Label>
//                         <Input
//                           id="case_reason"
//                           value={aiData.case_reason}
//                           onChange={(e) => setAiData((prev) => ({ ...prev, case_reason: e.target.value }))}
//                           className="text-sm h-9"
//                         />
//                       </div>
//                       <div className="space-y-1">
//                         <Label htmlFor="case_summary" className="text-xs font-semibold text-gray-700">
//                           {t('caseSummary')}
//                         </Label>
//                         <Textarea
//                           id="case_summary"
//                           rows={3}
//                           value={aiData.case_summary}
//                           onChange={(e) => setAiData((prev) => ({ ...prev, case_summary: e.target.value }))}
//                           className="resize-none text-sm"
//                         />
//                       </div>
//                     </div>
//                     <div className="flex gap-2 mt-3">
//                       <Button
//                         type="button"
//                         variant="secondary"
//                         size="sm"
//                         onClick={handleRegenerate}
//                         disabled={generating}
//                       >
//                         {generating ? (
//                           <>
//                             <Loader2 className="mr-2 h-3 w-3 animate-spin" /> {t('regenerating')}
//                           </>
//                         ) : (
//                           <>
//                             <Sparkles className="mr-2 h-3 w-3" /> {t('regenerate')}
//                           </>
//                         )}
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Submit */}
//           {step === 7 && aiData.case_title && !error && (
//             <div className="flex justify-start mt-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
//               <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
//                 <div className="flex items-start gap-2">
//                   <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//                   <div>
//                     <p className="text-sm text-gray-900 mb-3">{t('onceReviewedUploaded')}</p>
//                     <div className="flex gap-2">
//                       <Button type="button" variant="outline" size="sm" onClick={() => router.back()} disabled={submitting}>
//                         {t('cancel')}
//                       </Button>
//                       <Button type="button" size="sm" onClick={handleSubmit} disabled={submitting}>
//                         {submitting ? (
//                           <>
//                             <Loader2 className="mr-2 h-3 w-3 animate-spin" /> {t('submittingCase')}
//                           </>
//                         ) : (
//                           t('submitCase')
//                         )}
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//         </div>

//         {/* Progress Bar */}
//         <div className="border-t border-gray-200 p-4 bg-gray-50">
//           <div className="space-y-2">
//             <Progress value={progressPercentage} className="h-2" />
//             <div className="flex justify-between text-xs text-gray-500">
//               <span>{Math.round(progressPercentage)}% Complete</span>
//               <span>
//                 Step {step + 1} of {TOTAL_STEPS}
//               </span>
//             </div>
//           </div>
//         </div>
//       </DialogContent>



//       {/* Error/Warning Dialog */}
//       <Dialog open={!!error} onOpenChange={(open) => {
//         if (!open) {
//           setError(null);
//           if (error === 'VALIDATION_ERROR_PREVIOUS_CASE') {
//             router.replace('/dashboard/assistance');
//           }
//         }
//       }}>
//         <DialogContent className="sm:max-w-[425px] flex flex-col !translate-x-[-50%] !translate-y-[-50%] !left-[50%] !top-[50%] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:!slide-out-to-left-0 data-[state=closed]:!slide-out-to-top-0 data-[state=open]:!slide-in-from-left-0 data-[state=open]:!slide-in-from-top-0">
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-2">
//               {error === 'VALIDATION_ERROR_PREVIOUS_CASE' ? (
//                 <>
//                   <AlertCircle className="h-5 w-5 text-amber-600" />
//                   <span className="text-amber-900">{t('previousCaseNotResolved')}</span>
//                 </>
//               ) : (
//                 <>
//                   <AlertCircle className="h-5 w-5 text-red-600" />
//                   <span className="text-red-900">{t('error') || 'Error'}</span>
//                 </>
//               )}
//             </DialogTitle>
//             <DialogDescription className="pt-2">
//               {error === 'VALIDATION_ERROR_PREVIOUS_CASE' ? (
//                 <div className="space-y-3 text-left">
//                   <p className="text-sm text-gray-700">{t('previousCaseNotResolvedMessage')}</p>
//                   <p className="text-xs text-amber-700 italic">
//                     {t('redirecting') || 'Redirecting to assistance page in 10 seconds...'}
//                   </p>
//                 </div>
//               ) : (
//                 <p className="text-sm text-gray-700">{String(error)}</p>
//               )}
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter>
//             <Button
//               type="button"
//               variant={error === 'VALIDATION_ERROR_PREVIOUS_CASE' ? 'default' : 'destructive'}
//               onClick={() => {
//                 setError(null);
//                 if (error === 'VALIDATION_ERROR_PREVIOUS_CASE') {
//                   router.replace('/dashboard/assistance');
//                 }
//               }}
//             >
//               {error === 'VALIDATION_ERROR_PREVIOUS_CASE' ? t('ok') || 'OK' : t('close') || 'Close'}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </Dialog>
//   );
// }