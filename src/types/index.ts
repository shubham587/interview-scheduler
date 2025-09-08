// Global TypeScript interfaces for the interview scheduling app

// Re-export interfaces from dummy data files
export type {
  TimeSlot,
  DateSlot,
  Recruiter,
  Company,
  JobPosition,
  InterviewDetails,
  InterviewMode
} from '../dummy/recruiter';

// Application state interfaces
export interface AppState {
  currentStep: SchedulingStep;
  selectedDate?: string;
  selectedTimeSlot?: TimeSlot;
  selectedMode?: InterviewMode;
  candidateInfo?: CandidateInfo;
  timezone: string;
  isLoading: boolean;
  errors: Record<string, string>;
}

export enum SchedulingStep {
  WELCOME = 'welcome',
  SELECT_DATE = 'select_date',
  SELECT_TIME = 'select_time',
  SELECT_MODE = 'select_mode',
  CANDIDATE_INFO = 'candidate_info',
  SUMMARY = 'summary',
  CONFIRMATION = 'confirmation'
}

// Form interfaces
export interface CandidateInfo {
  fullName: string;
  email: string;
  phone?: string;
  resume?: File;
  linkedin?: string;
  portfolio?: string;
  notes?: string;
}

export interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  resume?: string;
  general?: string;
}

// Timezone interface
export interface Timezone {
  code: string;
  name: string;
  offset: string;
}

// Calendar interfaces
export interface CalendarProps {
  availableDates: DateSlot[];
  selectedDate?: string;
  onDateSelect: (date: string) => void;
  timezone: string;
}

export interface TimeSlotProps {
  slots: TimeSlot[];
  selectedSlot?: TimeSlot;
  onSlotSelect: (slot: TimeSlot) => void;
}

// Component props interfaces
export interface WelcomeCardProps {
  recruiter: Recruiter;
  company: Company;
  job: JobPosition;
  candidateName?: string;
}

export interface StepperProps {
  currentStep: SchedulingStep;
  completedSteps: SchedulingStep[];
  onStepClick: (step: SchedulingStep) => void;
}

export interface TimezoneBarProps {
  selectedTimezone: string;
  availableTimezones: Timezone[];
  onTimezoneChange: (timezone: string) => void;
}

export interface ModeSelectorProps {
  modes: InterviewMode[];
  selectedMode?: InterviewMode;
  onModeSelect: (mode: InterviewMode) => void;
}

export interface CandidateFormProps {
  candidateInfo?: CandidateInfo;
  errors?: FormErrors;
  onFormSubmit: (info: CandidateInfo) => void;
  onFormChange: (field: keyof CandidateInfo, value: string | File) => void;
  isLoading?: boolean;
}

export interface SummaryCardProps {
  selectedDate?: string;
  selectedTimeSlot?: TimeSlot;
  selectedMode?: InterviewMode;
  candidateInfo?: CandidateInfo;
  recruiter: Recruiter;
  company: Company;
  job: JobPosition;
  onEdit: (step: SchedulingStep) => void;
}

export interface ConfirmationProps {
  appointmentDetails: AppointmentDetails;
  onReschedule: () => void;
  onCalendarAdd: () => void;
  onEmailReminder: () => void;
}

// Appointment summary interface
export interface AppointmentDetails {
  id: string;
  date: string;
  timeSlot: TimeSlot;
  mode: InterviewMode;
  candidate: CandidateInfo;
  recruiter: Recruiter;
  company: Company;
  job: JobPosition;
  createdAt: Date;
  status: 'scheduled' | 'confirmed' | 'cancelled' | 'completed';
}

// API response interfaces (for future backend integration)
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
}

export interface ScheduleInterviewRequest {
  dateSlotId: string;
  timeSlotId: string;
  modeId: string;
  candidateInfo: CandidateInfo;
  timezone: string;
}

export interface ScheduleInterviewResponse {
  appointmentId: string;
  confirmationCode: string;
  calendarLink: string;
  meetingLink?: string;
}

// Utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type Required<T, K extends keyof T> = Omit<T, K> & Pick<T, K>;

// Event handler types
export type StepChangeHandler = (step: SchedulingStep) => void;
export type DateSelectHandler = (date: string) => void;
export type TimeSlotSelectHandler = (slot: TimeSlot) => void;
export type ModeSelectHandler = (mode: InterviewMode) => void;
export type FormSubmitHandler = (info: CandidateInfo) => void;
export type TimezoneChangeHandler = (timezone: string) => void;

// Validation types
export interface ValidationRule<T> {
  validator: (value: T) => boolean;
  message: string;
}

export interface FieldValidation {
  required?: boolean;
  rules?: ValidationRule<any>[];
}

export type FormValidationSchema = Record<keyof CandidateInfo, FieldValidation>;