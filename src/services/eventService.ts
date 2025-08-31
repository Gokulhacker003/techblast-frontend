// Event Service - Mock API endpoints using localStorage
// This will be replaced with actual backend API calls later

export interface Event {
  mode: string;
  duration: string;
  date: any;
  id: string;
  name: string;
  type: string;
  eventLogo: string;
  venue: string;
  description: string;
  judges: string[];
  studentCoordinators: { name: string; phone: string }[];
  time: string;
  createdAt: string;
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
  private readonly STORAGE_KEY = 'events';

  // Simulate API delay
  private delay(ms: number = 500): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Convert File to base64 string
  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // GET /api/events - Get all events
  async getAllEvents(): Promise<ApiResponse<Event[]>> {
    try {
      await this.delay();
      
      const events = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
      
      return {
        success: true,
        data: events,
        message: 'Events retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve events',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  // GET /api/events/:id - Get event by ID
  async getEventById(id: string): Promise<ApiResponse<Event>> {
    try {
      await this.delay();
      
      const events: Event[] = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
      const event = events.find(e => e.id === id);
      
      if (!event) {
        return {
          success: false,
          message: 'Event not found'
        };
      }
      
      return {
        success: true,
        data: event,
        message: 'Event retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve event',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  // POST /api/events - Create new event
  async createEvent(eventData: CreateEventData): Promise<ApiResponse<Event>> {
    try {
      await this.delay();
      
      // Convert file to base64 if provided
      let eventLogo = 'https://via.placeholder.com/150x150/2d63a4/ffffff?text=EVENT';
      if (eventData.eventLogo) {
        eventLogo = await this.fileToBase64(eventData.eventLogo);
      }
      
      const newEvent: Event = {
        id: Date.now().toString(),
        name: eventData.name,
        type: eventData.type,
        eventLogo,
        venue: eventData.venue,
        description: eventData.description,
        judges: eventData.judges,
        studentCoordinators: eventData.studentCoordinators,
        time: eventData.time,
        createdAt: new Date().toISOString()
      };
      
      // Get existing events
      const existingEvents: Event[] = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
      
      // Add new event
      const updatedEvents = [...existingEvents, newEvent];
      
      // Save to localStorage
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updatedEvents));
      
      return {
        success: true,
        data: newEvent,
        message: 'Event created successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to create event',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  // PUT /api/events/:id - Update event
  async updateEvent(id: string, eventData: Partial<CreateEventData>): Promise<ApiResponse<Event>> {
    try {
      await this.delay();
      
      const events: Event[] = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
      const eventIndex = events.findIndex(e => e.id === id);
      
      if (eventIndex === -1) {
        return {
          success: false,
          message: 'Event not found'
        };
      }
      
      // Handle file upload if provided
      let eventLogo = events[eventIndex].eventLogo;
      if (eventData.eventLogo) {
        eventLogo = await this.fileToBase64(eventData.eventLogo);
      }
      
      // Update event
      const updatedEvent: Event = {
        ...events[eventIndex],
        ...eventData,
        eventLogo,
        id // Ensure ID doesn't change
      };
      
      events[eventIndex] = updatedEvent;
      
      // Save to localStorage
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(events));
      
      return {
        success: true,
        data: updatedEvent,
        message: 'Event updated successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to update event',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  // DELETE /api/events/:id - Delete event
  async deleteEvent(id: string): Promise<ApiResponse<null>> {
    try {
      await this.delay();
      
      const events: Event[] = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
      const eventExists = events.some(e => e.id === id);
      
      if (!eventExists) {
        return {
          success: false,
          message: 'Event not found'
        };
      }
      
      // Filter out the event to delete
      const updatedEvents = events.filter(e => e.id !== id);
      
      // Save to localStorage
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updatedEvents));
      
      return {
        success: true,
        data: null,
        message: 'Event deleted successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to delete event',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  // GET /api/events/search?q=query - Search events
  async searchEvents(query: string): Promise<ApiResponse<Event[]>> {
    try {
      await this.delay();
      
      const events: Event[] = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
      
      const filteredEvents = events.filter(event =>
        event.name.toLowerCase().includes(query.toLowerCase()) ||
        event.type.toLowerCase().includes(query.toLowerCase()) ||
        event.description.toLowerCase().includes(query.toLowerCase()) ||
        event.venue.toLowerCase().includes(query.toLowerCase())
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
        error: error instanceof Error ? error.message : 'Unknown error'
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
      await this.delay();
      
      const events: Event[] = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
      
      // Calculate stats
      const totalEvents = events.length;
      
      const eventsByType = events.reduce((acc, event) => {
        acc[event.type] = (acc[event.type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const recentEvents = events
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5);
      
      return {
        success: true,
        data: {
          totalEvents,
          eventsByType,
          recentEvents
        },
        message: 'Event statistics retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve event statistics',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
}

// Export singleton instance
export const eventService = new EventService();