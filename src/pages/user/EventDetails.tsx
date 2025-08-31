import React, { useState, useEffect } from 'react';
import './EventDetail.css';

    interface StudentCoordinator {
        name: string;
        phone: string;
    }

    interface Coordinator {
        name: string;
        class: string;
        phone: string;
    }
    
    interface Judge {
        name: string;
        qualification?: string;
    }
    
    interface Event {
        id: string;
        name: string;
        type: string;
        logo?: string;
        eventLogo?: string;
        venue: string;
        description: string;
        judges?: (string | Judge)[];
        coordinators?: Coordinator[];
        studentCoordinators?: StudentCoordinator[];
        time: string;
        createdAt: string;
    }

    interface EventDetailProps {
        eventId?: string;
        onBack?: () => void;
    }

    const EventDetail: React.FC<EventDetailProps> = ({ eventId, onBack }) => {
        const [event, setEvent] = useState<Event | null>(null);
        const [loading, setLoading] = useState(true);

        useEffect(() => {
            // Load event from localStorage
            const loadEvent = () => {
                try {
                    const cachedEvents = localStorage.getItem('events');
                    if (cachedEvents) {
                        const events: Event[] = JSON.parse(cachedEvents);
                        const foundEvent = events.find(e => e.id === eventId);
                        setEvent(foundEvent || null);
                    }
                } catch (error) {
                    console.error('Error loading event:', error);
                } finally {
                    setLoading(false);
                }
            };

            loadEvent();
        }, [eventId]);

        if (loading) {
            return (
                <div className="event-detail-container">
                    <div className="loading glass-card animate-fade-in">
                        <h2>Loading Event Details...</h2>
                    </div>
                </div>
            );
        }

        if (!event) {
            return (
                <div className="event-detail-container">
                    <div className="not-found glass-card animate-fade-in">
                        <h2>Event Not Found</h2>
                        <p>The event you're looking for doesn't exist.</p>
                        <button onClick={onBack} className="back-btn animate-pop">← Back to Events</button>
                    </div>
                </div>
            );
        }

        // Fallbacks for possibly undefined arrays
        const judges = event.judges ?? [];
        const coordinators = event.coordinators ?? [];
        const studentCoordinators = event.studentCoordinators ?? [];

        return (
            <div className="event-detail-container advanced-detail-bg">
                {/* Hero Section with overlay */}
                <div className="event-detail-hero">
                    <div className="hero-overlay" />
                    <div className="hero-content">
                        <button onClick={onBack} className="back-btn animate-pop">← Back to Events</button>
                        <div className="event-logo-large floating-card animate-pop">
                            <img
                                src={
                                    event.logo
                                        ? event.logo
                                        : event.eventLogo
                                            ? event.eventLogo
                                            : 'https://via.placeholder.com/200x200?text=No+Logo'
                                }
                                alt={event.name}
                                style={{ maxWidth: 200, maxHeight: 200, borderRadius: 12, border: '1px solid #eee' }}
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200x200?text=No+Logo';
                                }}
                            />
                        </div>
                        <div className="event-hero-info">
                            <h1 className="event-title-advanced animate-fade-in">{event.name}</h1>
                            <div className="event-meta-large">
                                <span className="meta-item">🏷️ {event.type}</span>
                                <span className="meta-item">⏰ {event.time}</span>
                                <span className="meta-item">📍 {event.venue}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Floating Card for Details */}
                <div className="event-detail-content floating-card animate-fade-in">
                    <div className="event-description-section">
                        <h2>📝 Event Description</h2>
                        <p>{event.description}</p>
                    </div>

                    <div className="judges-section">
                        <h3>⚖️ Judges ({judges.length})</h3>
                        <div className="organizers-list">
                            {judges.map((judge, index) => (
                                typeof judge === 'object' && judge !== null && 'name' in judge ? (
                                    <div key={index} className="organizer-card glass-card animate-pop">
                                        <div className="organizer-avatar">⚖️</div>
                                        <div className="organizer-info">
                                            <h4>{(judge as Judge).name}</h4>
                                            <p>{(judge as Judge).qualification || 'Judge'}</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div key={index} className="organizer-card glass-card animate-pop">
                                        <div className="organizer-avatar">⚖️</div>
                                        <div className="organizer-info">
                                            <h4>{String(judge)}</h4>
                                            <p>Judge</p>
                                        </div>
                                    </div>
                                )
                            ))}
                        </div>
                    </div>

                    <div className="coordinators-section">
                        <h3>🎓 Student Coordinators ({coordinators.length + studentCoordinators.length})</h3>
                        <div className="organizers-list">
                            {/* Display coordinators from coordinators field (from AddEvent) */}
                            {coordinators.map((coordinator, index) => (
                                <div key={`coord-${index}`} className="organizer-card glass-card animate-pop">
                                    <div className="organizer-avatar">🎓</div>
                                    <div className="organizer-info">
                                        <h4>{coordinator.name}</h4>
                                        <p>🏫 {coordinator.class}</p>
                                        <p>📞 {coordinator.phone}</p>
                                    </div>
                                </div>
                            ))}
                            {/* Display coordinators from studentCoordinators field (legacy/mock data) */}
                            {studentCoordinators.map((coordinator, index) => (
                                <div key={`student-coord-${index}`} className="organizer-card glass-card animate-pop">
                                    <div className="organizer-avatar">🎓</div>
                                    <div className="organizer-info">
                                        <h4>{coordinator.name}</h4>
                                        <p>📞 {coordinator.phone}</p>
                                    </div>
                                </div>
                            ))}
                            {/* Show message if no coordinators */}
                            {coordinators.length === 0 && studentCoordinators.length === 0 && (
                                <div className="organizer-card glass-card">
                                    <div className="organizer-info">
                                        <p style={{ fontStyle: 'italic', color: '#666' }}>
                                            No coordinators assigned to this event
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Advanced Register Button (future use) */}
                    {/* <div className="register-section">
                        <button className="register-btn animate-pop">Register Now</button>
                    </div> */}
                </div>
            </div>
        );
    };

    export default EventDetail;