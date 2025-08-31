// Custom hook for event operations
import { useState, useEffect, useCallback } from 'react';
import { eventService, type Event, type CreateEventData, type ApiResponse } from '@/services/eventService';

export const useEvents = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load all events
  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await eventService.getAllEvents();
      if (response.success && response.data) {
        setEvents(response.data);
      } else {
        setError(response.message);
      }
    } catch {
      setError('Failed to load events');
    } finally {
      setLoading(false);
    }
  }, []);

  // Create new event
  const createEvent = useCallback(async (eventData: CreateEventData): Promise<ApiResponse<Event>> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await eventService.createEvent(eventData);
      if (response.success) {
        // Refresh events list
        await loadEvents();
      } else {
        setError(response.message);
      }
      return response;
    } catch (err) {
      const errorMessage = 'Failed to create event';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
        error: err instanceof Error ? err.message : 'Unknown error'
      };
    } finally {
      setLoading(false);
    }
  }, [loadEvents]);

  // Update event
  const updateEvent = useCallback(async (id: string, eventData: Partial<CreateEventData>): Promise<ApiResponse<Event>> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await eventService.updateEvent(id, eventData);
      if (response.success) {
        // Refresh events list
        await loadEvents();
      } else {
        setError(response.message);
      }
      return response;
    } catch (err) {
      const errorMessage = 'Failed to update event';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
        error: err instanceof Error ? err.message : 'Unknown error'
      };
    } finally {
      setLoading(false);
    }
  }, [loadEvents]);

  // Delete event
  const deleteEvent = useCallback(async (id: string): Promise<ApiResponse<null>> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await eventService.deleteEvent(id);
      if (response.success) {
        // Refresh events list
        await loadEvents();
      } else {
        setError(response.message);
      }
      return response;
    } catch (err) {
      const errorMessage = 'Failed to delete event';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
        error: err instanceof Error ? err.message : 'Unknown error'
      };
    } finally {
      setLoading(false);
    }
  }, [loadEvents]);

  // Search events
  const searchEvents = useCallback(async (query: string): Promise<Event[]> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await eventService.searchEvents(query);
      if (response.success && response.data) {
        return response.data;
      } else {
        setError(response.message);
        return [];
      }
    } catch {
      setError('Failed to search events');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Load events on mount
  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  return {
    events,
    loading,
    error,
    loadEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    searchEvents
  };
};

export const useEvent = (id: string) => {
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadEvent = useCallback(async () => {
    if (!id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await eventService.getEventById(id);
      if (response.success && response.data) {
        setEvent(response.data);
      } else {
        setError(response.message);
      }
    } catch {
      setError('Failed to load event');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadEvent();
  }, [loadEvent]);

  return {
    event,
    loading,
    error,
    loadEvent
  };
};