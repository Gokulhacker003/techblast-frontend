import React, { useState, useEffect } from 'react';
import type { Event, Registration } from '@/types';
import './ViewRegistrations.css';

const ViewRegistrations: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [selectedEventId, setSelectedEventId] = useState<string>('');

  // Load events from localStorage
  const loadEventsFromCache = (): Event[] => {
    try {
      const cachedEvents = localStorage.getItem('events');
      if (cachedEvents) {
        return JSON.parse(cachedEvents);
      }
      
      // Return default mock data if no cached events
      return [
        {
          id: '1',
          name: 'Tech Conference 2024',
          type: 'Solo',
          eventLogo: 'https://via.placeholder.com/150x150/667eea/ffffff?text=TC2024',
          venue: 'Convention Center, Main Hall',
          description: 'Annual technology conference featuring latest innovations in software development, AI, and emerging technologies.',
          judges: [
            { name: 'Dr. Sarah Johnson', qualification: 'CTO, TechCorp' },
            { name: 'Prof. David Wilson', qualification: 'AI Research Lead' }
          ],
          studentCoordinators: [
            { name: 'Alex Smith - CS Department', phone: '+1234567890' },
            { name: 'Maria Garcia - IT Club President', phone: '+1234567891' }
          ],
          time: '09:00',
          createdAt: '2024-11-01T10:00:00Z'
        },
        {
          id: '2',
          name: 'React Best Practices Workshop',
          type: 'Team',
          eventLogo: 'https://via.placeholder.com/150x150/764ba2/ffffff?text=REACT',
          venue: 'Training Room A, Building 2',
          description: 'Hands-on workshop covering React development best practices, hooks, performance optimization, and modern patterns.',
          judges: [
            { name: 'Prof. Michael Chen', qualification: 'Senior React Developer' }
          ],
          studentCoordinators: [
            { name: 'Emma Davis - IT Department', phone: '+1234567892' },
            { name: 'John Doe - Web Dev Club', phone: '+1234567893' }
          ],
          time: '14:00',
          createdAt: '2024-11-05T15:30:00Z'
        }
      ];
    } catch (error) {
      console.error('Error loading events from cache:', error);
      return [];
    }
  };

  const mockRegistrations: Registration[] = [
    {
      id: '1',
      eventId: '1',
      participantName: 'John Doe',
      email: 'john@example.com',
      phone: '+1234567890',
      registeredAt: '2024-11-10T09:15:00Z'
    },
    {
      id: '2',
      eventId: '1',
      participantName: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+1234567891',
      registeredAt: '2024-11-11T14:20:00Z'
    },
    {
      id: '3',
      eventId: '2',
      participantName: 'Bob Johnson',
      email: 'bob@example.com',
      phone: '+1234567892',
      registeredAt: '2024-11-12T11:45:00Z'
    }
  ];

  useEffect(() => {
    // Load events from cache
    const cachedEvents = loadEventsFromCache();
    setEvents(cachedEvents);
  }, []);

  // Function to refresh events (useful for real-time updates)
  const refreshEvents = () => {
    const cachedEvents = loadEventsFromCache();
    setEvents(cachedEvents);
  };

  // Function to delete an event
  const deleteEvent = (eventId: string) => {
    if (window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      try {
        const cachedEvents = loadEventsFromCache();
        const updatedEvents = cachedEvents.filter(event => event.id !== eventId);
        localStorage.setItem('events', JSON.stringify(updatedEvents));
        
        // Update local state
        setEvents(updatedEvents);
        
        // Clear selected event if it was deleted
        if (selectedEventId === eventId) {
          setSelectedEventId('');
          setRegistrations([]);
        }
        
        console.log('Event deleted successfully');
      } catch (error) {
        console.error('Error deleting event:', error);
      }
    }
  };

  const handleEventSelect = (eventId: string) => {
    setSelectedEventId(eventId);
    
    try {
      // Filter registrations for selected event
      const eventRegistrations = mockRegistrations.filter(reg => reg.eventId === eventId);
      setRegistrations(eventRegistrations);
    } catch (error) {
      console.error('Failed to fetch registrations:', error);
    }
  };

  const selectedEvent = events.find(event => event.id === selectedEventId);

  return (
    <div className="view-registrations-container">
      <div className="view-registrations-header glass-card animate-fade-in">
        <h2>👥 View Event Registrations</h2>
        <p className="view-registrations-description">
          Select an event to view all registered participants and their details.
        </p>
      </div>

      <div className="event-selector-container glass-card animate-fade-in">
        <div className="form-group">
          <label htmlFor="eventSelect">🎯 Select Event</label>
          <div className="event-selector-row">
            <select
              id="eventSelect"
              value={selectedEventId}
              onChange={(e) => handleEventSelect(e.target.value)}
            >
              <option value="">-- Select an Event --</option>
              {events.map(event => (
                <option key={event.id} value={event.id}>
                  {event.name} ({event.type}) - {event.time}
                </option>
              ))}
            </select>
            <div className="action-buttons">
              <button
                type="button"
                onClick={refreshEvents}
                className="refresh-button animate-pop"
                title="Refresh events list"
              >
                🔄 Refresh
              </button>
              {selectedEventId && (
                <button
                  type="button"
                  onClick={() => deleteEvent(selectedEventId)}
                  className="delete-button animate-pop"
                  title="Delete selected event"
                >
                  🗑️ Delete Event
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {selectedEvent && (
        <div className="event-details-container glass-card animate-fade-in">
          <h3>📅 Event Details</h3>
          <div className="event-header">
            <div className="event-logo">
              <img
                src={
                  selectedEvent.logo
                    ? selectedEvent.logo
                    : selectedEvent.eventLogo
                      ? selectedEvent.eventLogo
                      : 'https://via.placeholder.com/120x120?text=No+Logo'
                }
                alt={selectedEvent.name}
                style={{ maxWidth: 120, maxHeight: 120, borderRadius: 8, border: '1px solid #eee' }}
              />
            </div>
            <div className="event-title">
              <h4>{selectedEvent.name}</h4>
              <p>{selectedEvent.description}</p>
            </div>
          </div>

          <div className="event-details">
            <div className="event-detail-item">
              <strong>🏷️ Event Type</strong>
              {selectedEvent.type}
            </div>
            <div className="event-detail-item">
              <strong>🏢 Venue</strong>
              {selectedEvent.venue}
            </div>
            <div className="event-detail-item">
              <strong>⏰ Time</strong>
              {selectedEvent.time}
            </div>
            <div className="event-detail-item">
              <strong>✅ Current Registrations</strong>
              <span style={{
                color: '#38a169',
                fontWeight: 'bold',
                fontSize: '1.2rem'
              }}>
                {registrations.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {selectedEventId && (
        <div className="table-container glass-card animate-fade-in">
          <h3>👥 Registrations ({registrations.length})</h3>
          {registrations.length === 0 ? (
            <p className="no-registrations">
              No registrations found for this event.
            </p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Registration Date</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map(registration => (
                  <tr key={registration.id}>
                    <td>{registration.participantName}</td>
                    <td>{registration.email}</td>
                    <td>{registration.phone}</td>
                    <td>{new Date(registration.registeredAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {selectedEvent && (
        <div className="table-container glass-card animate-fade-in">
          <h3>⚖️ Judges ({selectedEvent.judges.length})</h3>
          <table className="table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Judge Name & Designation</th>
              </tr>
            </thead>
            <tbody>
              {selectedEvent.judges.map((judge, index) => (
                typeof judge === 'object' && judge !== null && 'name' in judge ? (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{judge.name} - {judge.qualification}</td>
                  </tr>
                ) : (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{String(judge)}</td>
                  </tr>
                )
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedEvent && (
        <div className="table-container glass-card animate-fade-in">
          <h3>🎓 Student Coordinators ({(selectedEvent.coordinators?.length || 0) + (selectedEvent.studentCoordinators?.length || 0)})</h3>
          <table className="table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Coordinator Name</th>
                <th>Class/Department</th>
                <th>Phone Number</th>
              </tr>
            </thead>
            <tbody>
              {/* Display coordinators from coordinators field (from AddEvent) */}
              {selectedEvent.coordinators?.map((coordinator, index) => (
                <tr key={`coord-${index}`}>
                  <td>{index + 1}</td>
                  <td>{coordinator.name}</td>
                  <td>{coordinator.class || 'N/A'}</td>
                  <td>{coordinator.phone}</td>
                </tr>
              ))}
              {/* Display coordinators from studentCoordinators field (legacy/mock data) */}
              {selectedEvent.studentCoordinators?.map((coordinator, index) => (
                <tr key={`student-coord-${index}`}>
                  <td>{(selectedEvent.coordinators?.length || 0) + index + 1}</td>
                  <td>{coordinator.name}</td>
                  <td>N/A</td>
                  <td>{coordinator.phone}</td>
                </tr>
              ))}
              {/* Show message if no coordinators */}
              {(!selectedEvent.coordinators || selectedEvent.coordinators.length === 0) && 
               (!selectedEvent.studentCoordinators || selectedEvent.studentCoordinators.length === 0) && (
                <tr>
                  <td colSpan={4} style={{ textAlign: 'center', fontStyle: 'italic', color: '#666' }}>
                    No coordinators assigned to this event
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ViewRegistrations;