export const AKAP_DSWD_MEDICAL_ASSISTANCE = [
  {
    id: 1,
    file_type: "Prescription",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 2,
    file_type: "Medical Certificate",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 3,
    file_type: "Certificate of Low Income",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 4,
    file_type: "Photocopies of National ID",
    status: false,
    file_name: null,
    file_url: null,
  },
];
export const AKAP_DSWD_Burial_Assistance = [
  {
    id: 1,
    file_type: "SOA or Bill from Funeral Homes",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 2,
    file_type: "Certified true copy Death Certificate",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 3,
    file_type: "Certificate of Low Income",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 4,
    file_type: "Photocopies of National ID",
    status: false,
    file_name: null,
    file_url: null,
  },
];
export const DOH_MAIFIP = [
  {
    id: 1,
    file_type: "Unified Intake Sheet or UIS",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 2,
    file_type: "Hospital Bill",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 3,
    file_type: "ID with District Address",
    status: false,
    file_name: null,
    file_url: null,
  },
];
export const FINANCIAL_ASSISTANCE_For_CRISIS = [
  {
    id: 1,
    file_type: "DISASTER REPORT",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 2,
    file_type: "Low Income from Barangay",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 3,
    file_type: "Photocopies of National ID",
    status: false,
    file_name: null,
    file_url: null,
  },
];
export const Educational_Assistance = [
  {
    id: 1,
    file_type: "School Billing Statement",
    status: false,
    file_name: null,
    file_url: null,
    required: true,
  },
  {
    id: 2,
    file_type: "Government-Issued ID",
    status: false,
    file_name: null,
    file_url: null,
    required: true,
  },
  {
    id: 3,
    file_type: "Student ID",
    status: false,
    file_name: null,
    file_url: null,
    required: true,
  },
  {
    id: 4,
    file_type: "Certificate of Enrollment",
    status: false,
    file_name: null,
    file_url: null,
    required: false,
  },
  {
    id: 5,
    file_type: "Barangay Certificate of Low Income",
    status: false,
    file_name: null,
    file_url: null,
    required: false,
  },
];
export const Financial_Assistance_for_Burial = [
  {
    id: 1,
    file_type: "SOA or BILL from Funeral Homes",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 2,
    file_type: "Death Cert",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 3,
    file_type: "Low Income from Barangay",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 4,
    file_type: "Photocopies of National ID",
    status: false,
    file_name: null,
    file_url: null,
  },
];
export const Financial_Assistance_for_Medical = [
  {
    id: 1,
    file_type: "Prescription",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 2,
    file_type: "Medical Certificate",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 3,
    file_type: "Certificate of Low Income",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 4,
    file_type: "Photocopies of National ID",
    status: false,
    file_name: null,
    file_url: null,
  },
];
export const Scholarship = [
  {
    id: 1,
    file_type: "COE or COR proof of enrollment",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 2,
    file_type: "Cert of Low Income with gross income per year",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 3,
    file_type: "2x2 ID Picture",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 4,
    file_type: "Endorsement",
    status: false,
    file_name: null,
    file_url: null,
  },
  {
    id: 5,
    file_type: "Long Brown Envelope",
    status: false,
    file_name: null,
    file_url: null,
  },
];

// Medical Assistance sub-types
export const MEDICINE_DSWD_DOCUMENTS = [
  {
    id: 1,
    file_type: "Prescription",
    status: false,
    file_name: null,
    file_url: null,
  },
];

export const HOSPITAL_DOH_DSWD_DOCUMENTS = [
  {
    id: 1,
    file_type: "Statement of Account from Hospital",
    status: false,
    file_name: null,
    file_url: null,
  },
];

// Burial Assistance documents
export const BURIAL_DSWD_DOCUMENTS = [
  {
    id: 1,
    file_type: "Death Certificate",
    status: false,
    file_name: null,
    file_url: null,
  },
];

// Service to document requirements mapping
export const SERVICE_DOCUMENT_MAP = {
  'AKAP DSWD Medical Assistance': AKAP_DSWD_MEDICAL_ASSISTANCE,
  'AKAP DSWD Burial Assistance': AKAP_DSWD_Burial_Assistance,
  'DOH MAIFIP': DOH_MAIFIP,
  'Financial Assistance for Crisis': FINANCIAL_ASSISTANCE_For_CRISIS,
  'Educational Assistance': Educational_Assistance,
  'Financial Assistance for Burial': Financial_Assistance_for_Burial,
  'Scholarship': Scholarship,
  // Sub-type mappings
  'Medicine (DSWD)': MEDICINE_DSWD_DOCUMENTS,
  'Hospital (DOH / DSWD – rare)': HOSPITAL_DOH_DSWD_DOCUMENTS,
  'Burial Assistance': BURIAL_DSWD_DOCUMENTS,
};