// Registration Service - Backend API endpoints
// Connects to Spring Boot backend at http://localhost:9090

// Update RegistrationFormData to match backend payload structure
export type RegistrationFormData = {
  registration: {
    student_name: string;
    roll_no: string;
    contact_number: string;
    email: string;
    college_name: string;
    department: string;
    degree: string;
    year: string;
    // REMOVE event1 and event2 here!
  };
  selectedEventNames: string[];
};

import type { Event } from '@/types';
export interface Registration {
  event1?: Event;
  event2?: Event;
  id: number;
  studentName: string;
  rollNo: string;
  contactNumber: string;
  email: string;
  collegeName: string;
  department: string;
  degree: string;
  year: string;
  totalAmount: number;
  paymentStatus: string;
  registrationDate: string;
}

export interface RegistrationApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
  error?: string;
  id?: number;
}

class RegistrationService {
  private readonly BASE_URL = 'http://localhost:9090/api';

  // POST /api/registrations - Create new registration
  async createRegistration(formData: RegistrationFormData): Promise<RegistrationApiResponse<Registration>> {
    try {
      const response = await fetch(`${this.BASE_URL}/registrations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const result = await response.json();
        return {
          success: true,
          data: result.data ?? result, // fallback if result.data is undefined
          message: result.message ?? 'Registration successful',
          id: result.id
        };
      } else {
        let errorResult: Record<string, unknown> = {};
        try {
          errorResult = await response.json();
        } catch {
          errorResult = {};
        }
        return {
          success: false,
          message: String(errorResult.message) || `Failed to create registration: ${response.statusText}`,
          error: `HTTP ${response.status}`
        };
      }
    } catch (error) {
      return {
        success: false,
        message: 'Failed to connect to backend',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // GET /api/registrations - Get all registrations
  async getAllRegistrations(): Promise<RegistrationApiResponse<Registration[]>> {
    try {
      const response = await fetch(`${this.BASE_URL}/registrations`);
      
      if (response.ok) {
        const registrations: Registration[] = await response.json();
        return {
          success: true,
          data: registrations,
          message: 'Registrations retrieved successfully'
        };
      } else {
        return {
          success: false,
          message: `Failed to fetch registrations: ${response.statusText}`,
          error: `HTTP ${response.status}`
        };
      }
    } catch (error) {
      return {
        success: false,
        message: 'Failed to connect to backend',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // GET /api/registrations/{id} - Get registration by ID
  async getRegistrationById(id: number): Promise<RegistrationApiResponse<Registration>> {
    try {
      const response = await fetch(`${this.BASE_URL}/registrations/${id}`);
      
      if (response.ok) {
        const registration: Registration = await response.json();
        return {
          success: true,
          data: registration,
          message: 'Registration retrieved successfully'
        };
      } else if (response.status === 404) {
        return {
          success: false,
          message: 'Registration not found'
        };
      } else {
        return {
          success: false,
          message: `Failed to fetch registration: ${response.statusText}`,
          error: `HTTP ${response.status}`
        };
      }
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve registration',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // GET /api/registrations/event/{eventId} - Get registrations by event ID
  async getRegistrationsByEventId(eventId: number): Promise<RegistrationApiResponse<Registration[]>> {
    try {
      const response = await fetch(`${this.BASE_URL}/registrations/event/${eventId}`);
      
      if (response.ok) {
        const registrations: Registration[] = await response.json();
        return {
          success: true,
          data: registrations,
          message: `Found ${registrations.length} registrations for event`
        };
      } else {
        return {
          success: false,
          message: `Failed to fetch registrations: ${response.statusText}`,
          error: `HTTP ${response.status}`
        };
      }
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve registrations',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // GET /api/registrations/event-name/{eventName} - Get registrations by event name
  async getRegistrationsByEventName(eventName: string): Promise<RegistrationApiResponse<Registration[]>> {
    try {
      const response = await fetch(`${this.BASE_URL}/registrations/event-name/${encodeURIComponent(eventName)}`);
      
      if (response.ok) {
        const registrations: Registration[] = await response.json();
        return {
          success: true,
          data: registrations,
          message: `Found ${registrations.length} registrations for event`
        };
      } else {
        return {
          success: false,
          message: `Failed to fetch registrations: ${response.statusText}`,
          error: `HTTP ${response.status}`
        };
      }
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve registrations',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // GET /api/registrations/email/{email} - Get registrations by email
  async getRegistrationsByEmail(email: string): Promise<RegistrationApiResponse<Registration[]>> {
    try {
      const response = await fetch(`${this.BASE_URL}/registrations/email/${encodeURIComponent(email)}`);
      
      if (response.ok) {
        const registrations: Registration[] = await response.json();
        return {
          success: true,
          data: registrations,
          message: `Found ${registrations.length} registrations for email`
        };
      } else {
        return {
          success: false,
          message: `Failed to fetch registrations: ${response.statusText}`,
          error: `HTTP ${response.status}`
        };
      }
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve registrations',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // PUT /api/registrations/{id} - Update registration
  async updateRegistration(id: number, updateData: Partial<RegistrationFormData>): Promise<RegistrationApiResponse<Registration>> {
    try {
      const response = await fetch(`${this.BASE_URL}/registrations/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updateData)
      });
      
      if (response.ok) {
        const result = await response.json();
        return {
          success: true,
          data: result.data,
          message: result.message
        };
      } else if (response.status === 404) {
        return {
          success: false,
          message: 'Registration not found'
        };
      } else {
        const errorResult = await response.json();
        return {
          success: false,
          message: errorResult.message || `Failed to update registration: ${response.statusText}`,
          error: `HTTP ${response.status}`
        };
      }
    } catch (error) {
      return {
        success: false,
        message: 'Failed to update registration',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // DELETE /api/registrations/{id} - Delete registration
  async deleteRegistration(id: number): Promise<RegistrationApiResponse<null>> {
    try {
      const response = await fetch(`${this.BASE_URL}/registrations/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        const result = await response.json();
        return {
          success: true,
          data: null,
          message: result.message
        };
      } else if (response.status === 404) {
        return {
          success: false,
          message: 'Registration not found'
        };
      } else {
        const errorResult = await response.json();
        return {
          success: false,
          message: errorResult.message || `Failed to delete registration: ${response.statusText}`,
          error: `HTTP ${response.status}`
        };
      }
    } catch (error) {
      return {
        success: false,
        message: 'Failed to delete registration',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // GET /api/registrations/stats - Get registration statistics
  async getRegistrationStats(): Promise<RegistrationApiResponse<{
    totalRegistrations: number;
    paymentStatusCounts: Record<string, number>;
    recentRegistrations: Registration[];
  }>> {
    try {
      const response = await fetch(`${this.BASE_URL}/registrations/stats`);
      
      if (response.ok) {
        const stats = await response.json();
        return {
          success: true,
          data: stats,
          message: 'Registration statistics retrieved successfully'
        };
      } else {
        return {
          success: false,
          message: `Failed to fetch statistics: ${response.statusText}`,
          error: `HTTP ${response.status}`
        };
      }
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve statistics',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }
}

// Export singleton instance
export const registrationService = new RegistrationService();
