export interface Judge {
  name: string;
  qualification: string;
}

export interface Coordinator {
  name: string;
  class: string;
  phone: string;
}

export interface StudentCoordinator {
  name: string;
  phone: string;
}

export interface User {
  id: string;
  username: string;
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  website?: string;
}

// 👇 Move Event above AppState
export interface Event {
  id: string;
  name: string;
  type: string;
  eventLogo?: string;
  venue: string;
  description: string;
  rules?: string;
  date?: string;
  time: string;
  judges: Judge[];
  coordinators?: Coordinator[];
  studentCoordinators?: StudentCoordinator[];
  participationType: 'Solo' | 'Team';
  participants?: number;
  createdAt?: string;
}

export interface AppState {
  events: Event[];
  user: User | null;
  feedbackEnabled: boolean;
  sponsors: Sponsor[];
}

export interface Registration {
  id: number;
  studentName: string;
  rollNo: string;
  contactNumber: string;
  email: string;
  collegeName: string;
  department: string;
  degree: string;
  year: string;
  event1?: Event;
  event2?: Event;
  totalAmount: number;
  paymentStatus: string;
  registrationDate: string;
}

export interface CreateEventData {
  name: string;
  type: string;
  eventLogo: File | null;
  venue: string;
  description: string;
  judges: string[];
  studentCoordinators: StudentCoordinator[];
  time: string;
}
