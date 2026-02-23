export interface Patient {
  id: number;
  name: string;
  age: number;
  email: string;
  phone: string;
  lastVisit: string;
  status: "active" | "inactive" | "new";
  condition: string;
  address: string;
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  medicalHistory: {
    chronicConditions: string[];
    allergies: string[];
    medications: string[];
  };
}

export interface Appointment {
  id: number;
  patientId: number;
  patientName: string;
  date: string;
  time: string;
  duration: number;
  type: "regular" | "follow-up" | "consultation" | "emergency";
  status: "scheduled" | "confirmed" | "completed" | "cancelled" | "pending";
  notes: string;
  doctor: string;
}

export const mockPatients: Patient[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    age: 34,
    email: "sarah.johnson@email.com",
    phone: "(555) 123-4567",
    lastVisit: "2024-02-15",
    status: "active",
    condition: "Hypertension",
    address: "123 Main St, Anytown, USA 12345",
    emergencyContact: {
      name: "Michael Johnson",
      phone: "(555) 987-6543",
      relationship: "Spouse",
    },
    medicalHistory: {
      chronicConditions: ["Hypertension", "Type 2 Diabetes"],
      allergies: ["Penicillin", "Peanuts"],
      medications: ["Lisinopril", "Metformin"],
    },
  },
  {
    id: 2,
    name: "Michael Chen",
    age: 45,
    email: "michael.chen@email.com",
    phone: "(555) 234-5678",
    lastVisit: "2024-02-10",
    status: "active",
    condition: "Annual Checkup",
    address: "456 Oak Ave, Sometown, USA 67890",
    emergencyContact: {
      name: "Lisa Chen",
      phone: "(555) 876-5432",
      relationship: "Spouse",
    },
    medicalHistory: {
      chronicConditions: [],
      allergies: ["Shellfish"],
      medications: ["Multivitamin"],
    },
  },
  {
    id: 3,
    name: "Emily Davis",
    age: 28,
    email: "emily.davis@email.com",
    phone: "(555) 345-6789",
    lastVisit: "2024-02-20",
    status: "new",
    condition: "Migraine",
    address: "789 Pine Rd, Villagetown, USA 11223",
    emergencyContact: {
      name: "Robert Davis",
      phone: "(555) 765-4321",
      relationship: "Father",
    },
    medicalHistory: {
      chronicConditions: ["Migraine"],
      allergies: [],
      medications: ["Sumatriptan"],
    },
  },
  {
    id: 4,
    name: "Robert Wilson",
    age: 67,
    email: "robert.wilson@email.com",
    phone: "(555) 456-7890",
    lastVisit: "2024-02-08",
    status: "active",
    condition: "Arthritis",
    address: "321 Elm St, Townsville, USA 33445",
    emergencyContact: {
      name: "Mary Wilson",
      phone: "(555) 654-3210",
      relationship: "Spouse",
    },
    medicalHistory: {
      chronicConditions: ["Arthritis", "High Cholesterol"],
      allergies: ["None"],
      medications: ["Ibuprofen", "Atorvastatin"],
    },
  },
  {
    id: 5,
    name: "Lisa Anderson",
    age: 52,
    email: "lisa.anderson@email.com",
    phone: "(555) 567-8901",
    lastVisit: "2024-02-18",
    status: "active",
    condition: "Diabetes Management",
    address: "654 Maple Dr, Cityville, USA 55667",
    emergencyContact: {
      name: "David Anderson",
      phone: "(555) 543-2109",
      relationship: "Spouse",
    },
    medicalHistory: {
      chronicConditions: ["Type 2 Diabetes"],
      allergies: ["Sulfa drugs"],
      medications: ["Insulin", "Metformin"],
    },
  },
  {
    id: 6,
    name: "James Taylor",
    age: 41,
    email: "james.taylor@email.com",
    phone: "(555) 678-9012",
    lastVisit: "2024-01-25",
    status: "inactive",
    condition: "Back Pain",
    address: "987 Cedar Ln, Hamlet, USA 77889",
    emergencyContact: {
      name: "Jennifer Taylor",
      phone: "(555) 432-1098",
      relationship: "Spouse",
    },
    medicalHistory: {
      chronicConditions: ["Chronic Back Pain"],
      allergies: ["None"],
      medications: ["Physical Therapy"],
    },
  },
  {
    id: 7,
    name: "Maria Garcia",
    age: 29,
    email: "maria.garcia@email.com",
    phone: "(555) 789-0123",
    lastVisit: "2024-02-22",
    status: "new",
    condition: "Pregnancy Care",
    address: "147 Birch Way, Borough, USA 99001",
    emergencyContact: {
      name: "Carlos Garcia",
      phone: "(555) 321-0987",
      relationship: "Spouse",
    },
    medicalHistory: {
      chronicConditions: [],
      allergies: ["Latex"],
      medications: ["Prenatal Vitamins"],
    },
  },
  {
    id: 8,
    name: "William Brown",
    age: 58,
    email: "william.brown@email.com",
    phone: "(555) 890-1234",
    lastVisit: "2024-02-12",
    status: "active",
    condition: "Heart Disease",
    address: "258 Spruce St, Metro, USA 22334",
    emergencyContact: {
      name: "Patricia Brown",
      phone: "(555) 210-9876",
      relationship: "Spouse",
    },
    medicalHistory: {
      chronicConditions: ["Coronary Artery Disease"],
      allergies: ["Aspirin"],
      medications: ["Beta Blockers", "Statins"],
    },
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: 1,
    patientId: 1,
    patientName: "Sarah Johnson",
    date: "2024-02-23",
    time: "09:00 AM",
    duration: 30,
    type: "regular",
    status: "confirmed",
    notes: "Routine blood pressure check",
    doctor: "Dr. Smith",
  },
  {
    id: 2,
    patientId: 2,
    patientName: "Michael Chen",
    date: "2024-02-23",
    time: "09:30 AM",
    duration: 30,
    type: "follow-up",
    status: "confirmed",
    notes: "Review lab results",
    doctor: "Dr. Johnson",
  },
  {
    id: 3,
    patientId: 3,
    patientName: "Emily Davis",
    date: "2024-02-23",
    time: "10:00 AM",
    duration: 45,
    type: "consultation",
    status: "pending",
    notes: "New patient consultation",
    doctor: "Dr. Williams",
  },
  {
    id: 4,
    patientId: 4,
    patientName: "Robert Wilson",
    date: "2024-02-23",
    time: "10:30 AM",
    duration: 30,
    type: "emergency",
    status: "confirmed",
    notes: "Urgent pain management",
    doctor: "Dr. Smith",
  },
  {
    id: 5,
    patientId: 5,
    patientName: "Lisa Anderson",
    date: "2024-02-23",
    time: "11:00 AM",
    duration: 30,
    type: "regular",
    status: "confirmed",
    notes: "Diabetes management review",
    doctor: "Dr. Johnson",
  },
  {
    id: 6,
    patientId: 7,
    patientName: "Maria Garcia",
    date: "2024-02-23",
    time: "02:00 PM",
    duration: 45,
    type: "regular",
    status: "confirmed",
    notes: "Prenatal checkup",
    doctor: "Dr. Williams",
  },
  {
    id: 7,
    patientId: 8,
    patientName: "William Brown",
    date: "2024-02-23",
    time: "03:00 PM",
    duration: 30,
    type: "follow-up",
    status: "confirmed",
    notes: "Cardiac review",
    doctor: "Dr. Smith",
  },
];
