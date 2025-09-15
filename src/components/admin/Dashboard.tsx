import React, { useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { useRegistrations } from '@/hooks/useRegistrations';
import type { Event } from '@/types';
import { getImageUrl } from '@/utils/imageUtils';
import './Admin.css';

const Dashboard: React.FC = () => {
  const { state, dispatch } = useApp();
  const { registrations, loading: registrationsLoading } = useRegistrations();

  const fetchEventsFromBackend = useCallback(async () => {
    try {
      const response = await fetch('http://localhost:9090/api/events');
      if (response.ok) {
        const backendEvents: (Omit<Event, 'id'> & { id: number })[] = await response.json();
        // Convert backend events to frontend format (int ID to string)
        const events: Event[] = backendEvents.map(event => ({
          ...event,
          id: event.id.toString() // Convert int ID to string for frontend compatibility
        }));
        dispatch({ type: 'SET_EVENTS', payload: events });
        console.log('Events loaded from backend:', events);
      } else {
        console.error('Failed to fetch events from backend');
      }
    } catch (error) {
      console.error('Error fetching events from backend:', error);
    }
  }, [dispatch]);

  // Fetch events from backend on component mount
  useEffect(() => {
    fetchEventsFromBackend();
  }, [fetchEventsFromBackend]);

  const toggleFeedback = () => {
    dispatch({ type: 'SET_FEEDBACK_ENABLED', payload: !state.feedbackEnabled });
  };

  const getTotalParticipants = () => {
    return registrations.length;
  };

  const getActiveEvents = () => {
    return state.events.filter(event => {
      const eventDate = new Date(event.date ?? '');
      const now = new Date();
      return eventDate >= now;
    }).length;
  };

  const deleteEvent = async (eventId: string, eventName: string) => {
    if (window.confirm(`Are you sure you want to delete "${eventName}"? This action cannot be undone.`)) {
      try {
        // First try to delete from backend
        const response = await fetch(`http://localhost:9090/api/events/${eventId}`, {
          method: 'DELETE',
        });
        
        if (response.ok) {
          // Remove from context state
          dispatch({ type: 'DELETE_EVENT', payload: eventId });
          alert('Event deleted successfully!');
        } else {
          throw new Error('Failed to delete from server');
        }
      } catch (error) {
        console.error('Error deleting event:', error);
        // Fallback: remove from local state anyway
        dispatch({ type: 'DELETE_EVENT', payload: eventId });
        alert('Event deleted from local storage (server may be unavailable)');
      }
    }
  };

  return (
    <div className="container">
        {/* Hero Section */}
        <div className="page-header">
          <div className="page-header-content">
            <h1 className="page-title">🚀 Admin Dashboard</h1>
            <p className="page-subtitle">
              Manage your technical events, track participation, and monitor system performance
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">{state.events.length}</span>
            <span className="stat-label">Total Events</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{getActiveEvents()}</span>
            <span className="stat-label">Active Events</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{registrationsLoading ? '...' : getTotalParticipants()}</span>
            <span className="stat-label">Total Participants</span>
          </div>
          <div className="stat-card">
            <span className="stat-number" style={{ color: state.feedbackEnabled ? 'var(--accent-600)' : 'var(--warning-600)' }}>
              {state.feedbackEnabled ? 'ON' : 'OFF'}
            </span>
            <span className="stat-label">Feedback System</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Quick Actions</h2>
            <p className="card-description">Manage your events and system settings</p>
          </div>
          <div className="card-content">
            <div className="grid grid-cols-3 gap-4">
              <Link 
                to="/add-event"
                className="btn btn-primary btn-lg"
                style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)', height: 'auto', padding: 'var(--space-6)' }}
              >
                <span style={{ fontSize: '2rem' }}>➕</span>
                Add New Event
              </Link>
              
              <button 
                className={`btn btn-lg ${state.feedbackEnabled ? 'btn-success' : 'btn-secondary'}`}
                onClick={toggleFeedback}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)', height: 'auto', padding: 'var(--space-6)' }}
              >
                <span style={{ fontSize: '2rem' }}>{state.feedbackEnabled ? '✅' : '❌'}</span>
                {state.feedbackEnabled ? 'Disable' : 'Enable'} Feedback
              </button>
              
              <button 
                className="btn btn-outline btn-lg"
                onClick={fetchEventsFromBackend}
                title="Refresh events from database"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)', height: 'auto', padding: 'var(--space-6)' }}
              >
                <span style={{ fontSize: '2rem' }}>🔄</span>
                Refresh Events
              </button>
            </div>
          </div>
        </div>

        {/* Events Management */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Event Management</h2>
            <p className="card-description">
              {state.events.length === 0 
                ? 'No events created yet. Create your first event to get started!' 
                : `Managing ${state.events.length} event${state.events.length !== 1 ? 's' : ''}`
              }
            </p>
          </div>
          
          {state.events.length === 0 ? (
            <div className="card-content text-center">
              <div style={{ padding: 'var(--space-12)', color: 'var(--text-muted)' }}>
                <div style={{ fontSize: '4rem', marginBottom: 'var(--space-4)' }}>📅</div>
                <h3 style={{ marginBottom: 'var(--space-3)', color: 'var(--text-secondary)' }}>No Events Yet</h3>
                <p style={{ marginBottom: 'var(--space-6)', maxWidth: '400px', margin: '0 auto var(--space-6)' }}>
                  Events will be automatically saved to cache memory when created. Get started by adding your first technical event.
                </p>
                <Link to="/add-event" className="btn btn-primary">
                  ➕ Create First Event
                </Link>
              </div>
            </div>
          ) : (
            <div className="card-content">
              <div className="grid gap-4">
                {state.events.map((event) => {
                  const eventDate = new Date(event.date || '');
                  const now = new Date();
                  const isUpcoming = eventDate >= now;
                  
                  return (
                    <div key={event.id} className="card" style={{ margin: 0 }}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          {event.eventLogo && (
                            <img 
                              src={getImageUrl(event.eventLogo)}
                              alt={event.name}
                              style={{ 
                                width: '60px', 
                                height: '60px', 
                                borderRadius: 'var(--radius-lg)', 
                                objectFit: 'cover',
                                border: '2px solid var(--border)'
                              }}
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                              }}
                            />
                          )}
                          <div>
                            <h4 style={{ marginBottom: 'var(--space-1)', color: 'var(--text-primary)' }}>
                              {event.name}
                            </h4>
                            <div className="flex gap-3 text-sm text-secondary mb-2">
                              <span className="badge badge-primary">{event.type}</span>
                              <span className={`badge ${isUpcoming ? 'badge-success' : 'badge-warning'}`}>
                                {isUpcoming ? 'Upcoming' : 'Past'}
                              </span>
                            </div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                              <p style={{ margin: '0 0 var(--space-1) 0' }}>📅 {event.date} at {event.time}</p>
                              <p style={{ margin: '0 0 var(--space-1) 0' }}>📍 {event.venue}</p>
                              <p style={{ margin: '0 0 var(--space-1) 0' }}>
                                👥 {registrations.filter(r =>
                                  (r.event1 && r.event1.name === event.name) ||
                                  (r.event2 && r.event2.name === event.name)
                                ).length} participants
                              </p>
                              {event.createdAt && (
                                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                  Created: {new Date(event.createdAt).toLocaleString()}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Link 
                            to={`/event/${event.id}`} 
                            className="btn btn-outline btn-sm"
                          >
                            👁️ View
                          </Link>
                          <Link 
                            to={`/view-registrations?event=${event.id}`} 
                            className="btn btn-secondary btn-sm"
                          >
                            📊 Registrations
                          </Link>
                          <button
                            onClick={() => deleteEvent(event.id, event.name)}
                            className="btn btn-danger btn-sm"
                            title="Delete this event"
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* System Info */}
        <div className="grid grid-cols-2 gap-6">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Cache Status</h3>
            </div>
            <div className="card-content">
              <div className="flex items-center gap-3">
                <span style={{ fontSize: '2rem' }}>💾</span>
                <div>
                  <p style={{ margin: 0, fontWeight: 600 }}>Local Storage</p>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    Events are automatically cached
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">System Health</h3>
            </div>
            <div className="card-content">
              <div className="flex items-center gap-3">
                <span style={{ fontSize: '2rem' }}>🟢</span>
                <div>
                  <p style={{ margin: 0, fontWeight: 600 }}>All Systems Operational</p>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    Last updated: {new Date().toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
};

export default Dashboard;
