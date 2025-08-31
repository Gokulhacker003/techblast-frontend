import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import './Admin.css';

const Dashboard: React.FC = () => {
  const { state, dispatch } = useApp();

  const toggleFeedback = () => {
    dispatch({ type: 'SET_FEEDBACK_ENABLED', payload: !state.feedbackEnabled });
  };

  const getTotalParticipants = () => {
    return state.events.reduce((total, event) => total + (event.participants || 0), 0);
  };

  const refreshEventsFromCache = () => {
    try {
      const cachedEvents = localStorage.getItem('events');
      if (cachedEvents) {
        const events = JSON.parse(cachedEvents);
        dispatch({ type: 'SET_EVENTS', payload: events });
        console.log('Events refreshed from cache');
      }
    } catch (error) {
      console.error('Error loading events from cache:', error);
    }
  };

  const getActiveEvents = () => {
    return state.events.filter(event => {
      const eventDate = new Date(event.date ?? '');
      const now = new Date();
      return eventDate >= now;
    }).length;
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
            <span className="stat-number">{getTotalParticipants()}</span>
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
                onClick={refreshEventsFromCache}
                title="Refresh events from cache memory"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)', height: 'auto', padding: 'var(--space-6)' }}
              >
                <span style={{ fontSize: '2rem' }}>🔄</span>
                Refresh Cache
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
                              src={event.eventLogo} 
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
                              <p style={{ margin: '0 0 var(--space-1) 0' }}>👥 {event.participants || 0} participants</p>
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
