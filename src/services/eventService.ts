// Event Service - Backend API endpoints
// Connects to Spring Boot backend at http://localhost:9090

export interface Event {
  mode?: string;
  duration?: string;
  date?: Date | string;
  id: string;
  name: string;
  type: string;
  eventLogo?: string;
  venue?: string;
  description?: string;
  judges?: { name: string; qualification: string }[];
  coordinators?: { name: string; class: string; phone: string }[];
  studentCoordinators?: { name: string; phone: string }[];
  time?: string;
  createdAt?: string;
  participants?: number; // Added participants field
}

export interface CreateEventData {
  name: string;
  type: string;
  eventLogo: File | null;
  venue: string;
  description: string;
  judges: string[];
  studentCoordinators: { name: string; phone: string }[];
  time: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
  error?: string;
}

class EventService {
  private readonly BASE_URL = 'http://localhost:9090/api';

  // --- API Methods ---

  // GET /api/events - Get all events
  async getAllEvents(): Promise<ApiResponse<Event[]>> {
    try {
      const response = await fetch(`${this.BASE_URL}/events`);
      if (response.ok) {
        const backendEvents: (Omit<Event, 'id'> & { id: number })[] = await response.json();

        const events: Event[] = backendEvents.map(event => ({
          ...event,
          id: event.id.toString()
        }));

        // --- New Code: Fetch judges, coordinators, and participant count for each event ---
        for (const event of events) {
          const judgesResponse = await fetch(`${this.BASE_URL}/events/${event.id}/judges`);
          const coordinatorsResponse = await fetch(`${this.BASE_URL}/events/${event.id}/coordinators`);
          const participantCountResponse = await fetch(`${this.BASE_URL}/events/${event.id}/participants/count`);

          if (judgesResponse.ok) {
            const judges = await judgesResponse.json();
            event.judges = judges;
          }

          if (coordinatorsResponse.ok) {
            const coordinators = await coordinatorsResponse.json();
            event.coordinators = coordinators;
          }

          if (participantCountResponse.ok) {
            const participantCount = await participantCountResponse.json();
            event.participants = participantCount;
          }
        }
        // --- End of New Code ---

        return { success: true, data: events, message: 'Events retrieved successfully from backend' };
      } else {
        return {
          success: false,
          message: `Failed to fetch events: ${response.statusText}`,
          error: `HTTP ${response.status}`
        };
      }
    } catch (error: unknown) {
      return {
        success: false,
        message: 'Failed to connect to backend',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // GET /api/events/:id
  async getEventById(id: string): Promise<ApiResponse<Event>> {
    try {
      const response = await fetch(`${this.BASE_URL}/events/${id}`);
      
      if (response.ok) {
        const backendEvent: (Omit<Event, 'id'> & { id: number }) = await response.json();
        
        const event: Event = {
          ...backendEvent,
          id: backendEvent.id.toString()
        };

        // Fetch judges and coordinators for the event
        const judgesResponse = await fetch(`${this.BASE_URL}/events/${id}/judges`);
        const coordinatorsResponse = await fetch(`${this.BASE_URL}/events/${id}/coordinators`);
        const participantCountResponse = await fetch(`${this.BASE_URL}/events/${id}/participants/count`);

        if (judgesResponse.ok) {
          const judges = await judgesResponse.json();
          event.judges = judges;
        }

        if (coordinatorsResponse.ok) {
          const coordinators = await coordinatorsResponse.json();
          event.coordinators = coordinators;
        }

        if (participantCountResponse.ok) {
          const participantCount = await participantCountResponse.json();
          event.participants = participantCount;
        }
        
        return { success: true, data: event, message: 'Event retrieved successfully' };
      } else if (response.status === 404) {
        return { success: false, message: 'Event not found' };
      } else {
        return {
          success: false,
          message: `Failed to fetch event: ${response.statusText}`,
          error: `HTTP ${response.status}`
        };
      }
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve event',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // POST /api/events
  async createEvent(eventData: CreateEventData): Promise<ApiResponse<Event>> {
    try {
      // First upload the file if provided
      let eventLogoPath = '';
      
      if (eventData.eventLogo) {
        const formData = new FormData();
        formData.append('file', eventData.eventLogo);
        
        const uploadResponse = await fetch(`${this.BASE_URL}/files/upload`, {
          method: 'POST',
          body: formData
        });
        
        if (uploadResponse.ok) {
          const uploadResult = await uploadResponse.json();
          if (uploadResult.success) {
            eventLogoPath = uploadResult.path;
          }
        }
      }
      
      // Create the event data for backend
      const backendEventData = {
        name: eventData.name,
        type: eventData.type,
        eventLogo: eventLogoPath,
        venue: eventData.venue,
        description: eventData.description,
        time: eventData.time,
        judges: eventData.judges.map(judge => ({
          name: judge,
          qualification: 'TBD'
        })),
        coordinators: eventData.studentCoordinators.map(coord => ({
          name: coord.name,
          class: 'TBD',
          phone: coord.phone
        }))
      };
      
      const response = await fetch(`${this.BASE_URL}/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(backendEventData)
      });
      
      if (response.ok) {
        const backendEvent: (Omit<Event, 'id'> & { id: number }) = await response.json();
        
        const event: Event = {
          ...backendEvent,
          id: backendEvent.id.toString()
        };
        
        return { success: true, data: event, message: 'Event created successfully' };
      } else {
        return {
          success: false,
          message: `Failed to create event: ${response.statusText}`,
          error: `HTTP ${response.status}`
        };
      }
    } catch (error: unknown) {
      return {
        success: false,
        message: 'Failed to create event',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // PUT /api/events/:id - Update event (placeholder - not implemented in backend yet)
  async updateEvent(): Promise<ApiResponse<Event>> {
    return {
      success: false,
      message: 'Update functionality not implemented in backend yet'
    };
  }

  // DELETE /api/events/:id
  async deleteEvent(id: string): Promise<ApiResponse<null>> {
    try {
      const response = await fetch(`${this.BASE_URL}/events/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        return { success: true, data: null, message: 'Event deleted successfully' };
      } else if (response.status === 404) {
        return { success: false, message: 'Event not found' };
      } else {
        return {
                                                                                                                                                                                                      success: false,
          message: `Failed to delete event: ${response.statusText}`,
          error: `HTTP ${response.status}`
        };
      }
    } catch (error) {
      return {
        success: false,
        message: 'Failed to delete event',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // GET /api/events/search?q=query - Search events (placeholder)
  async searchEvents(query: string): Promise<ApiResponse<Event[]>> {
    try {
      // For now, get all events and filter on frontend
      const allEventsResponse = await this.getAllEvents();
      
      if (!allEventsResponse.success || !allEventsResponse.data) {
        return allEventsResponse;
      }
      
      const filteredEvents = allEventsResponse.data.filter(event =>
        event.name?.toLowerCase().includes(query.toLowerCase()) ||
        event.type?.toLowerCase().includes(query.toLowerCase()) ||
        event.description?.toLowerCase().includes(query.toLowerCase()) ||
        event.venue?.toLowerCase().includes(query.toLowerCase())
      );

      return {
        success: true,
        data: filteredEvents,
        message: `Found ${filteredEvents.length} events matching "${query}"`
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to search events',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }

  // GET /api/events/stats - Get event statistics
  async getEventStats(): Promise<ApiResponse<{
    totalEvents: number;
    eventsByType: Record<string, number>;
    recentEvents: Event[];
  }>> {
    try {
      const allEventsResponse = await this.getAllEvents();
      
      if (!allEventsResponse.success || !allEventsResponse.data) {
        return {
          success: false,
          message: 'Failed to retrieve events for statistics'
        };
      }
      
      const events = allEventsResponse.data;

      const totalEvents = events.length;

      const eventsByType = events.reduce((acc, event) => {
        const type = event.type || 'Unknown';
        acc[type] = (acc[type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const recentEvents = events
        .filter(event => event.createdAt)
        .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime())
        .slice(0, 5);

      return {
        success: true,
        data: { totalEvents, eventsByType, recentEvents },
        message: 'Event statistics retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve event statistics',
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  }
}

// Export singleton
export const eventService = new EventService();