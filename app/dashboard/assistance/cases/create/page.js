'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Loader2,
  CheckCircle,
  AlertCircle,
  User,
  Sparkles,
  MessageCircle,
  Globe,
  ChevronLeft,
  CalendarIcon,
} from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { SERVICE_DOCUMENT_MAP } from '@/lib/constants/document-requirements';
import { useUserStore } from '@/lib/store';
import { useLanguage } from '@/contexts/LanguageContext';
import { t, getTranslation } from '@/lib/translations';
import { SearchableSelect } from '@/components/ui/searchable-select';
import {
  GetAllMunicipalities,
  BarangayMunicipalityofBanaybanay,
  BarangayMunicipalityofLupon,
  BarangayMunicipalityofSanIsidro,
  BarangayMunicipalityofGovernorGeneroso,
  BarangayCityofMati,
} from '@/lib/constants/municipalities';
import { collageList } from '@/lib/collage-list/collage-list';
import { DOH_HOSPITAL_LIST } from '@/lib/doh-hospital-list/doh-hospital-list';

const languageOptions = [
  { code: 'en', name: 'English', nativeName: 'English', flag: 'US' },
  { code: 'fil', name: 'Filipino', nativeName: 'Filipino', flag: 'PH' },
  { code: 'ceb', name: 'Cebuano', nativeName: 'Cebuano', flag: 'PH' },

];

// Public OpenAI key (client-side only)
const getPublicOpenAIKey = () => {
  if (typeof window === 'undefined') return '';
  return (
    process?.env?.NEXT_PUBLIC_VITE_OPENAI_API_KEY ||
    process?.env?.NEXT_PUBLIC_OPENAI_API_KEY ||
    ''
  );
};

const SERVICES = [
  { label: 'Medical Assistance', value: 'Medical Assistance' },
  { label: 'Educational Assistance', value: 'Educational Assistance' },
  { label: 'Burial Assistance', value: 'Burial Assistance' },
];

const URGENCY_LEVELS = [
  { value: 'Low', label: 'Low', description: 'Can wait a few weeks', color: 'bg-green-500' },
  { value: 'Medium', label: 'Medium', description: 'Needs attention within a week', color: 'bg-yellow-500' },
  { value: 'High', label: 'High', description: 'Urgent - needs immediate attention', color: 'bg-orange-500' },
  { value: 'Critical', label: 'Critical', description: 'Emergency - requires immediate action', color: 'bg-red-500' },
];

const TOTAL_STEPS = 8; // Previous Assistance step removed

export default function CreateCasePage({ isDialogOpen,
  setIsDialogOpen, onCaseCreated }) {
  const router = useRouter();
  const { profile } = useUserStore();
  const { language, changeLanguage } = useLanguage();

  // ---------- State ----------
  const [step, setStep] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState('');

  // Helper function to get translation with current language
  const getT = useMemo(() => {
    return (key) => {
      const currentLang = selectedLanguage || language;
      return getTranslation(key, currentLang);
    };
  }, [selectedLanguage, language]);
  const [whoFor, setWhoFor] = useState('');
  const [age, setAge] = useState('');
  const [ageSubmitted, setAgeSubmitted] = useState(false);
  const [dateOfBirth, setDateOfBirth] = useState(''); // Date of birth for "myself"
  const [relativeName, setRelativeName] = useState('');
  const [relativeDob, setRelativeDob] = useState('');
  const [relativeInfoSubmitted, setRelativeInfoSubmitted] = useState(false);
  const [municipality, setMunicipality] = useState('');
  const [barangay, setBarangay] = useState('');
  const [availableBarangays, setAvailableBarangays] = useState([]);
  const [selectedService, setSelectedService] = useState('');
  const [serviceSubmitted, setServiceSubmitted] = useState(false);
  const [userReason, setUserReason] = useState('');
  const [urgency, setUrgency] = useState('');
  // Medical Assistance fields
  const [medicalAssistanceType, setMedicalAssistanceType] = useState(''); // 'Medicine (DSWD)' or 'Hospital (DOH / DSWD – rare)'
  const [medicalAssistanceTypeSubmitted, setMedicalAssistanceTypeSubmitted] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState(''); // Selected hospital from DOH_HOSPITAL_LIST
  const [hospitalSubmitted, setHospitalSubmitted] = useState(false);
  const [medicalStep, setMedicalStep] = useState(0); // Track medical sub-steps: 0=type selection, 1=hospital selection (if Hospital type), 2=documents
  // Educational Assistance fields
  const [selectedSchool, setSelectedSchool] = useState('');
  const [schoolSubmitted, setSchoolSubmitted] = useState(false);
  const [institutionName, setInstitutionName] = useState(''); // For schools not in collageList
  const [institutionNameSubmitted, setInstitutionNameSubmitted] = useState(false);
  const [academicSystem, setAcademicSystem] = useState(''); // 'Semester' or 'Annual'
  const [academicSystemSubmitted, setAcademicSystemSubmitted] = useState(false);
  const [startingYear, setStartingYear] = useState('');
  const [startingYearSubmitted, setStartingYearSubmitted] = useState(false);
  const [endingYear, setEndingYear] = useState('');
  const [endingYearSubmitted, setEndingYearSubmitted] = useState(false);
  const [numberOfSemesters, setNumberOfSemesters] = useState(''); // For Semester System only
  const [numberOfSemestersSubmitted, setNumberOfSemestersSubmitted] = useState(false);
  const [degreeLevel, setDegreeLevel] = useState(''); // 'Bachelor\'s Degree', 'Master\'s Degree', 'Doctorate (PhD)'
  const [degreeLevelSubmitted, setDegreeLevelSubmitted] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [courseSubmitted, setCourseSubmitted] = useState(false);
  const [currentYear, setCurrentYear] = useState(''); // For Semester System
  const [currentYearSubmitted, setCurrentYearSubmitted] = useState(false);
  const [currentSemester, setCurrentSemester] = useState(''); // For Semester System
  const [currentSemesterSubmitted, setCurrentSemesterSubmitted] = useState(false);
  const [currentYearLevel, setCurrentYearLevel] = useState(''); // For Annual System
  const [currentYearLevelSubmitted, setCurrentYearLevelSubmitted] = useState(false);
  const [assistanceType, setAssistanceType] = useState(''); // 'DSWD' or 'CHED'
  const [dswdAssistanceType, setDswdAssistanceType] = useState(''); // 'Thesis' or 'OJT'
  const [educationalStep, setEducationalStep] = useState(0); // Track educational sub-steps: 0=school, 1=institutionName (if needed), 2=academicSystem, 3+=academic details
  // Burial Assistance fields
  const [burialStep, setBurialStep] = useState(0); // Track burial sub-steps: 0=documents
  const [generating, setGenerating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [uploadStatus, setUploadStatus] = useState({});
  const [uploads, setUploads] = useState({});
  const [aiData, setAiData] = useState({
    case_title: '',
    case_reason: '',
    case_summary: '',
  });

  const [chatMessages, setChatMessages] = useState([]);
  
  // Validation errors state
  const [validationErrors, setValidationErrors] = useState({});

  // ---------- Validation Helpers ----------
  const validateYear = (year) => {
    if (!year || !year.trim()) return { valid: false, error: 'Year is required' };
    const yearNum = parseInt(year.trim(), 10);
    const currentYear = new Date().getFullYear();
    if (isNaN(yearNum)) return { valid: false, error: 'Please enter a valid year' };
    if (yearNum < 1900 || yearNum > currentYear + 10) {
      return { valid: false, error: `Year must be between 1900 and ${currentYear + 10}` };
    }
    return { valid: true, error: null };
  };

  const validateEndingYear = (endingYear, startingYear) => {
    const endingValidation = validateYear(endingYear);
    if (!endingValidation.valid) return endingValidation;
    
    if (startingYear && startingYear.trim()) {
      const startNum = parseInt(startingYear.trim(), 10);
      const endNum = parseInt(endingYear.trim(), 10);
      if (!isNaN(startNum) && !isNaN(endNum)) {
        if (endNum < startNum) {
          return { valid: false, error: `Ending year must be greater than or equal to starting year (${startingYear})` };
        }
        if (endNum === startNum) {
          return { valid: false, error: 'Ending year should be different from starting year' };
        }
      }
    }
    return { valid: true, error: null };
  };

  const validateNumber = (value, fieldName, min = 1, max = 100) => {
    if (!value || !value.trim()) return { valid: false, error: `${fieldName} is required` };
    const num = parseInt(value.trim(), 10);
    if (isNaN(num)) return { valid: false, error: `Please enter a valid number` };
    if (num < min) return { valid: false, error: `${fieldName} must be at least ${min}` };
    if (num > max) return { valid: false, error: `${fieldName} must not exceed ${max}` };
    return { valid: true, error: null };
  };

  const validateAge = (age) => {
    if (!age || !age.trim()) return { valid: false, error: 'Age is required' };
    const ageNum = parseInt(age.trim(), 10);
    if (isNaN(ageNum)) return { valid: false, error: 'Please enter a valid age' };
    if (ageNum < 0) return { valid: false, error: 'Age cannot be negative' };
    if (ageNum > 120) return { valid: false, error: 'Please enter a valid age (0-120)' };
    return { valid: true, error: null };
  };

  const setFieldError = (field, error) => {
    setValidationErrors((prev) => ({
      ...prev,
      [field]: error,
    }));
  };

  const clearFieldError = (field) => {
    setValidationErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
  };

  // ---------- Helpers ----------
  const calculateAge = (dateOfBirth) => {
    if (!dateOfBirth) return '';
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age >= 0 ? age.toString() : '';
  };

  const getBarangaysByMunicipality = (municipalityName) => {
    switch (municipalityName) {
      case 'Municipality of Banaybanay':
        return BarangayMunicipalityofBanaybanay;
      case 'Municipality of Lupon':
        return BarangayMunicipalityofLupon;
      case 'Municipality of San Isidro':
        return BarangayMunicipalityofSanIsidro;
      case 'Municipality of Governor Generoso':
        return BarangayMunicipalityofGovernorGeneroso;
      case 'City of Mati':
        return BarangayCityofMati;
      default:
        return [];
    }
  };

  const requiredDocs = useMemo(() => {
    let docs = [];
    // For Medical Assistance, use sub-type
    if (selectedService === 'Medical Assistance' && medicalAssistanceType) {
      docs = SERVICE_DOCUMENT_MAP[medicalAssistanceType] ?? [];
    }
    // For Burial Assistance, use specific documents
    else if (selectedService === 'Burial Assistance') {
      docs = SERVICE_DOCUMENT_MAP['Burial Assistance'] ?? [];
    }
    // For Educational Assistance and others, use selected service
    else {
      docs = SERVICE_DOCUMENT_MAP[selectedService] ?? [];
    }
    
    // Filter only required documents (documents without 'required' field are considered required for backward compatibility)
    return docs.filter((doc) => doc.required !== false);
  }, [selectedService, medicalAssistanceType]);

  // All documents (required + optional) for display
  const allDocs = useMemo(() => {
    // For Medical Assistance, use sub-type
    if (selectedService === 'Medical Assistance' && medicalAssistanceType) {
      return SERVICE_DOCUMENT_MAP[medicalAssistanceType] ?? [];
    }
    // For Burial Assistance, use specific documents
    if (selectedService === 'Burial Assistance') {
      return SERVICE_DOCUMENT_MAP['Burial Assistance'] ?? [];
    }
    // For Educational Assistance and others, use selected service
    return SERVICE_DOCUMENT_MAP[selectedService] ?? [];
  }, [selectedService, medicalAssistanceType]);

  const allDocumentsUploaded = useMemo(() => {
    if (requiredDocs.length === 0) return true;
    return requiredDocs.every((doc) => uploadStatus[doc.file_type] === 'success');
  }, [requiredDocs, uploadStatus]);

  const progressPercentage = ((step + 1) / TOTAL_STEPS) * 100;

  const addBotMessage = (message, delay = 0) => {
    setTimeout(() => {
        setChatMessages((prev) => [...prev, { type: 'bot', message, timestamp: Date.now() }]);
    }, delay);
  };

  const addUserMessage = (message) => {
    setChatMessages((prev) => [...prev, { type: 'user', message, timestamp: Date.now() }]);
  };

  // ---------- AI Generation ----------
  const handleGenerate = async () => {
    const apiKey = getPublicOpenAIKey();
    if (!apiKey) {
      setError('Missing public OpenAI API key.');
      return;
    }
    setError(null);
    setGenerating(true);

    try {
      const languageName = languageOptions.find((l) => l.code === selectedLanguage)?.nativeName ?? 'English';

      const system = 'You are a friendly, formal, and supportive chatbot assistant that helps users create social assistance cases. You return ONLY valid JSON with keys: case_title, case_reason, case_summary, urgency. Do NOT include agency names (DSWD, CHED, DOH) in case_reason or case_summary.';
      const prompt = `You are a friendly, formal, and supportive chatbot assistant that helps users create social assistance cases.

**IMPORTANT: Generate the case details in ${languageName} language. All output (case_title, case_reason, case_summary, urgency) must be written in ${languageName}.**

Your task:
1. Read the user's provided information carefully.
2. Analyze the urgency level based on the situation described.
3. Generate a clean, formal, and concise case report in ${languageName}.
4. Format your output strictly as JSON.

User-provided information:
- Who is this for: ${whoFor}
- Age: ${age}
${whoFor === getT('relative') ? `
- Relative Name: ${relativeName || 'Not specified'}
- Relative Date of Birth: ${relativeDob || 'Not specified'}
` : ''}
- Municipality: ${municipality}
- Barangay: ${barangay}
- Selected service type: ${selectedService}
${selectedService === 'Medical Assistance' && medicalAssistanceType ? `
- Medical Assistance Type: ${medicalAssistanceType}
${medicalAssistanceType === 'Hospital (DOH / DSWD – rare)' && selectedHospital ? `- Selected Hospital: ${selectedHospital}` : ''}
` : ''}
${selectedService === 'Educational Assistance' ? `
- School: ${selectedSchool === 'Others' ? (institutionName || 'Not specified') : (selectedSchool || 'Not specified')}
${selectedSchool === 'Others' && institutionName ? `- Institution Name: ${institutionName}` : ''}
- Academic System: ${academicSystem || 'Not specified'}
- Starting Year: ${startingYear || 'Not specified'}
- Ending Year: ${endingYear || 'Not specified'}
${academicSystem === 'Semester' ? `
- Number of Semesters: ${numberOfSemesters || 'Not specified'}
- Current Year: ${currentYear || 'Not specified'}
- Current Semester: ${currentSemester || 'Not specified'}
` : ''}
${academicSystem === 'Annual' ? `
- Current Year Level: ${currentYearLevel || 'Not specified'}
` : ''}
- Degree Level: ${degreeLevel || 'Not specified'}
- Course/Program: ${selectedCourse || 'Not specified'}
- Assistance Type: ${assistanceType || 'Not specified'}${assistanceType === 'DSWD' && dswdAssistanceType ? ` (${dswdAssistanceType === 'Thesis' ? 'Thesis Assistance' : 'On-The-Job Training Assistance'})` : ''}${assistanceType === 'CHED' ? ' (Multi-year Scholarship)' : ''}
` : ''}
- User explanation: ${userReason}

Urgency Level Guidelines:
- "Low": Can wait a few weeks (e.g., routine educational assistance, non-urgent medical needs)
- "Medium": Needs attention within a week (e.g., upcoming deadlines, moderate medical needs)
- "High": Urgent - needs immediate attention (e.g., time-sensitive educational deadlines, serious medical conditions)
- "Critical": Emergency - requires immediate action (e.g., life-threatening medical situations, critical financial crises)

Analyze the user's explanation and situation to determine the appropriate urgency level.

Output format (JSON only):
{
  "case_title": "Short 5-8 word title in ${languageName}",
  "case_reason": "1-2 sentence explanation of why assistance is needed in ${languageName} (DO NOT include agency names like DSWD, CHED, DOH)",
  "case_summary": "3-6 sentence detailed description, summarizing the situation clearly and respectfully in ${languageName} (DO NOT include agency names like DSWD, CHED, DOH)",
  "urgency": "Low" | "Medium" | "High" | "Critical"
}

Guidelines:
- Tone: warm, human, supportive.
- Mention relevant context based on service type.
- Do NOT repeat user answers verbatim.
- **IMPORTANT: Do NOT include agency names (DSWD, CHED, DOH) in case_reason or case_summary. Write the content naturally without mentioning these agency names.**
- Return ONLY valid JSON.`;

      const resp = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: prompt },
          ],
          temperature: 0.4,
        }),
      });

      if (!resp.ok) throw new Error('OpenAI API error');

      const data = await resp.json();
      let content = data?.choices?.[0]?.message?.content ?? '{}';
      content = content.trim();
      if (content.startsWith('```json')) content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      else if (content.startsWith('```')) content = content.replace(/```\n?/g, '');

      const parsed = JSON.parse(content);
      
      // Helper function to remove agency names from text
      const removeAgencyNames = (text) => {
        if (!text) return text;
        return text
          .replace(/\bDSWD\b/gi, '')
          .replace(/\bCHED\b/gi, '')
          .replace(/\bDOH\b/gi, '')
          .replace(/\s+/g, ' ') // Replace multiple spaces with single space
          .trim();
      };
      
      setAiData({
        case_title: parsed.case_title ?? '',
        case_reason: removeAgencyNames(parsed.case_reason ?? ''),
        case_summary: removeAgencyNames(parsed.case_summary ?? ''),
      });
      // Set urgency from AI response
      if (parsed.urgency && ['Low', 'Medium', 'High', 'Critical'].includes(parsed.urgency)) {
        setUrgency(parsed.urgency);
      } else {
        // Default to Medium if AI doesn't provide valid urgency
        setUrgency('Medium');
      }
      addBotMessage(getT('caseDetailsGenerated'), 500);
      setStep(7); // Review step
    } catch (e) {
      setError('Failed to generate with AI.');
    } finally {
      setGenerating(false);
    }
  };

  const handleRegenerate = () => handleGenerate();

  // ---------- File Upload ----------
  const handleLocalUpload = (file, docType) => {
    if (!file) return;
    setUploadStatus((prev) => ({ ...prev, [docType]: 'uploading' }));
    setTimeout(() => {
      setUploads((prev) => ({ ...prev, [docType]: { name: file.name, file } }));
      setUploadStatus((prev) => ({ ...prev, [docType]: 'success' }));
    }, 600);
  };

  // ---------- Submit ----------
  const handleSubmit = async () => {
    try {
      setError(null);
      setSubmitting(true);

      // 1. Upload files
      const formData = new FormData();
      const entries = Object.entries(uploads);
      for (const [type, info] of entries) {
        if (info?.file) {
          formData.append('files', info.file);
          formData.append('types', type);
        }
      }

      const attachmentsMap = {};
      if (entries.length > 0) {
        const uploadRes = await fetch('/api/upload-files', { method: 'POST', body: formData });
        const uploadJson = await uploadRes.json();
        if (!uploadRes.ok || !uploadJson.success) {
          throw new Error(uploadJson.message ?? 'Failed to upload files');
        }
        uploadJson.files?.forEach((item) => {
          attachmentsMap[item.type] = item.file_url;
        });
      }

      // 2. Create case
      const payload = {
        profileName: profile?.name ?? '',
        caseTitle: aiData.case_title,
        caseReason: aiData.case_reason,
        caseSummary: aiData.case_summary,
        selectedService,
        attachments: attachmentsMap,
        // User question/query data
        who_for: whoFor || '',
        age: age || '',
        municipality: municipality || '',
        barangay: barangay || '',
        relative_name: relativeName || '',
        relative_date_of_birth: relativeDob || '',
        selected_school: selectedSchool || '',
        institution_name: institutionName || '',
        selected_hospital: selectedHospital || '',
        academic_system: academicSystem || '',
        starting_year: startingYear || '',
        ending_year: endingYear || '',
        number_of_semesters: numberOfSemesters || '',
        current_semester: currentSemester || '',
        current_year: currentYear || '',
        degree_level: degreeLevel || '',
        course_program: selectedCourse || '',
      };

      const createRes = await fetch('/api/create-assistance-case', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const createJson = await createRes.json();

      if (!createRes.ok || !createJson.success) {
        const msg = createJson.error ?? createJson.message ?? createJson.error_message ?? '';
        if (msg.toLowerCase().includes('not resolved') || msg.toLowerCase().includes('still open')) {
          throw new Error('VALIDATION_ERROR_PREVIOUS_CASE');
        }
        throw new Error(msg || 'Failed to create case');
      }

      // Success - show message, reset form, close dialog, and refresh list
      addBotMessage(t('caseCreatedSuccessfully') || 'Case created successfully!', 0);
      
      // Reset all form state
      setTimeout(() => {
        setStep(0);
        setSelectedLanguage('');
        setWhoFor('');
        setAge('');
        setAgeSubmitted(false);
        setDateOfBirth('');
        setRelativeName('');
        setRelativeDob('');
        setRelativeInfoSubmitted(false);
        setMunicipality('');
        setBarangay('');
        setSelectedService('');
        setServiceSubmitted(false);
        setUserReason('');
        setUrgency('');
        setMedicalAssistanceType('');
        setMedicalAssistanceTypeSubmitted(false);
        setSelectedHospital('');
        setHospitalSubmitted(false);
        setMedicalStep(0);
        setSelectedSchool('');
        setSchoolSubmitted(false);
        setInstitutionName('');
        setInstitutionNameSubmitted(false);
        setAcademicSystem('');
        setAcademicSystemSubmitted(false);
        setStartingYear('');
        setStartingYearSubmitted(false);
        setEndingYear('');
        setEndingYearSubmitted(false);
        setNumberOfSemesters('');
        setNumberOfSemestersSubmitted(false);
        setDegreeLevel('');
        setDegreeLevelSubmitted(false);
        setSelectedCourse('');
        setCourseSubmitted(false);
        setCurrentYear('');
        setCurrentYearSubmitted(false);
        setCurrentSemester('');
        setCurrentSemesterSubmitted(false);
        setCurrentYearLevel('');
        setCurrentYearLevelSubmitted(false);
        setAssistanceType('');
        setDswdAssistanceType('');
        setEducationalStep(0);
        setBurialStep(0);
        setUploadStatus({});
        setUploads({});
        setChatMessages([]);
        setAiData({
          case_title: '',
          case_reason: '',
          case_summary: '',
        });
        setError(null);
        setValidationErrors({});
        
        // Close dialog and refresh cases list
        setIsDialogOpen(false);
        if (onCaseCreated) {
          onCaseCreated();
        }
      }, 2000); // Wait 2 seconds to show success message
    } catch (e) {
      if (e.message === 'VALIDATION_ERROR_PREVIOUS_CASE') {
        setError('VALIDATION_ERROR_PREVIOUS_CASE');
      } else {
        setError(e.message || t('submissionFailed'));
      }
    } finally {
      setSubmitting(false);
    }
  };

  // ---------- Navigation ----------
  const canProceed = () => {
    switch (step) {
      case 0:
        return !!selectedLanguage;
      case 1:
        return !!whoFor;
      case 2:
        if (whoFor === getT('relative')) {
          const ageValid = age ? validateAge(age).valid : false;
          return !!relativeName.trim() && ageValid && !!relativeDob;
        }
        // For "myself", require date of birth and valid age
        const ageValidation = age ? validateAge(age).valid : false;
        return !!dateOfBirth && ageValidation;
      case 3:
        return !!municipality && !!barangay;
      case 4:
        return !!selectedService;
      case 5:
        // If Medical Assistance, check medical sub-steps
        if (selectedService === 'Medical Assistance') {
          switch (medicalStep) {
            case 0: // Type selection
              return !!medicalAssistanceType;
            case 1: // Hospital selection (only for Hospital type)
              if (medicalAssistanceType === 'Hospital (DOH / DSWD – rare)') {
                return !!selectedHospital;
              }
              return false;
            case 2: // Documents + Reason (combined)
              return !!userReason.trim() && allDocumentsUploaded;
            default:
              return false;
          }
        }
        // If Educational Assistance, check educational sub-steps
        if (selectedService === 'Educational Assistance') {
          switch (educationalStep) {
            case 0: // School selection
              return !!selectedSchool;
            case 1: // Institution name (if school not in list)
              return !!institutionName.trim();
            case 2: // Academic system selection
              return !!academicSystem;
            case 3: // Starting year (both systems)
              const startingYearValid = startingYear.trim() ? validateYear(startingYear).valid : false;
              return startingYearValid && !validationErrors.startingYear && !validationErrors.startingYearAnnual;
            case 4: // Ending year (both systems)
              const endingYearValid = endingYear.trim() ? validateEndingYear(endingYear, startingYear).valid : false;
              return endingYearValid && !validationErrors.endingYear && !validationErrors.endingYearAnnual;
            case 5: // Number of semesters (Semester System only)
              if (academicSystem === 'Semester') {
                const semestersValid = numberOfSemesters.trim() ? validateNumber(numberOfSemesters, 'Number of semesters', 1, 4).valid : false;
                return semestersValid && !validationErrors.numberOfSemesters;
              }
              return false;
            case 6: // Degree level (both systems)
              return !!degreeLevel;
            case 7: // Course selection (both systems)
              return !!selectedCourse.trim();
            case 8: // Current year (Semester) or Current year level (Annual)
              if (academicSystem === 'Semester') {
                return !!currentYear.trim();
              } else if (academicSystem === 'Annual') {
                return !!currentYearLevel.trim();
              }
              return false;
            case 9: // Current semester (Semester System only)
              if (academicSystem === 'Semester') {
                return !!currentSemester.trim();
              }
              return false;
            case 10: // Reason and documents
              return !!userReason.trim() && allDocumentsUploaded;
            default:
              // After educational steps, check reason and documents
              return !!userReason.trim() && allDocumentsUploaded;
          }
        }
        // If Burial Assistance, check documents + reason (combined)
        if (selectedService === 'Burial Assistance') {
          return !!userReason.trim() && allDocumentsUploaded;
        }
        // For other services, check reason and documents
        return !!userReason.trim() && allDocumentsUploaded;
      case 6:
        // Step 6 removed - urgency is now auto-determined by AI
        return true;
      case 7:
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (step === 5 && selectedService === 'Medical Assistance') {
      // Handle medical assistance sub-steps
      if (medicalStep === 0 && canProceed()) {
        // After type selection
        if (medicalAssistanceType === 'Hospital (DOH / DSWD – rare)') {
          // If Hospital type, move to hospital selection
        setMedicalStep(1);
        } else {
          // If Medicine type, move directly to documents + reason
          setMedicalStep(2);
        }
        setError(null);
        return;
      } else if (medicalStep === 1 && canProceed()) {
        // After hospital selection, move to documents + reason
        setMedicalStep(2);
        setError(null);
        return;
      } else if (medicalStep === 2 && canProceed()) {
        // After documents + reason, move to AI generation (urgency auto-determined)
        setStep(7);
        setError(null);
        return;
      }
    }
    if (step === 5 && selectedService === 'Educational Assistance') {
      // Handle educational assistance sub-steps
      if (educationalStep < 10 && canProceed()) {
        // Move to next educational step
        setEducationalStep(educationalStep + 1);
        setError(null);
        return;
      } else if (educationalStep === 10 && canProceed()) {
        // Completed all educational steps, move to urgency
        setStep(6);
        setError(null);
        return;
      }
    }
    if (step === 5 && selectedService === 'Burial Assistance') {
      // Handle burial assistance - after documents + reason, move to urgency
      if (burialStep === 0 && canProceed()) {
        setStep(6);
        setError(null);
        return;
      }
    }
    if (step < TOTAL_STEPS && canProceed()) {
      setStep(step + 1);
      setError(null);
    }
  };

  const handleBack = () => {
    // Handle step 7 (Review) - go back to AI generation
    if (step === 7 && aiData.case_title) {
      setAiData({
        case_title: '',
        case_reason: '',
        case_summary: '',
      });
      setUrgency('');
      setError(null);
      return;
    }
    // Handle step 7 (AI Generation) - go back to previous step based on service type
    if (step === 7 && !aiData.case_title) {
      if (selectedService === 'Medical Assistance') {
        setMedicalStep(2);
        setStep(5);
        setError(null);
        return;
      }
      if (selectedService === 'Educational Assistance') {
        setEducationalStep(10);
        setStep(5);
        setError(null);
        return;
      }
      if (selectedService === 'Burial Assistance') {
        setBurialStep(0);
        setStep(5);
        setError(null);
        return;
      }
      // For other services, go back to step 5
      setStep(5);
      setError(null);
      return;
    }
    if (step === 5 && selectedService === 'Medical Assistance' && medicalStep > 0) {
      // Handle medical assistance sub-steps back navigation
      setMedicalStep(medicalStep - 1);
      setError(null);
      return;
    }
    if (step === 6 && selectedService === 'Medical Assistance') {
      // Going back from urgency to documents + reason for medical assistance
      setMedicalStep(2);
      setStep(5);
      setError(null);
      return;
    }
    if (step === 5 && selectedService === 'Educational Assistance' && educationalStep > 0) {
      // Handle educational assistance sub-steps back navigation
        setEducationalStep(educationalStep - 1);
      setError(null);
      return;
    }
    if (step === 6 && selectedService === 'Educational Assistance') {
      // Going back from urgency to reason/documents for educational assistance
      setEducationalStep(10);
      setStep(5);
      setError(null);
      return;
    }
    if (step === 5 && selectedService === 'Burial Assistance' && burialStep > 0) {
      // Handle burial assistance sub-steps back navigation
      setBurialStep(burialStep - 1);
      setError(null);
      return;
    }
    if (step === 6 && selectedService === 'Burial Assistance') {
      // Going back from urgency to documents + reason for burial assistance
      setBurialStep(0);
      setStep(5);
      setError(null);
      return;
    }
    if (step > 0) {
      const previousStep = step - 1;
      setStep(previousStep);
      setError(null);
      
      // Reset state based on which step we're going back to
      if (previousStep === 0) {
        // Going back to step 0 (Language Selection) - clear selectedLanguage
        setSelectedLanguage('');
        changeLanguage('en'); // Reset to default language
      } else if (previousStep === 3) {
        // Going back to step 3 (Municipality & Barangay) - clear municipality and barangay
        setMunicipality('');
        setBarangay('');
      } else if (previousStep === 2) {
        // Going back to step 2 (Age/Relative Info) - clear age and related fields
        setAge('');
        setAgeSubmitted(false);
        setDateOfBirth('');
        setRelativeName('');
        setRelativeDob('');
        setRelativeInfoSubmitted(false);
      } else if (previousStep === 1) {
        // Going back to step 1 (Who For) - clear whoFor
        setWhoFor('');
      } else if (previousStep === 4) {
        // Going back to step 4 (Service Type) - clear service selection and all service-related state
        setSelectedService('');
        setServiceSubmitted(false);
        // Clear all service-specific state
        setMedicalAssistanceType('');
        setMedicalAssistanceTypeSubmitted(false);
        setSelectedHospital('');
        setHospitalSubmitted(false);
        setMedicalStep(0);
        setSelectedSchool('');
        setSchoolSubmitted(false);
        setInstitutionName('');
        setInstitutionNameSubmitted(false);
        setAcademicSystem('');
        setAcademicSystemSubmitted(false);
        setStartingYear('');
        setStartingYearSubmitted(false);
        setEndingYear('');
        setEndingYearSubmitted(false);
        setNumberOfSemesters('');
        setNumberOfSemestersSubmitted(false);
        setDegreeLevel('');
        setDegreeLevelSubmitted(false);
        setSelectedCourse('');
        setCourseSubmitted(false);
        setCurrentYear('');
        setCurrentYearSubmitted(false);
        setCurrentSemester('');
        setCurrentSemesterSubmitted(false);
        setCurrentYearLevel('');
        setCurrentYearLevelSubmitted(false);
        setAssistanceType('');
        setDswdAssistanceType('');
        setEducationalStep(0);
        setBurialStep(0);
        setUserReason('');
        setUploadStatus({});
        setUploads({});
      }
      
      // Reset sub-steps when going back from step 5 to step 4
      if (step === 5) {
        if (selectedService === 'Educational Assistance') {
          setEducationalStep(0);
        } else if (selectedService === 'Medical Assistance') {
          setMedicalStep(0);
          setSelectedHospital('');
          setHospitalSubmitted(false);
        } else if (selectedService === 'Burial Assistance') {
          setBurialStep(0);
        }
      }
    }
  };

  // Check if back button should be enabled
  const canGoBack = () => {
    if (step === 0) return false;
    if (step === 7 && aiData.case_title) return true; // Can go back from review
    if (step === 7 && !aiData.case_title) return true; // Can go back from AI generation
    if (step === 5) {
      if (selectedService === 'Medical Assistance' && medicalStep > 0) return true;
      if (selectedService === 'Educational Assistance' && educationalStep > 0) return true;
      if (selectedService === 'Burial Assistance' && burialStep > 0) return true;
      return true; // Can go back from step 5 to step 4
    }
    return step > 0;
  };

  // ---------- Effects ----------
  useEffect(() => {
    if (municipality) {
      const barangays = getBarangaysByMunicipality(municipality);
      setAvailableBarangays(barangays);
      if (barangays.length === 0) setBarangay('');
    } else {
      setAvailableBarangays([]);
      setBarangay('');
    }
  }, [municipality]);

  useEffect(() => {
    if (step === 0 && chatMessages.length === 0) {
      const msg = t('selectLanguageFirst');
      addBotMessage(msg && msg !== 'selectLanguageFirst' ? msg : 'Please select your preferred language first', 300);
    }
  }, [step, chatMessages.length]);

  useEffect(() => {
    if (error === 'VALIDATION_ERROR_PREVIOUS_CASE') {
      const timer = setTimeout(() => router.replace('/dashboard/assistance'), 10000);
      return () => clearTimeout(timer);
    }
  }, [error, router]);


  return (

    <Dialog 
      open={isDialogOpen} 
      onOpenChange={(open) => {
        setIsDialogOpen(open);
        // Reset form when dialog closes
        if (!open) {
          setStep(0);
          setSelectedLanguage('');
          setWhoFor('');
          setAge('');
          setAgeSubmitted(false);
          setDateOfBirth('');
          setRelativeName('');
          setRelativeDob('');
          setRelativeInfoSubmitted(false);
          setMunicipality('');
          setBarangay('');
          setSelectedService('');
          setServiceSubmitted(false);
          setUserReason('');
          setUrgency('');
          setMedicalAssistanceType('');
          setMedicalAssistanceTypeSubmitted(false);
          setSelectedHospital('');
          setHospitalSubmitted(false);
          setMedicalStep(0);
          setSelectedSchool('');
          setSchoolSubmitted(false);
          setInstitutionName('');
          setInstitutionNameSubmitted(false);
          setAcademicSystem('');
          setAcademicSystemSubmitted(false);
          setStartingYear('');
          setStartingYearSubmitted(false);
          setEndingYear('');
          setEndingYearSubmitted(false);
          setNumberOfSemesters('');
          setNumberOfSemestersSubmitted(false);
          setDegreeLevel('');
          setDegreeLevelSubmitted(false);
          setSelectedCourse('');
          setCourseSubmitted(false);
          setCurrentYear('');
          setCurrentYearSubmitted(false);
          setCurrentSemester('');
          setCurrentSemesterSubmitted(false);
          setCurrentYearLevel('');
          setCurrentYearLevelSubmitted(false);
          setAssistanceType('');
          setDswdAssistanceType('');
          setEducationalStep(0);
          setBurialStep(0);
          setUploadStatus({});
          setUploads({});
          setChatMessages([]);
          setAiData({
            case_title: '',
            case_reason: '',
            case_summary: '',
          });
          setError(null);
          setValidationErrors({});
        }
      }}
    >




      {/* Chat Dialog */}

      <DialogContent className="max-w-3xl w-full h-[90vh] flex flex-col p-0 !translate-x-[-50%] !translate-y-[-50%] !left-[50%] !top-[50%] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:!slide-out-to-left-0 data-[state=closed]:!slide-out-to-top-0 data-[state=open]:!slide-in-from-left-0 data-[state=open]:!slide-in-from-top-0">

        <DialogHeader className="px-6 pt-6 pb-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DialogTitle className="flex items-center gap-2">
                <MessageCircle className="h-6 w-6 text-primary" />
                {t('assistanceCase')}
              </DialogTitle>
            </div>
            {/* {canGoBack() && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleBack}
                className="flex items-center gap-1"
              >
                <ChevronLeft className="h-4 w-4" />
                {t('back') || 'Back'}
              </Button>
            )} */}
          </div>
          <DialogDescription>{t('chatWithAssistant')}</DialogDescription>
        </DialogHeader>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Welcome Message with Hand Animation */}
          <style dangerouslySetInnerHTML={{
            __html: `
              @keyframes wave {
                0%, 100% {
                  transform: rotate(0deg);
                }
                25% {
                  transform: rotate(14deg);
                }
                75% {
                  transform: rotate(-14deg);
                }
              }
              .wave-hand {
                animation: wave 1s ease-in-out infinite;
                transform-origin: 70% 70%;
                display: inline-block;
              }
            `
          }} />
          <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="flex items-center gap-2">
                  <h1 className="text-sm text-gray-900 font-medium">Hi, how can I help you</h1>
                  <span className="text-2xl wave-hand">👋</span>
                  </div>
                </div>
              </div>
            </div>

          {/* Hide all previous messages - only show current question */}
          {/* Previous questions and answers are hidden to keep UI clean and focused */}

          {/* Step 0: Language */}
          {step === 0 && !selectedLanguage && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-900 mb-3">{t('selectLanguageFirst')}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {languageOptions.map((lang) => (
                        <Button
                          key={lang.code}
                          type="button"
                          variant="outline"
                          size="sm"
                          className="justify-start bg-white hover:bg-primary hover:text-primary-foreground"
                          onClick={() => {
                            setSelectedLanguage(lang.code);
                            changeLanguage(lang.code);
                            addUserMessage(lang.nativeName);
                            const gotItMessage = getTranslation('gotIt', lang.code);
                            addBotMessage(gotItMessage, 500);

                            setTimeout(() => {
                            setStep(1);
                            }, 100);
                          }}
                        >
                          <Globe className="mr-2 h-4 w-4" />
                          <span className="mr-2">{lang.flag}</span>
                          {lang.nativeName}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Who For */}
          {step === 1 && !whoFor && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-900 mb-3">{t('whoIsThisFor')}</p>
                    <div className="flex flex-col gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="justify-start bg-white hover:bg-primary hover:text-primary-foreground"
                        onClick={() => {
                          setWhoFor(getT('myself'));
                          // Pre-fill data from profile for "myself"
                          if (profile) {
                            // Pre-fill date of birth
                            if (profile.date_of_birth) {
                              setDateOfBirth(profile.date_of_birth);
                              // Calculate and set age from date of birth
                              const calculatedAge = calculateAge(profile.date_of_birth);
                              setAge(calculatedAge);
                            } else if (profile.age) {
                              // If no date of birth but age exists, set age only
                              setAge(profile.age);
                              setDateOfBirth('');
                            } else {
                              setAge('');
                              setDateOfBirth('');
                            }
                            
                            // Pre-fill municipality and barangay
                            if (profile.municipality) {
                              setMunicipality(profile.municipality);
                            }
                            if (profile.barangay) {
                              setBarangay(profile.barangay);
                            }
                          } else {
                            // If no profile, clear fields
                            setAge('');
                            setDateOfBirth('');
                            setMunicipality('');
                            setBarangay('');
                          }
                          setAgeSubmitted(false); // Reset to allow user to verify/edit
                          setRelativeName('');
                          setRelativeDob('');
                          setRelativeInfoSubmitted(false);
                          addUserMessage(getT('myself'));
                          addBotMessage(getT('gotIt'), 500);
                          // Always go to step 2 to show pre-filled fields
                          setTimeout(() => {
                            setStep(2);
                          }, 100);
                        }}
                      >
                        <User className="mr-2 h-4 w-4" />
                        {t('myself')}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="justify-start bg-white hover:bg-primary hover:text-primary-foreground"
                        onClick={() => {
                          setWhoFor(getT('relative'));
                          // Clear all pre-filled data for manual entry
                          setAge('');
                          setAgeSubmitted(false);
                          setDateOfBirth('');
                          setRelativeName('');
                          setRelativeDob('');
                          setRelativeInfoSubmitted(false);
                          setMunicipality(''); // Clear municipality for manual entry
                          setBarangay(''); // Clear barangay for manual entry
                          addUserMessage(getT('relative'));
                          addBotMessage(getT('understand'), 500);
                          // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                          setTimeout(() => {
                          setStep(2);
                          }, 100);
                        }}
                      >
                        <User className="mr-2 h-4 w-4" />
                        {t('relative')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Date of Birth and Age (for Myself) */}
          {step === 2 && whoFor !== getT('relative') && !ageSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full space-y-3">
                    {/* Show full name if available from profile */}
                    {profile?.full_name && (
                      <div className="p-2 bg-blue-50 border border-blue-100 rounded text-xs">
                        <span className="text-gray-600">{t('fullName') || 'Full name'}: </span>
                        <span className="font-medium text-gray-900">{profile.full_name}</span>
                      </div>
                    )}
                    <div className="space-y-2">
                      {/* <Label className="text-sm text-gray-900">
                        {dateOfBirth ? t('verifyDateOfBirth') || 'Please verify your date of birth (pre-filled from profile):' : t('enterDateOfBirth') || 'Please enter your date of birth:'}
                      </Label> */}
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={`w-full justify-start text-left font-normal text-sm ${
                              !dateOfBirth ? 'text-muted-foreground' : ''
                            } ${validationErrors.age ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-primary'}`}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dateOfBirth ? (
                              format(new Date(dateOfBirth), 'dd/MM/yyyy')
                            ) : (
                              <span>{t('dateOfBirth') || 'Pick a date'}</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={dateOfBirth ? new Date(dateOfBirth) : undefined}
                            onSelect={(date) => {
                              if (date) {
                                // Convert Date to YYYY-MM-DD format
                                const year = date.getFullYear();
                                const month = String(date.getMonth() + 1).padStart(2, '0');
                                const day = String(date.getDate()).padStart(2, '0');
                                const dob = `${year}-${month}-${day}`;
                                setDateOfBirth(dob);
                                // Auto-calculate age when date of birth changes
                                const calculatedAge = calculateAge(dob);
                                setAge(calculatedAge);
                                clearFieldError('age');
                                // Validate age
                                if (calculatedAge) {
                                  const validation = validateAge(calculatedAge);
                                  if (!validation.valid) {
                                    setFieldError('age', validation.error);
                                  }
                                }
                              } else {
                                setDateOfBirth('');
                                setAge('');
                              }
                            }}
                            disabled={(date) => date > new Date()}
                            captionLayout="dropdown"
                            fromYear={1900}
                            toYear={new Date().getFullYear()}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-2">
                      {/* <Label className="text-sm text-gray-900">
                        {t('age') || 'Age'} {t('autoCalculated') || '(auto-calculated)'}
                      </Label> */}
                      <Input
                        type="number"
                        min="0"
                        max="120"
                        value={age}
                        disabled ={!age && !dateOfBirth}
                        readOnly
                        placeholder={dateOfBirth ? t('age') || 'Age (auto-calculated)' : t('age') || 'Age'}
                        className="text-sm border-gray-300 bg-gray-50 cursor-not-allowed"
                      />
                    </div>
                    {validationErrors.age && (
                      <p className="text-xs text-red-600 mt-1">{validationErrors.age}</p>
                    )}
                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          // Validate that we have date of birth and age
                          if (!dateOfBirth) {
                            setFieldError('age', 'Date of birth is required');
                            return;
                          }
                          const validation = validateAge(age);
                          if (validation.valid) {
                            setAgeSubmitted(true);
                            addUserMessage(`${format(new Date(dateOfBirth), 'dd/MM/yyyy')} (Age: ${age})`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setStep(3);
                              setAgeSubmitted(false);
                            }, 100);
                          } else {
                            setFieldError('age', validation.error);
                          }
                        }}
                        disabled={!dateOfBirth || !age}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2 (Relative): Name, Age, DOB */}
          {step === 2 && whoFor === getT('relative') && !relativeInfoSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full space-y-3">
                    <p className="text-sm text-gray-900 mb-1">{t('enterRelativeDetails') || "Please enter your relative's details."}</p>
                    <Input
                      type="text"
                      value={relativeName}
                      onChange={(e) => setRelativeName(e.target.value)}
                      placeholder={t('fullName') || 'Full name'}
                      className="text-sm border-gray-300 focus:border-primary"
                    />
                   
                    <div className="space-y-2">
                      {/* <Label className="text-sm text-gray-900">
                        {t('dateOfBirth') || 'Date of birth'}
                      </Label> */}
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={`w-full justify-start text-left font-normal text-sm ${
                              !relativeDob ? 'text-muted-foreground' : ''
                            } border-gray-300 focus:border-primary`}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {relativeDob ? (
                              format(new Date(relativeDob), 'dd/MM/yyyy')
                            ) : (
                              <span>{t('dateOfBirth') || 'Pick a date'}</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={relativeDob ? new Date(relativeDob) : undefined}
                            onSelect={(date) => {
                              if (date) {
                                // Convert Date to YYYY-MM-DD format
                                const year = date.getFullYear();
                                const month = String(date.getMonth() + 1).padStart(2, '0');
                                const day = String(date.getDate()).padStart(2, '0');
                                const dob = `${year}-${month}-${day}`;
                                setRelativeDob(dob);
                                // Auto-calculate age when date of birth changes
                                if (dob) {
                                  const calculatedAge = calculateAge(dob);
                                  setAge(calculatedAge);
                                }
                              } else {
                                setRelativeDob('');
                                setAge('');
                              }
                            }}
                            disabled={(date) => date > new Date()}
                            captionLayout="dropdown"
                            fromYear={1900}
                            toYear={new Date().getFullYear()}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                     <Input
                      type="number"
                      
                      min="0"
                      max="120"
                      value={age}
                      disabled ={!age ||!relativeDob}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder={relativeDob ? `${t('age')} (${t('autoCalculated')})` : `${t('age')} (${t('autoCalculated')})`}
                      className="text-sm border-gray-300 focus:border-primary cursor-not-allowed"
                    />
                    <div className="flex justify-end">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          if (relativeName.trim() && age && relativeDob) {
                            setRelativeInfoSubmitted(true);
                            addUserMessage(`${relativeName} / ${age} / ${format(new Date(relativeDob), 'dd/MM/yyyy')}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setStep(3);
                              setRelativeInfoSubmitted(false);
                            }, 100);
                          }
                        }}
                        disabled={!relativeName.trim() || !age || !relativeDob}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Municipality & Barangay */}
          {step === 3 && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full space-y-3">
                    <p className="text-sm text-gray-900 mb-3">
                      {municipality && barangay 
                        ? t('verifyLocation') || 'Please verify your location (pre-filled from profile):'
                        : t('selectMunicipality')}
                    </p>
                    <SearchableSelect
                      options={GetAllMunicipalities.map((m,i) => ({   id: i, value: m.name, label: m.name }))}
                      value={municipality}
                      onValueChange={(value) => {
                        setMunicipality(value);
                        setBarangay('');
                      }}
                      placeholder={t('selectMunicipality')}
                      searchPlaceholder={t('search')}
                      className="w-full"
                    />
                    {municipality && (
                      <>
                        <p className="text-sm text-gray-900 mb-3">{t('selectBarangay')}</p>
                        <SearchableSelect
                          options={availableBarangays.map((b,i) => ({   id: i, value: b.name, label: b.name }))}
                          value={barangay}
                          onValueChange={(value) => {
                            setBarangay(value);
                            if (value) {
                              addUserMessage(`${municipality}, ${value}`);
                              addBotMessage(getT('gotIt'), 500);
                              // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                              setTimeout(() => {
                              setStep(4); // Next: Service Type
                              }, 100);
                            }
                          }}
                          placeholder={t('selectBarangay')}
                          searchPlaceholder={t('search')}
                          className="w-full"
                          disabled={!municipality}
                        />
                      </>
                    )}
                    {/* Show continue button if both are pre-filled (for "myself" case) */}
                    {municipality && barangay && whoFor === getT('myself') && (
                      <div className="flex justify-end mt-2">
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => {
                            addUserMessage(`${municipality}, ${barangay}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setStep(4); // Next: Service Type
                            }, 100);
                          }}
                        >
                          {t('continue')}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Service Type */}
          {step === 4 && !selectedService && !serviceSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-900 mb-3">{t('selectServiceType')}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {SERVICES.map((service) => (
                        <Button
                          key={service.value}
                          type="button"
                          variant="outline"
                          size="sm"
                          className="justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs"
                          onClick={() => {
                            setServiceSubmitted(true);
                            setSelectedService(service.value);
                            addUserMessage(service.label);
                            if (service.value === 'Medical Assistance') {
                            addBotMessage(getT('perfect').replace('{service}', service.label), 500);
                              // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                              setTimeout(() => {
                                setMedicalStep(0); // Start with type selection
                            setStep(5);
                                setServiceSubmitted(false);
                              }, 100);
                            } else if (service.value === 'Educational Assistance') {
                              addBotMessage(getT('perfect').replace('{service}', service.label), 500);
                              // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                              setTimeout(() => {
                                setEducationalStep(0); // Start with school selection
                                setStep(5);
                                setServiceSubmitted(false);
                              }, 100);
                            } else if (service.value === 'Burial Assistance') {
                              addBotMessage(getT('perfect').replace('{service}', service.label), 500);
                              // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                              setTimeout(() => {
                                setBurialStep(0); // Start with documents
                                setStep(5);
                                setServiceSubmitted(false);
                              }, 100);
                            } else {
                              addBotMessage(getT('perfect').replace('{service}', service.label), 500);
                              // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                              setTimeout(() => {
                                setStep(5);
                                setServiceSubmitted(false);
                              }, 100);
                            }
                          }}
                        >
                          {service.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Medical Assistance - Type Selection */}
          {step === 5 && selectedService === 'Medical Assistance' && medicalStep === 0 && !medicalAssistanceTypeSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">Which type of medical assistance do you need?</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${medicalAssistanceType === 'Medicine (DSWD)' ? 'bg-primary text-primary-foreground' : ''}`}
                        onClick={() => {
                          setMedicalAssistanceTypeSubmitted(true);
                          setMedicalAssistanceType('Medicine (DSWD)');
                          addUserMessage('Medicine (DSWD)');
                          addBotMessage('Please upload the Prescription.', 500);
                          // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                          setTimeout(() => {
                            setMedicalStep(2); // Skip hospital selection, go directly to documents
                            setMedicalAssistanceTypeSubmitted(false);
                          }, 100);
                        }}
                      >
                        <div className="flex flex-col items-start">
                          <span className="font-semibold">Medicine</span>
                        </div>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${medicalAssistanceType === 'Hospital (DOH / DSWD – rare)' ? 'bg-primary text-primary-foreground' : ''}`}
                        onClick={() => {
                          setMedicalAssistanceTypeSubmitted(true);
                          setMedicalAssistanceType('Hospital (DOH / DSWD – rare)');
                          addUserMessage('Hospital (DOH / DSWD – rare)');
                          addBotMessage('Please select the hospital.', 500);
                          // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                          setTimeout(() => {
                            setMedicalStep(1); // Go to hospital selection step
                            setMedicalAssistanceTypeSubmitted(false);
                          }, 100);
                        }}
                      >
                        <div className="flex flex-col items-start">
                          <span className="font-semibold">Hospital</span>
                        </div>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Medical Assistance - Hospital Selection */}
          {step === 5 && selectedService === 'Medical Assistance' && medicalStep === 1 && medicalAssistanceType === 'Hospital (DOH / DSWD – rare)' && !hospitalSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">Which hospital are you applying for?</p>
                    <SearchableSelect
                      options={DOH_HOSPITAL_LIST.map((h, i) => ({
                        id: i,
                        value: h.hospital,
                        label: h.hospital
                      }))}
                      value={selectedHospital}
                      onValueChange={(value) => {
                        setSelectedHospital(value);
                        if (value) {
                          setHospitalSubmitted(true);
                          addUserMessage(value);
                          addBotMessage('Please upload the Statement of Account from the Hospital.', 500);
                          setTimeout(() => {
                            setMedicalStep(2); // Move to documents + reason step
                            setHospitalSubmitted(false);
                          }, 100);
                        }
                      }}
                      placeholder="Search and select hospital..."
                      searchPlaceholder="Type to search hospitals..."
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Medical Assistance - Documents + Reason */}
          {step === 5 && selectedService === 'Medical Assistance' && medicalStep === 2 && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">{t('enterReasonDescription')}</p>
                    <Textarea
                      rows={4}
                      value={userReason}
                      onChange={(e) => setUserReason(e.target.value)}
                      placeholder={t('reasonDescriptionPlaceholder')}
                      className="resize-none text-sm border-gray-300 focus:border-primary mb-4"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey && userReason.trim() && allDocumentsUploaded) {
                          e.preventDefault();
                          addUserMessage(userReason);
                          addBotMessage(getT('thankYouForSharing'), 500);
                          // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                          setTimeout(() => {
                            setStep(7); // Go directly to AI generation (urgency will be auto-determined)
                          }, 100);
                        }
                      }}
                    />

                    <p className="text-sm text-gray-900 mb-3">
                      {medicalAssistanceType === 'Medicine (DSWD)'
                        ? 'Please upload the Prescription.'
                        : selectedHospital
                        ? `Please upload the Statement of Account from ${selectedHospital}.`
                        : 'Please upload the Statement of Account from the Hospital.'}
                    </p>
                    {requiredDocs.length > 0 && (
                      <div className="space-y-2">
                        {requiredDocs.map((document) => (
                          <div key={document.file_type} className="border border-gray-100 rounded-lg p-3 bg-white">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-sm text-gray-900">{document.file_type}</span>
                              {uploadStatus[document.file_type] === 'success' && (
                                <span className="text-green-600 text-xs flex items-center gap-1">
                                  <CheckCircle className="h-3 w-3" />
                                  Uploaded
                                </span>
                              )}
                              {uploadStatus[document.file_type] === 'uploading' && (
                                <span className="text-blue-600 text-xs flex items-center gap-1">
                                  <Loader2 className="h-3 w-3 animate-spin" /> Uploading...
                                </span>
                              )}
                            </div>
                            <input
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                              onChange={(e) => handleLocalUpload(e.target.files?.[0], document.file_type)}
                              className="w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="flex justify-end mt-3">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          if (userReason.trim() && allDocumentsUploaded) {
                            addUserMessage(userReason);
                            addBotMessage(getT('thankYouForSharing'), 500);
                            // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                            setTimeout(() => {
                              setStep(7); // Go directly to AI generation (urgency will be auto-determined)
                            }, 100);
                          }
                        }}
                        disabled={!userReason.trim() || !allDocumentsUploaded}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                    {/* {requiredDocs.length > 0 && !allDocumentsUploaded && (
                      <p className="text-xs text-amber-600 mt-2 text-right">
                        {t('pleaseUploadAllRequiredDocuments') || 'Please upload all required documents to continue'}
                      </p>
                    )} */}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Burial Assistance - Documents + Reason */}
          {step === 5 && selectedService === 'Burial Assistance' && burialStep === 0 && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">{t('enterReasonDescription')}</p>
                    <Textarea
                      rows={4}
                      value={userReason}
                      onChange={(e) => setUserReason(e.target.value)}
                      placeholder={t('reasonDescriptionPlaceholder')}
                      className="resize-none text-sm border-gray-300 focus:border-primary mb-4"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey && userReason.trim() && allDocumentsUploaded) {
                          e.preventDefault();
                          addUserMessage(userReason);
                          addBotMessage(getT('thankYouForSharing'), 500);
                          // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                          setTimeout(() => {
                            setStep(7); // Go directly to AI generation (urgency will be auto-determined)
                          }, 100);
                        }
                      }}
                    />

                    <p className="text-sm text-gray-900 mb-3">Please upload the Death Certificate.</p>
                    {requiredDocs.length > 0 && (
                      <div className="space-y-2">
                        {requiredDocs.map((document) => (
                          <div key={document.file_type} className="border border-gray-100 rounded-lg p-3 bg-white">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-sm text-gray-900">{document.file_type}</span>
                              {uploadStatus[document.file_type] === 'success' && (
                                <span className="text-green-600 text-xs flex items-center gap-1">
                                  <CheckCircle className="h-3 w-3" />
                                  Uploaded
                                </span>
                              )}
                              {uploadStatus[document.file_type] === 'uploading' && (
                                <span className="text-blue-600 text-xs flex items-center gap-1">
                                  <Loader2 className="h-3 w-3 animate-spin" /> Uploading...
                                </span>
                              )}
                            </div>
                            <input
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                              onChange={(e) => handleLocalUpload(e.target.files?.[0], document.file_type)}
                              className="w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="flex justify-end mt-3">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          if (userReason.trim() && allDocumentsUploaded) {
                            addUserMessage(userReason);
                            addBotMessage(getT('thankYouForSharing'), 500);
                            setStep(7); // Go directly to AI generation (urgency will be auto-determined)
                          }
                        }}
                        disabled={!userReason.trim() || !allDocumentsUploaded}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                    {/* {requiredDocs.length > 0 && !allDocumentsUploaded && (
                      <p className="text-xs text-amber-600 mt-2 text-right">
                        {t('pleaseUploadAllRequiredDocuments') || 'Please upload all required documents to continue'}
                      </p>
                    )} */}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - School Selection */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 0 && !schoolSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">Which school are you applying to?</p>
                    <SearchableSelect
                      options={[
                        ...collageList.map((m,i) => ({
                          id: i,
                          value: m.college, 
                          label: m.college 
                        }))
                        
                      ]}
                      value={selectedSchool}
                      onValueChange={(value) => {
                        setSelectedSchool(value);
                        if (value) {
                          setSchoolSubmitted(true);
                          addUserMessage(value);
                          // Check if school is in collageList - if yes, auto-select CHED
                          // If "Others" selected, auto-select DSWD
                          if (value === 'Others') {
                            // If "Others" selected, auto-select DSWD and ask for institution name
                            setAssistanceType('DSWD');
                            addBotMessage('DSWD (Educational Assistance) service selected automatically.', 500);
                          setTimeout(() => {
                              setEducationalStep(1); // Ask for institution name
                              setSchoolSubmitted(false);
                            }, 100);
                          } else {
                            const isInList = collageList.some(col => col.college === value);
                            if (isInList) {
                              setAssistanceType('CHED');
                              addBotMessage('CHED (Scholarship) service selected automatically.', 500);
                              setTimeout(() => {
                                setEducationalStep(2); // Skip institution name, go to academic system
                                setSchoolSubmitted(false);
                              }, 100);
                            } else {
                              // School not in list but not "Others" - auto-select CHED and ask for institution name
                              setAssistanceType('CHED');
                              addBotMessage('CHED (Scholarship) service selected automatically.', 500);
                              setTimeout(() => {
                                setEducationalStep(1); // Ask for institution name
                            setSchoolSubmitted(false);
                          }, 100);
                            }
                          }
                        }
                      }}
                      placeholder="Search and select school..."
                      searchPlaceholder="Type to search schools..."
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - Institution Name (for schools not in list) */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 1 && !institutionNameSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">Please enter the institution name:</p>
                    <Input
                      type="text"
                      value={institutionName}
                      onChange={(e) => setInstitutionName(e.target.value)}
                      placeholder="Enter institution name"
                      className="text-sm border-gray-300 focus:border-primary"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && institutionName.trim()) {
                          e.preventDefault();
                          setInstitutionNameSubmitted(true);
                          addUserMessage(institutionName);
                          addBotMessage(getT('gotIt'), 500);
                          setTimeout(() => {
                            setEducationalStep(2); // Go directly to academic system
                            setInstitutionNameSubmitted(false);
                          }, 100);
                        }
                      }}
                    />
                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          if (institutionName.trim()) {
                            setInstitutionNameSubmitted(true);
                            addUserMessage(institutionName);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(2); // Go directly to academic system
                              setInstitutionNameSubmitted(false);
                            }, 100);
                          }
                        }}
                        disabled={!institutionName.trim()}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - Academic System Selection */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 2 && !academicSystemSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">What type of academic system are you enrolled in?</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${academicSystem === 'Semester' ? 'bg-primary text-primary-foreground' : ''}`}
                        onClick={() => {
                          setAcademicSystem('Semester');
                          addUserMessage('Semester System');
                          addBotMessage(getT('gotIt'), 500);
                          setTimeout(() => {
                            setEducationalStep(3);
                            setAcademicSystemSubmitted(false);
                          }, 100);
                        }}
                      >
                        <div className="flex flex-col items-start">
                          <span className="font-semibold">1️⃣ Semester System</span>
                        </div>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${academicSystem === 'Annual' ? 'bg-primary text-primary-foreground' : ''}`}
                        onClick={() => {
                          setAcademicSystem('Annual');
                          addUserMessage('Annual System');
                          addBotMessage(getT('gotIt'), 500);
                          setTimeout(() => {
                            setEducationalStep(3);
                            setAcademicSystemSubmitted(false);
                          }, 100);
                        }}
                      >
                        <div className="flex flex-col items-start">
                          <span className="font-semibold">2️⃣ Annual System</span>
                        </div>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - Starting Year Selection (Semester System) */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 3 && academicSystem === 'Semester' && !startingYearSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">What is the starting year?</p>
                    <Input
                      type="text"
                      value={startingYear}
                      onChange={(e) => {
                        const value = e.target.value;
                        setStartingYear(value);
                        clearFieldError('startingYear');
                        // Validate on change
                        if (value.trim()) {
                          const validation = validateYear(value);
                          if (!validation.valid) {
                            setFieldError('startingYear', validation.error);
                          }
                        }
                        // Re-validate ending year if it's already set
                        if (endingYear.trim()) {
                          const endingValidation = validateEndingYear(endingYear, value);
                          if (!endingValidation.valid) {
                            setFieldError('endingYear', endingValidation.error);
                          } else {
                            clearFieldError('endingYear');
                          }
                        }
                      }}
                      placeholder="e.g., 2024, 2025, etc."
                      className={`text-sm border-gray-300 focus:border-primary ${
                        validationErrors.startingYear ? 'border-red-500 focus:border-red-500' : ''
                      }`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && startingYear.trim()) {
                          e.preventDefault();
                          const validation = validateYear(startingYear);
                          if (validation.valid) {
                            setStartingYearSubmitted(true);
                            addUserMessage(`Starting Year: ${startingYear}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(4);
                              setStartingYearSubmitted(false);
                            }, 100);
                          } else {
                            setFieldError('startingYear', validation.error);
                          }
                        }
                      }}
                    />
                    {validationErrors.startingYear && (
                      <p className="text-xs text-red-600 mt-1">{validationErrors.startingYear}</p>
                    )}
                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          const validation = validateYear(startingYear);
                          if (validation.valid) {
                            setStartingYearSubmitted(true);
                            addUserMessage(`Starting Year: ${startingYear}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(4);
                              setStartingYearSubmitted(false);
                            }, 100);
                          } else {
                            setFieldError('startingYear', validation.error);
                          }
                        }}
                        disabled={!startingYear.trim()}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - Ending Year Selection (Semester System) */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 4 && academicSystem === 'Semester' && !endingYearSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">What is the ending year?</p>
                    <Input
                      type="text"
                      value={endingYear}
                      onChange={(e) => {
                        const value = e.target.value;
                        setEndingYear(value);
                        clearFieldError('endingYear');
                        // Validate on change
                        if (value.trim()) {
                          const validation = validateEndingYear(value, startingYear);
                          if (!validation.valid) {
                            setFieldError('endingYear', validation.error);
                          }
                        }
                      }}
                      placeholder="e.g., 2028, 2029, etc."
                      className={`text-sm border-gray-300 focus:border-primary ${
                        validationErrors.endingYear ? 'border-red-500 focus:border-red-500' : ''
                      }`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && endingYear.trim()) {
                          e.preventDefault();
                          const validation = validateEndingYear(endingYear, startingYear);
                          if (validation.valid) {
                            setEndingYearSubmitted(true);
                            addUserMessage(`Ending Year: ${endingYear}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(5);
                              setEndingYearSubmitted(false);
                            }, 100);
                          } else {
                            setFieldError('endingYear', validation.error);
                          }
                        }
                      }}
                    />
                    {validationErrors.endingYear && (
                      <p className="text-xs text-red-600 mt-1">{validationErrors.endingYear}</p>
                    )}
                    {startingYear && (
                      <p className="text-xs text-gray-500 mt-1">Starting year: {startingYear}</p>
                    )}
                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          const validation = validateEndingYear(endingYear, startingYear);
                          if (validation.valid) {
                            setEndingYearSubmitted(true);
                            addUserMessage(`Ending Year: ${endingYear}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(5);
                              setEndingYearSubmitted(false);
                            }, 100);
                          } else {
                            setFieldError('endingYear', validation.error);
                          }
                        }}
                        disabled={!endingYear.trim()}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - Number of Semesters (Semester System) */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 5 && academicSystem === 'Semester' && !numberOfSemestersSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">How many semesters do you have in one academic year?</p>
                    <Input
                      type="text"
                      value={numberOfSemesters}
                      onChange={(e) => {
                        const value = e.target.value;
                        // Only allow numbers
                        if (value === '' || /^\d+$/.test(value)) {
                          setNumberOfSemesters(value);
                          clearFieldError('numberOfSemesters');
                          // Validate on change
                          if (value.trim()) {
                            const validation = validateNumber(value, 'Number of semesters', 1, 4);
                            if (!validation.valid) {
                              setFieldError('numberOfSemesters', validation.error);
                            }
                          }
                        }
                      }}
                      placeholder="e.g., 1, 2, etc."
                      className={`text-sm border-gray-300 focus:border-primary ${
                        validationErrors.numberOfSemesters ? 'border-red-500 focus:border-red-500' : ''
                      }`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && numberOfSemesters.trim()) {
                          e.preventDefault();
                          const validation = validateNumber(numberOfSemesters, 'Number of semesters', 1, 4);
                          if (validation.valid) {
                            setNumberOfSemestersSubmitted(true);
                            addUserMessage(`Number of Semesters: ${numberOfSemesters}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(6);
                              setNumberOfSemestersSubmitted(false);
                            }, 100);
                          } else {
                            setFieldError('numberOfSemesters', validation.error);
                          }
                        }
                      }}
                    />
                    {validationErrors.numberOfSemesters && (
                      <p className="text-xs text-red-600 mt-1">{validationErrors.numberOfSemesters}</p>
                    )}
                    <p className="text-xs text-gray-500 mt-1">Enter a number between 1 and 4</p>
                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          const validation = validateNumber(numberOfSemesters, 'Number of semesters', 1, 4);
                          if (validation.valid) {
                            setNumberOfSemestersSubmitted(true);
                            addUserMessage(`Number of Semesters: ${numberOfSemesters}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(6);
                              setNumberOfSemestersSubmitted(false);
                            }, 100);
                          } else {
                            setFieldError('numberOfSemesters', validation.error);
                          }
                        }}
                        disabled={!numberOfSemesters.trim()}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - Degree Level Selection (Semester System) */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 6 && academicSystem === 'Semester' && !degreeLevelSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">What is your degree level?</p>
                    <div className="grid grid-cols-1 gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${degreeLevel === 'Bachelor\'s Degree' ? 'bg-primary text-primary-foreground' : ''}`}
                        onClick={() => {
                          setDegreeLevel('Bachelor\'s Degree');
                          addUserMessage('Bachelor\'s Degree');
                          addBotMessage(getT('gotIt'), 500);
                          setTimeout(() => {
                            setEducationalStep(7);
                            setDegreeLevelSubmitted(false);
                          }, 100);
                        }}
                      >
                        <span className="font-semibold">1️⃣ Bachelor's Degree</span>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${degreeLevel === 'Master\'s Degree' ? 'bg-primary text-primary-foreground' : ''}`}
                        onClick={() => {
                          setDegreeLevel('Master\'s Degree');
                          addUserMessage('Master\'s Degree');
                          addBotMessage(getT('gotIt'), 500);
                          setTimeout(() => {
                            setEducationalStep(7);
                            setDegreeLevelSubmitted(false);
                          }, 100);
                        }}
                      >
                        <span className="font-semibold">2️⃣ Master's Degree</span>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${degreeLevel === 'Doctorate (PhD)' ? 'bg-primary text-primary-foreground' : ''}`}
                        onClick={() => {
                          setDegreeLevel('Doctorate (PhD)');
                          addUserMessage('Doctorate (PhD)');
                          addBotMessage(getT('gotIt'), 500);
                          setTimeout(() => {
                            setEducationalStep(7);
                            setDegreeLevelSubmitted(false);
                          }, 100);
                        }}
                      >
                        <span className="font-semibold">3️⃣ Doctorate (PhD)</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - Course Selection (Semester System) */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 7 && academicSystem === 'Semester' && !courseSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">What course are you applying for?</p>
                    <Input
                      type="text"
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      placeholder="e.g., Bachelor of Science in Computer Science, Nursing, etc."
                      className="text-sm border-gray-300 focus:border-primary"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && selectedCourse.trim()) {
                          e.preventDefault();
                          setCourseSubmitted(true);
                          addUserMessage(selectedCourse);
                          addBotMessage(getT('gotIt'), 500);
                          // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                          setTimeout(() => {
                            setEducationalStep(8);
                            setCourseSubmitted(false);
                          }, 100);
                        }
                      }}
                    />
                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          if (selectedCourse.trim()) {
                            setCourseSubmitted(true);
                            addUserMessage(selectedCourse);
                            addBotMessage(getT('gotIt'), 500);
                            // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                            setTimeout(() => {
                              setEducationalStep(8);
                              setCourseSubmitted(false);
                            }, 100);
                          }
                        }}
                        disabled={!selectedCourse.trim()}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - Current Year (Semester System) */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 8 && academicSystem === 'Semester' && !currentYearSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">Which year are you currently in?</p>
                    <Input
                      type="text"
                      value={currentYear}
                      onChange={(e) => setCurrentYear(e.target.value)}
                      placeholder="e.g., 1st Year, 2nd Year, 3rd Year, 4th Year, etc."
                      className="text-sm border-gray-300 focus:border-primary"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && currentYear.trim()) {
                          e.preventDefault();
                          setCurrentYearSubmitted(true);
                          addUserMessage(`Current Year: ${currentYear}`);
                          addBotMessage(getT('gotIt'), 500);
                          setTimeout(() => {
                            setEducationalStep(9);
                            setCurrentYearSubmitted(false);
                          }, 100);
                        }
                      }}
                    />
                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          if (currentYear.trim()) {
                            setCurrentYearSubmitted(true);
                            addUserMessage(`Current Year: ${currentYear}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(9);
                              setCurrentYearSubmitted(false);
                            }, 100);
                          }
                        }}
                        disabled={!currentYear.trim()}
                      >
                        {t('continue')}
                      </Button>
                        </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - Current Semester (Semester System) */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 9 && academicSystem === 'Semester' && !currentSemesterSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">Which semester are you currently in?</p>
                    <Input
                      type="text"
                      value={currentSemester}
                      onChange={(e) => setCurrentSemester(e.target.value)}
                      placeholder="e.g., 1st Semester, 2nd Semester, etc."
                      className="text-sm border-gray-300 focus:border-primary"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && currentSemester.trim()) {
                          e.preventDefault();
                          setCurrentSemesterSubmitted(true);
                          addUserMessage(`Current Semester: ${currentSemester}`);
                          addBotMessage(getT('gotIt'), 500);
                          setTimeout(() => {
                            setEducationalStep(10); // Move to reason/documents
                            setCurrentSemesterSubmitted(false);
                          }, 100);
                        }
                      }}
                    />
                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          if (currentSemester.trim()) {
                            setCurrentSemesterSubmitted(true);
                            addUserMessage(`Current Semester: ${currentSemester}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(10); // Move to reason/documents
                              setCurrentSemesterSubmitted(false);
                            }, 100);
                          }
                        }}
                        disabled={!currentSemester.trim()}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - Starting Year Selection (Annual System) */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 3 && academicSystem === 'Annual' && !startingYearSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">Please enter your academic year - Starting Year:</p>
                    <Input
                      type="text"
                      value={startingYear}
                      onChange={(e) => {
                        const value = e.target.value;
                        setStartingYear(value);
                        clearFieldError('startingYearAnnual');
                        // Validate on change
                        if (value.trim()) {
                          const validation = validateYear(value);
                          if (!validation.valid) {
                            setFieldError('startingYearAnnual', validation.error);
                          }
                        }
                        // Re-validate ending year if it's already set
                        if (endingYear.trim()) {
                          const endingValidation = validateEndingYear(endingYear, value);
                          if (!endingValidation.valid) {
                            setFieldError('endingYearAnnual', endingValidation.error);
                          } else {
                            clearFieldError('endingYearAnnual');
                          }
                        }
                      }}
                      placeholder="e.g., 2024, 2025, etc."
                      className={`text-sm border-gray-300 focus:border-primary ${
                        validationErrors.startingYearAnnual ? 'border-red-500 focus:border-red-500' : ''
                      }`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && startingYear.trim()) {
                          e.preventDefault();
                          const validation = validateYear(startingYear);
                          if (validation.valid) {
                            setStartingYearSubmitted(true);
                            addUserMessage(`Starting Year: ${startingYear}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(4);
                              setStartingYearSubmitted(false);
                            }, 100);
                          } else {
                            setFieldError('startingYearAnnual', validation.error);
                          }
                        }
                      }}
                    />
                    {validationErrors.startingYearAnnual && (
                      <p className="text-xs text-red-600 mt-1">{validationErrors.startingYearAnnual}</p>
                    )}
                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          const validation = validateYear(startingYear);
                          if (validation.valid) {
                            setStartingYearSubmitted(true);
                            addUserMessage(`Starting Year: ${startingYear}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(4);
                              setStartingYearSubmitted(false);
                            }, 100);
                          } else {
                            setFieldError('startingYearAnnual', validation.error);
                          }
                        }}
                        disabled={!startingYear.trim()}
                      >
                        {t('continue')}
                      </Button>
                        </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - Ending Year Selection (Annual System) */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 4 && academicSystem === 'Annual' && !endingYearSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">Please enter your academic year - Ending Year:</p>
                    <Input
                      type="text"
                      value={endingYear}
                      onChange={(e) => {
                        const value = e.target.value;
                        setEndingYear(value);
                        clearFieldError('endingYearAnnual');
                        // Validate on change
                        if (value.trim()) {
                          const validation = validateEndingYear(value, startingYear);
                          if (!validation.valid) {
                            setFieldError('endingYearAnnual', validation.error);
                          }
                        }
                      }}
                      placeholder="e.g., 2028, 2029, etc."
                      className={`text-sm border-gray-300 focus:border-primary ${
                        validationErrors.endingYearAnnual ? 'border-red-500 focus:border-red-500' : ''
                      }`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && endingYear.trim()) {
                          e.preventDefault();
                          const validation = validateEndingYear(endingYear, startingYear);
                          if (validation.valid) {
                            setEndingYearSubmitted(true);
                            addUserMessage(`Ending Year: ${endingYear}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(6);
                              setEndingYearSubmitted(false);
                            }, 100);
                          } else {
                            setFieldError('endingYearAnnual', validation.error);
                          }
                        }
                      }}
                    />
                    {validationErrors.endingYearAnnual && (
                      <p className="text-xs text-red-600 mt-1">{validationErrors.endingYearAnnual}</p>
                    )}
                    {startingYear && (
                      <p className="text-xs text-gray-500 mt-1">Starting year: {startingYear}</p>
                    )}
                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          const validation = validateEndingYear(endingYear, startingYear);
                          if (validation.valid) {
                            setEndingYearSubmitted(true);
                            addUserMessage(`Ending Year: ${endingYear}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(6);
                              setEndingYearSubmitted(false);
                            }, 100);
                          } else {
                            setFieldError('endingYearAnnual', validation.error);
                          }
                        }}
                        disabled={!endingYear.trim()}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - Degree Level Selection (Annual System) */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 6 && academicSystem === 'Annual' && !degreeLevelSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">What is your degree level?</p>
                    <div className="grid grid-cols-1 gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                        className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${degreeLevel === 'Bachelor\'s Degree' ? 'bg-primary text-primary-foreground' : ''}`}
                          onClick={() => {
                          setDegreeLevel('Bachelor\'s Degree');
                          addUserMessage('Bachelor\'s Degree');
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                            setEducationalStep(7);
                            setDegreeLevelSubmitted(false);
                            }, 100);
                          }}
                        >
                        <span className="font-semibold">1️⃣ Bachelor's Degree</span>
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                        className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${degreeLevel === 'Master\'s Degree' ? 'bg-primary text-primary-foreground' : ''}`}
                          onClick={() => {
                          setDegreeLevel('Master\'s Degree');
                          addUserMessage('Master\'s Degree');
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                            setEducationalStep(7);
                            setDegreeLevelSubmitted(false);
                            }, 100);
                          }}
                        >
                        <span className="font-semibold">2️⃣ Master's Degree</span>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className={`justify-start bg-white hover:bg-primary hover:text-primary-foreground text-xs ${degreeLevel === 'Doctorate (PhD)' ? 'bg-primary text-primary-foreground' : ''}`}
                        onClick={() => {
                          setDegreeLevel('Doctorate (PhD)');
                          addUserMessage('Doctorate (PhD)');
                          addBotMessage(getT('gotIt'), 500);
                          setTimeout(() => {
                            setEducationalStep(7);
                            setDegreeLevelSubmitted(false);
                          }, 100);
                        }}
                      >
                        <span className="font-semibold">3️⃣ Doctorate (PhD)</span>
                        </Button>
                    </div>
                  </div>
                </div>
              </div>
                      </div>
                    )}

          {/* Step 5: Educational Assistance - Course Selection (Annual System) */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 7 && academicSystem === 'Annual' && !courseSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">Please enter your program/course name:</p>
                    <Input
                      type="text"
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      placeholder="e.g., BA Psychology, BS Education"
                      className="text-sm border-gray-300 focus:border-primary"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && selectedCourse.trim()) {
                          e.preventDefault();
                          setCourseSubmitted(true);
                          addUserMessage(selectedCourse);
                          addBotMessage(getT('gotIt'), 500);
                          setTimeout(() => {
                            setEducationalStep(8);
                            setCourseSubmitted(false);
                          }, 100);
                        }
                      }}
                    />
                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          if (selectedCourse.trim()) {
                            setCourseSubmitted(true);
                            addUserMessage(selectedCourse);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(8);
                              setCourseSubmitted(false);
                            }, 100);
                          }
                        }}
                        disabled={!selectedCourse.trim()}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Educational Assistance - Current Year Level (Annual System) */}
          {step === 5 && selectedService === 'Educational Assistance' && educationalStep === 8 && academicSystem === 'Annual' && !currentYearLevelSubmitted && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">Which year level are you currently in?</p>
                    <Input
                      type="text"
                      value={currentYearLevel}
                      onChange={(e) => setCurrentYearLevel(e.target.value)}
                      placeholder="e.g., 1st Year, 2nd Year, 3rd Year, 4th Year, etc."
                      className="text-sm border-gray-300 focus:border-primary"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && currentYearLevel.trim()) {
                          e.preventDefault();
                          setCurrentYearLevelSubmitted(true);
                          addUserMessage(`Current Year Level: ${currentYearLevel}`);
                          addBotMessage(getT('gotIt'), 500);
                          setTimeout(() => {
                            setEducationalStep(10); // Move to reason/documents
                            setCurrentYearLevelSubmitted(false);
                          }, 100);
                        }
                      }}
                    />
                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          if (currentYearLevel.trim()) {
                            setCurrentYearLevelSubmitted(true);
                            addUserMessage(`Current Year Level: ${currentYearLevel}`);
                            addBotMessage(getT('gotIt'), 500);
                            setTimeout(() => {
                              setEducationalStep(10); // Move to reason/documents
                              setCurrentYearLevelSubmitted(false);
                            }, 100);
                          }
                        }}
                        disabled={!currentYearLevel.trim()}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Reason + Documents (for all services except Medical and Burial Assistance, or after educational steps) */}
          {step === 5 &&
            selectedService !== 'Medical Assistance' &&
            selectedService !== 'Burial Assistance' &&
            (selectedService !== 'Educational Assistance' || educationalStep === 10) && (
              <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">{t('enterReasonDescription')}</p>
                    <Textarea
                      rows={4}
                      value={userReason}
                      onChange={(e) => setUserReason(e.target.value)}
                      placeholder={t('reasonDescriptionPlaceholder')}
                      className="resize-none text-sm border-gray-300 focus:border-primary"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey && userReason.trim() && allDocumentsUploaded) {
                          e.preventDefault();
                          addUserMessage(userReason);
                          addBotMessage(getT('thankYouForSharing'), 500);
                            // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                            setTimeout(() => {
                          setStep(6);
                            }, 100);
                        }
                      }}
                    />

                    {/* Documents (Required + Optional) */}
                    {selectedService && allDocs.length > 0 && (
                      <div className="mt-4">
                        <p className="text-sm text-gray-900 mb-3">
                          {selectedService === 'Educational Assistance' 
                            ? 'Please upload the required documents (optional documents are marked)'
                            : t('uploadRequiredDocuments')}
                        </p>
                        <div className="space-y-2">
                          {allDocs.map((document) => {
                            const isRequired = document.required !== false;
                            return (
                              <div key={document.file_type} className="border border-gray-100 rounded-lg p-3 bg-white">
                              <div className="flex items-center justify-between mb-2">
                                  <span className="font-medium text-sm text-gray-900">
                                    {document.file_type}
                                    {!isRequired && (
                                      <span className="ml-2 text-xs text-gray-500 font-normal">(Optional)</span>
                                    )}
                                  </span>
                                {uploadStatus[document.file_type] === 'success' && (
                                  <span className="text-green-600 text-xs flex items-center gap-1">
                                    <CheckCircle className="h-3 w-3" />
                                    Uploaded
                                  </span>
                                )}
                                {uploadStatus[document.file_type] === 'uploading' && (
                                  <span className="text-blue-600 text-xs flex items-center gap-1">
                                    <Loader2 className="h-3 w-3 animate-spin" /> Uploading...
                                  </span>
                                )}
                              </div>
                              <input
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                                onChange={(e) => handleLocalUpload(e.target.files?.[0], document.file_type)}
                                className="w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                              />
                            </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end mt-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          if (userReason.trim() && allDocumentsUploaded) {
                            addUserMessage(userReason);
                            addBotMessage(getT('thankYouForSharing'), 500);
                              // Wait for bot message to complete (500ms delay + 800ms typing = 100ms)
                              setTimeout(() => {
                            setStep(7); // Go directly to AI generation (urgency will be auto-determined)
                              }, 100);
                          }
                        }}
                        disabled={!userReason.trim() || !allDocumentsUploaded}
                      >
                        {t('continue')}
                      </Button>
                    </div>
                   
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 7: Generate AI */}
          {step === 7 && !aiData.case_title && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-900 mb-3">{t('perfectAllInfo')}</p>
                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-600">{t('whoIsThisFor')}:</span>
                        <span className="font-medium">{whoFor}</span>
                      </div>
                      {whoFor === getT('relative') && relativeName && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">{t('fullName') || 'Full name'}:</span>
                          <span className="font-medium">{relativeName}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-600">{t('age')}:</span>
                        <span className="font-medium">{age}</span>
                      </div>
                      {whoFor === getT('relative') && relativeDob && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">{t('dateOfBirth') || 'Date of birth'}:</span>
                          <span className="font-medium">{relativeDob}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-600">{t('municipality')}:</span>
                        <span className="font-medium">{municipality}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">{t('barangay')}:</span>
                        <span className="font-medium">{barangay}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">{t('selectServiceType')}:</span>
                        <span className="font-medium">
                          {SERVICES.find((s) => s.value === selectedService)?.label ?? selectedService}
                        </span>
                      </div>
                      {/* {selectedService === 'Medical Assistance' && medicalAssistanceType && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Medical Type:</span>
                          <span className="font-medium">{medicalAssistanceType}</span>
                        </div>
                      )} */}
                      {selectedService === 'Medical Assistance' && selectedHospital && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Selected Hospital:</span>
                          <span className="font-medium">{selectedHospital}</span>
                        </div>
                      )}
                      {selectedService === 'Educational Assistance' && (
                        <>
                          {(selectedSchool || institutionName) && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">School/Institution:</span>
                              <span className="font-medium">{selectedSchool === 'Others' ? institutionName : selectedSchool}</span>
                            </div>
                          )}
                          {academicSystem && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Academic System:</span>
                              <span className="font-medium">{academicSystem}</span>
                            </div>
                          )}
                          {startingYear && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Starting Year:</span>
                              <span className="font-medium">{startingYear}</span>
                            </div>
                          )}
                          {endingYear && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Ending Year:</span>
                              <span className="font-medium">{endingYear}</span>
                            </div>
                          )}
                          {academicSystem === 'Semester' && numberOfSemesters && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Number of Semesters:</span>
                              <span className="font-medium">{numberOfSemesters}</span>
                            </div>
                          )}
                          {degreeLevel && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Degree Level:</span>
                              <span className="font-medium">{degreeLevel}</span>
                            </div>
                          )}
                          {selectedCourse && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Course/Program:</span>
                              <span className="font-medium">{selectedCourse}</span>
                            </div>
                          )}
                          {academicSystem === 'Semester' && currentYear && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Current Year:</span>
                              <span className="font-medium">{currentYear}</span>
                            </div>
                          )}
                          {academicSystem === 'Semester' && currentSemester && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Current Semester:</span>
                              <span className="font-medium">{currentSemester}</span>
                            </div>
                          )}
                          {academicSystem === 'Annual' && currentYearLevel && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Current Year Level:</span>
                              <span className="font-medium">{currentYearLevel}</span>
                            </div>
                          )}
                       
                        </>
                      )}
                   
                    </div>

                    {!generating && (
                      <div className="mt-3">
                        <Button type="button" size="sm" onClick={handleGenerate} disabled={generating}>
                          <Sparkles className="mr-2 h-4 w-4" />
                          {t('generateCaseDetails')}
                        </Button>
                      </div>
                    )}
                    {generating && (
                      <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>{t('generatingCaseDetails')}</span>
                      </div>
                    )}
                    {error && (
                      <Alert variant="destructive" className="mt-3">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{String(error)}</AlertDescription>
                      </Alert>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 7: Review & Edit */}
          {step === 7 && aiData.case_title && (
            <div className="flex justify-start animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div className="w-full">
                    <p className="text-sm text-gray-900 mb-3">{t('reviewCaseDetails')}</p>
                    <div className="space-y-3 bg-white rounded-lg p-3 border border-gray-100">
                      <div className="space-y-1">
                        <Label htmlFor="case_summary" className="text-xs font-semibold text-gray-700">
                          {t('caseSummary')}
                        </Label>
                        <Textarea
                          id="case_summary"
                          rows={3}
                          value={aiData.case_summary}
                          onChange={(e) => setAiData((prev) => ({ ...prev, case_summary: e.target.value }))}
                          className="resize-none text-sm"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={handleRegenerate}
                        disabled={generating}
                      >
                        {generating ? (
                          <>
                            <Loader2 className="mr-2 h-3 w-3 animate-spin" /> {t('regenerating')}
                          </>
                        ) : (
                          <>
                            <Sparkles className="mr-2 h-3 w-3" /> {t('regenerate')}
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Submit */}
          {step === 7 && aiData.case_title && !error && (
            <div className="flex justify-start mt-4 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-900 mb-3">{t('onceReviewedUploaded')}</p>
                    <div className="flex gap-2">
                      <Button type="button" variant="outline" size="sm" onClick={() => router.back()} disabled={submitting}>
                        {t('cancel')}
                      </Button>
                      <Button type="button" size="sm" onClick={handleSubmit} disabled={submitting}>
                        {submitting ? (
                          <>
                            <Loader2 className="mr-2 h-3 w-3 animate-spin" /> {t('submittingCase')}
                          </>
                        ) : (
                          t('submitCase')
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Progress Bar */}
        <div className="border-t border-gray-100 p-4 bg-gray-50">
          <div className="space-y-2">
            <Progress value={progressPercentage} className="h-2" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {canGoBack() && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleBack}
                    className="flex items-center gap-1"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    {t('back') || 'Back'}
                  </Button>
                )}
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-500">
              <span>{Math.round(progressPercentage)}% Complete</span>
              <span>
                Step {step + 1} of {TOTAL_STEPS}
              </span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>



      {/* Error/Warning Dialog */}
      <Dialog open={!!error} onOpenChange={(open) => {
        if (!open) {
          setError(null);
          if (error === 'VALIDATION_ERROR_PREVIOUS_CASE') {
            router.replace('/dashboard/assistance');
          }
        }
      }}>
        <DialogContent className="sm:max-w-[425px] flex flex-col !translate-x-[-50%] !translate-y-[-50%] !left-[50%] !top-[50%] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:!slide-out-to-left-0 data-[state=closed]:!slide-out-to-top-0 data-[state=open]:!slide-in-from-left-0 data-[state=open]:!slide-in-from-top-0">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {error === 'VALIDATION_ERROR_PREVIOUS_CASE' ? (
                <>
                  <AlertCircle className="h-5 w-5 text-amber-600" />
                  <span className="text-amber-900">{t('previousCaseNotResolved')}</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-5 w-5 text-red-600" />
                  <span className="text-red-900">{t('error') || 'Error'}</span>
                </>
              )}
            </DialogTitle>
            <DialogDescription className="pt-2">
              {error === 'VALIDATION_ERROR_PREVIOUS_CASE' ? (
                <div className="space-y-3 text-left">
                  <p className="text-sm text-gray-700">{t('previousCaseNotResolvedMessage')}</p>
                  <p className="text-xs text-amber-700 italic">
                    {t('redirecting') || 'Redirecting to assistance page in 10 seconds...'}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-gray-700">{String(error)}</p>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant={error === 'VALIDATION_ERROR_PREVIOUS_CASE' ? 'default' : 'destructive'}
              onClick={() => {
                setError(null);
                if (error === 'VALIDATION_ERROR_PREVIOUS_CASE') {
                  router.replace('/dashboard/assistance');
                }
              }}
            >
              {error === 'VALIDATION_ERROR_PREVIOUS_CASE' ? t('ok') || 'OK' : t('close') || 'Close'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Dialog>
  );
}