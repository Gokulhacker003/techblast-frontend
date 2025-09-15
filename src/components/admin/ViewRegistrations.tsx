import React, { useState, useEffect } from 'react';
import type { Event, Registration } from '@/types';
import { getImageUrl } from '@/utils/imageUtils';
import { registrationService } from '@/services/registrationService';
import './ViewRegistrations.css';

const ViewRegistrations: React.FC = () => {
  // Export registrations for selected event as CSV
  const handleExportEventRegistrations = () => {
    if (!selectedEvent) return;
    // Backend endpoint: /api/registrations/export/event/{eventId}
    const url = `http://localhost:9090/api/registrations/export/event/${selectedEvent.id}`;
    window.open(url, '_blank');
  }
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [selectedEventId, setSelectedEventId] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [registrationsLoading, setRegistrationsLoading] = useState<boolean>(false);

  // Load events from backend
  const loadEventsFromBackend = async (): Promise<Event[]> => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:9090/api/events');
      if (response.ok) {
        const backendEvents: (Omit<Event, 'id'> & { id: number })[] = await response.json();
        // Convert backend events to frontend format (int ID to string)
        const events: Event[] = backendEvents.map(event => ({
          ...event,
          id: event.id.toString() // Convert int ID to string for frontend compatibility
        }));
        return events;
      } else {
        console.error('Failed to fetch events from backend');
        return [];
      }
    } catch (error) {
      console.error('Error fetching events from backend:', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Load registrations from backend for a specific event
  const loadRegistrationsForEvent = async (eventName: string): Promise<Registration[]> => {
    try {
      setRegistrationsLoading(true);
      const response = await registrationService.getRegistrationsByEventName(eventName);
      console.log('Fetched registrations:', response.data);
      if (response.success && response.data) {
        const eventRegistrations = response.data.map((reg: Registration) => ({
          ...reg,
          studentName: reg.studentName,
          rollNo: reg.rollNo,
          contactNumber: reg.contactNumber,
          collegeName: reg.collegeName,
          degree: reg.degree,
          department: reg.department,
          year: reg.year,
          email: reg.email,
          totalAmount: reg.totalAmount,
          paymentStatus: reg.paymentStatus,
          registrationDate: reg.registrationDate,
          // Map other fields as needed
        }));
        setRegistrations(eventRegistrations);
        return eventRegistrations;
      } else {
        console.error('Failed to fetch registrations:', response.message);
        return [];
      }
    } catch (error) {
      console.error('Error fetching registrations:', error);
      return [];
    } finally {
      setRegistrationsLoading(false);
    }
  };

  useEffect(() => {
    // Load events from backend on component mount
    const fetchEvents = async () => {
      const backendEvents = await loadEventsFromBackend();
      setEvents(backendEvents);
    };
    
    fetchEvents();
  }, []);

  // Function to refresh events from backend
  const refreshEvents = async () => {
    const backendEvents = await loadEventsFromBackend();
    setEvents(backendEvents);
  };

  const handleEventSelect = async (eventId: string) => {
    setSelectedEventId(eventId);
    
    
    if (eventId) {
      // Find the selected event and use its name to load registrations
      const selectedEvent = events.find(event => event.id === eventId);
      if (selectedEvent) {
        const eventRegistrations = await loadRegistrationsForEvent(selectedEvent.name);
        setRegistrations(eventRegistrations);
      } else {
        setRegistrations([]);
      }
    } else {
      setRegistrations([]);
    }
  };

  const selectedEvent = events.find(event => event.id === selectedEventId);

  return (
    <div className="view-registrations-container">
      <div className="view-registrations-header glass-card animate-fade-in">
        <h2>👥 View Event Registrations</h2>
        <p className="view-registrations-description">
          {loading 
            ? "Loading events from database..." 
            : "Select an event to view all registered participants and their details."
          }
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
              disabled={loading}
            >
              <option value="">
                {loading ? "Loading events..." : "-- Select an Event --"}
              </option>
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
                disabled={loading}
              >
                {loading ? "🔄 Loading..." : "🔄 Refresh"}
              </button>
              <button
                type="button"
                onClick={handleExportEventRegistrations}
                className="export-button animate-pop"
                title="Export registrations for selected event"
                disabled={loading || !selectedEvent}
              >
                📤 Export Event Registrations
              </button>
            </div>
          </div>
        </div>
      </div>

      {loading && (
        <div className="glass-card animate-fade-in" style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔄</div>
          <p>Loading events from backend...</p>
        </div>
      )}

      {!loading && events.length === 0 && (
        <div className="glass-card animate-fade-in" style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📅</div>
          <p>No events found. Create some events first!</p>
        </div>
      )}

      {selectedEvent && (
        <div className="event-details-container glass-card animate-fade-in">
          <h3>📅 Event Details</h3>
          <div className="event-header">
            <div className="event-logo">
              <img
                src={getImageUrl(selectedEvent.eventLogo)}
                alt={selectedEvent.name}
                style={{ maxWidth: 120, maxHeight: 120, borderRadius: 8, border: '1px solid #eee' }}
                onError={(e) => {
                  // Fallback to placeholder if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/120x120?text=No+Logo';
                }}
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
          {registrationsLoading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔄</div>
              <p>Loading registrations...</p>
            </div>
          ) : registrations.length === 0 ? (
            <p className="no-registrations">
              No registrations found for this event.
            </p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Roll No</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>College</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Events</th>
                  <th>Amount</th>
                  <th>Payment Status</th>
                  <th>Registration Date</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map(registration => (
                  <tr key={registration.id}>
                    <td>{registration.studentName}</td>
                    <td>{registration.rollNo}</td>
                    <td>{registration.contactNumber}</td>
                    <td>{registration.email}</td>
                    <td>{registration.collegeName}</td>
                    <td>{registration.department}</td>
                    <td>{registration.year}</td>
                    <td>
                      { [registration.event1?.name, registration.event2?.name].filter(Boolean).join(', ') }
                    </td>
                    <td>₹{registration.totalAmount}</td>
                    <td>
                      <span className={`payment-status ${registration.paymentStatus.toLowerCase()}`}>
                        {registration.paymentStatus}
                      </span>
                    </td>
                    <td>{new Date(registration.registrationDate).toLocaleString()}</td>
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

// Debugging registrations inside the component
