// Custom hook for registration operations
import { useState, useEffect, useCallback } from 'react';
import { registrationService, type RegistrationFormData, type Registration, type RegistrationApiResponse } from '@/services/registrationService';

export const useRegistrations = () => {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load all registrations
  const loadRegistrations = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await registrationService.getAllRegistrations();
      if (response.success && response.data) {
        setRegistrations(response.data);
      } else {
        setError(response.message);
      }
    } catch {
      setError('Failed to load registrations');
    } finally {
      setLoading(false);
    }
  }, []);

  // Create new registration
  const createRegistration = useCallback(async (registrationData: RegistrationFormData): Promise<RegistrationApiResponse<Registration>> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await registrationService.createRegistration(registrationData);
      if (response.success) {
        // Refresh registrations list
        await loadRegistrations();
      } else {
        setError(response.message);
      }
      return response;
    } catch (err) {
      const errorMessage = 'Failed to create registration';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
        error: err instanceof Error ? err.message : 'Unknown error'
      };
    } finally {
      setLoading(false);
    }
  }, [loadRegistrations]);

  // Load registrations for specific event
  const loadRegistrationsForEvent = useCallback(async (eventId: number): Promise<Registration[]> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await registrationService.getRegistrationsByEventId(eventId);
      if (response.success && response.data) {
        return response.data;
      } else {
        setError(response.message);
        return [];
      }
    } catch  {
      setError('Failed to load event registrations');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete registration
  const deleteRegistration = useCallback(async (id: number): Promise<RegistrationApiResponse<null>> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await registrationService.deleteRegistration(id);
      if (response.success) {
        // Refresh registrations list
        await loadRegistrations();
      } else {
        setError(response.message);
      }
      return response;
    } catch (err) {
      const errorMessage = 'Failed to delete registration';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
        error: err instanceof Error ? err.message : 'Unknown error'
      };
    } finally {
      setLoading(false);
    }
  }, [loadRegistrations]);

  // Get registration statistics
  const getRegistrationStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await registrationService.getRegistrationStats();
      if (response.success && response.data) {
        return response.data;
      } else {
        setError(response.message);
        return null;
      }
    } catch {
      setError('Failed to load registration statistics');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Load registrations on mount
  useEffect(() => {
    loadRegistrations();
  }, [loadRegistrations]);

  return {
    registrations,
    loading,
    error,
    loadRegistrations,
    createRegistration,
    loadRegistrationsForEvent,
    deleteRegistration,
    getRegistrationStats
  };
};
