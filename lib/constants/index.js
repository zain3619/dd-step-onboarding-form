export const STEPS = [
  {
    id: 1,
    title: 'Personal Information',
    fields: ['first_name', 'middle_name', 'last_name', 'suffix', 'date_of_birth', 'age', 'gender', 'marital_status', 'religion', 'occupation', 'phone_number']
  },
  {
    id: 2,
    title: 'Address Information',
    fields: ['municipality', 'barangay', 'precinct_number', 'address']
  },
  {
    id: 3,
    title: 'Additional Information',
    fields: ['designation']
  }
];

export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' }
];

export const MARITAL_STATUS_OPTIONS = [
  { value: 'single', label: 'Single' },
  { value: 'married', label: 'Married' },
  { value: 'divorced', label: 'Divorced' },
  { value: 'widowed', label: 'Widowed' }
];