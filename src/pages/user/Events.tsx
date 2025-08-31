import React, { useState } from 'react';
import { useEvents } from '@/hooks/useEvents';
import './Events.css';
import EventDetail from './EventDetails';

const Events: React.FC = () => {
    const { events, loading, loadEvents } = useEvents();
    const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
    const [showEventDetail, setShowEventDetail] = useState(false);

    // Function to refresh events
    const refreshEvents = () => {
        loadEvents();
    };

    // Function to handle event detail view
    const handleViewEvent = (eventId: string): void => {
        setSelectedEventId(eventId);
        setShowEventDetail(true);
    };

    // Function to go back to events list
    const handleBackToEvents = () => {
        setShowEventDetail(false);
        setSelectedEventId(null);
    };

    if (loading) {
        return (
            <div className="events-container">
                <div className="loading">
                    <div className="loading-spinner"></div>
                    <h2>Loading Events...</h2>
                    <p>Please wait while we fetch the latest events for you.</p>
                </div>
            </div>
        );
    }

    // Show event detail if selected
    if (showEventDetail && selectedEventId) {
        return (
            <EventDetail
                eventId={selectedEventId}
                onBack={handleBackToEvents}
            />
        );
    }

    return (
        <div className="events-container">
            <div className="events-header">
                <h1>🎯 Technical Events</h1>
                <p>Explore our exciting range of technical competitions and workshops designed to challenge and inspire</p>
                <button onClick={refreshEvents} className="refresh-events-btn">
                    🔄 Refresh Events
                </button>
            </div>

                <div className="events-grid">
                    {events.length > 0 ? (
                        events.map((event) => (
                            <div key={event.id} className="event-card">
                                <div className="event-card-header">
                                    <div className="event-logo">
                                        <img
                                            src={
                                                (event as { logo?: string }).logo
                                                    ? (event as { logo?: string }).logo
                                                    : event.eventLogo
                                                        ? event.eventLogo
                                                        : 'https://via.placeholder.com/60x60?text=📱'
                                            }
                                            alt={event.name}
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/60x60?text=📱';
                                            }}
                                        />
                                    </div>
                                    
                                    <h3 className="event-title">{event.name}</h3>
                                    
                                    <div className="event-meta">
                                        <span className="type-badge">{event.type}</span>
                                        {event.date && <span className="date-badge">📅 {new Date(event.date).toLocaleDateString()}</span>}
                                        {event.venue && <span className="venue-badge">📍 {event.venue}</span>}
                                    </div>
                                </div>

                                <div className="event-card-body">
                                    <p className="event-description">
                                        {event.description || 'An exciting technical event that will challenge your skills and knowledge.'}
                                    </p>
                                    
                                    <div className="event-details">
                                        <div className="detail-item">
                                            <span className="detail-label">Duration</span>
                                            <span className="detail-value">{event.duration || 'TBD'}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Mode</span>
                                            <span className="detail-value">{event.mode || 'On-site'}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="event-card-footer">
                                    <button
                                        onClick={() => handleViewEvent(event.id)}
                                        className="view-more-btn"
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="no-events">
                            <div className="no-events-icon">📅</div>
                            <h2>No Events Available</h2>
                            <p>Events will be added by administrators. Check back soon for exciting technical competitions and workshops!</p>
                            <button onClick={refreshEvents} className="btn btn-primary">
                                🔄 Check for New Events
                            </button>
                        </div>
                    )}
                </div>

                {events.length === 0 && (
                    <div className="sample-events">
                        <h2>🚀 Coming Soon</h2>
                        <p>Exciting technical competitions and workshops are being planned! Here's a preview of what's coming:</p>

                        <div className="events-grid">
                            {[
                                { name: 'Code Quest', type: 'Programming', icon: '💻', description: 'Ultimate coding challenge' },
                                { name: 'Robo Wars', type: 'Robotics', icon: '🤖', description: 'Battle of the bots' },
                                { name: 'Web Wizardry', type: 'Web Dev', icon: '🌐', description: 'Frontend mastery contest' },
                                { name: 'AI Challenge', type: 'Machine Learning', icon: '🧠', description: 'Intelligence unleashed' },
                            ].map((event, index) => (
                                <div key={index} className="event-card">
                                    <div className="event-card-header">
                                        <div className="event-logo">
                                            <div style={{ 
                                                fontSize: '2rem', 
                                                display: 'flex', 
                                                alignItems: 'center', 
                                                justifyContent: 'center',
                                                width: '100%',
                                                height: '100%'
                                            }}>
                                                {event.icon}
                                            </div>
                                        </div>
                                        
                                        <h3 className="event-title">{event.name}</h3>
                                        
                                        <div className="event-meta">
                                            <span className="type-badge">{event.type}</span>
                                            <span className="date-badge">📅 Coming Soon</span>
                                        </div>
                                    </div>

                                    <div className="event-card-body">
                                        <p className="event-description">{event.description}</p>
                                        
                                        <div className="event-details">
                                            <div className="detail-item">
                                                <span className="detail-label">Status</span>
                                                <span className="detail-value">Planning</span>
                                            </div>
                                            <div className="detail-item">
                                                <span className="detail-label">Registration</span>
                                                <span className="detail-value">Soon</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="event-card-footer">
                                        <button className="view-more-btn" disabled style={{ opacity: 0.6 }}>
                                            Coming Soon
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
};

export default Events;