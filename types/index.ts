// User roles
export type UserRole = 'patient' | 'doctor' | 'nurse' | 'admin' | 'lab_technician';

// User types
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  address?: string;
}

// Patient types
export interface Patient extends User {
  role: 'patient';
  medicalHistory: MedicalHistory[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  labReports: LabReport[];
  aiHealthScore?: number;
  riskLevel?: 'low' | 'medium' | 'high' | 'critical';
}

// Doctor types
export interface Doctor extends User {
  role: 'doctor';
  specialization: string;
  qualification: string;
  experience: number;
  availability: Availability[];
  rating?: number;
  consultationFee?: number;
}

// Appointment types
export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  date: string;
  time: string;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  type: 'regular' | 'emergency' | 'follow-up';
  aiPriority?: 'low' | 'medium' | 'high' | 'urgent';
  symptoms?: string[];
  notes?: string;
  consultationType: 'in-person' | 'video' | 'phone';
}

// Medical History
export interface MedicalHistory {
  id: string;
  date: string;
  condition: string;
  diagnosis: string;
  treatment: string;
  doctorName: string;
  notes?: string;
}

// Prescription
export interface Prescription {
  id: string;
  date: string;
  doctorName: string;
  medications: Medication[];
  diagnosis: string;
  notes?: string;
}

export interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}

// Lab Report
export interface LabReport {
  id: string;
  date: string;
  testName: string;
  testType: string;
  results: LabResult[];
  status: 'pending' | 'completed' | 'reviewed';
  technicianName?: string;
  doctorName?: string;
  aiSummary?: string;
  fileUrl?: string;
}

export interface LabResult {
  parameter: string;
  value: string;
  unit: string;
  normalRange: string;
  status: 'normal' | 'high' | 'low' | 'critical';
}

// Availability
export interface Availability {
  day: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

// AI Insights
export interface AIInsight {
  id: string;
  type: 'health_alert' | 'risk_prediction' | 'recommendation' | 'diagnosis_support';
  severity: 'info' | 'warning' | 'critical';
  title: string;
  description: string;
  confidence: number;
  timestamp: string;
  relatedData?: any;
  actionable: boolean;
  action?: string;
}

// Hospital Stats
export interface HospitalStats {
  totalPatients: number;
  activeAppointments: number;
  bedOccupancy: {
    total: number;
    occupied: number;
    available: number;
    percentage: number;
  };
  icuStats: {
    total: number;
    occupied: number;
    critical: number;
  };
  emergencyQueue: number;
  staffOnDuty: {
    doctors: number;
    nurses: number;
    technicians: number;
  };
  todayAdmissions: number;
  todayDischarges: number;
}

// Notification
export interface Notification {
  id: string;
  type: 'appointment' | 'prescription' | 'lab_result' | 'emergency' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  severity?: 'info' | 'warning' | 'critical';
}

// Chatbot Message
export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  message: string;
  timestamp: string;
  type: 'text' | 'suggestion' | 'action';
  suggestions?: string[];
  action?: {
    type: 'book_appointment' | 'emergency' | 'view_report';
    data?: any;
  };
}

// Time Slot
export interface TimeSlot {
  time: string;
  available: boolean;
  aiRecommended?: boolean;
  reason?: string;
}
