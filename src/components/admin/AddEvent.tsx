import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import type { Event, Judge, Coordinator } from '@/types';
import './AddEvent.css';

const AddEvent: React.FC = () => {
  const { dispatch } = useApp();
  const navigate = useNavigate();
  const [newEvent, setNewEvent] = useState<Partial<Event> & {
    judges: Judge[];
    coordinators: Coordinator[];
    participationType: 'Solo' | 'Team';
  }>({
    name: '',
    eventLogo: '', // will store base64 string
    type: '',
    description: '',
    rules: '',
    date: '',
    time: '',
    venue: '',
    judges: [],
    coordinators: [],
    participationType: 'Solo',
  });
  const [logoPreview, setLogoPreview] = useState<string>('');
  const [newJudge, setNewJudge] = useState<Judge>({ name: '', qualification: '' });
  const [newCoordinator, setNewCoordinator] = useState<Coordinator>({ name: '', class: '', phone: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // ✅ Validation functions
  const validatePhoneNumber = (phone: string): boolean => {
    const phoneRegex = /^(\d{10}|\d{5}\s\d{5})$/;
    return phoneRegex.test(phone);
  };

  const formatPhoneNumber = (value: string): string => {
    const digits = value.replace(/\D/g, '');
    const limited = digits.substring(0, 10);
    return limited.length > 5
      ? limited.substring(0, 5) + ' ' + limited.substring(5)
      : limited;
  };

  const validateName = (name: string): boolean => {
    return name.trim().length >= 2 && /^[a-zA-Z\s]+$/.test(name);
  };

  const validateDate = (date: string): boolean => {
    if (!date) return false;
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
  };

  const validateTime = (time: string): boolean => {
    return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(time);
  };

  const handleAddJudge = () => {
    const newErrors: { [key: string]: string } = {};

    if (!validateName(newJudge.name)) {
      newErrors.judgeName = 'Judge name must be at least 2 characters and contain only letters and spaces';
    }
    if (!newJudge.qualification.trim()) {
      newErrors.judgeQualification = 'Qualification is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(prev => ({ ...prev, ...newErrors }));
      return;
    }

    setNewEvent(prev => ({
      ...prev,
      judges: [...prev.judges, newJudge]
    }));
    setNewJudge({ name: '', qualification: '' });
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors.judgeName;
      delete newErrors.judgeQualification;
      return newErrors;
    });
  };

  const handleAddCoordinator = () => {
    const newErrors: { [key: string]: string } = {};

    if (!validateName(newCoordinator.name)) {
      newErrors.coordinatorName = 'Coordinator name must be at least 2 characters and contain only letters and spaces';
    }
    if (!newCoordinator.class.trim()) {
      newErrors.coordinatorClass = 'Class is required';
    }
    if (!validatePhoneNumber(newCoordinator.phone)) {
      newErrors.coordinatorPhone = 'Please enter a valid 10-digit phone number (e.g., 98765 43210)';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(prev => ({ ...prev, ...newErrors }));
      return;
    }

    setNewEvent(prev => ({
      ...prev,
      coordinators: [...prev.coordinators, newCoordinator]
    }));
    setNewCoordinator({ name: '', class: '', phone: '' });
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors.coordinatorName;
      delete newErrors.coordinatorClass;
      delete newErrors.coordinatorPhone;
      return newErrors;
    });
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!validateName(newEvent.name || '')) {
      newErrors.eventName = 'Event name must be at least 2 characters and contain only letters and spaces';
    }
    if (!newEvent.description?.trim() || newEvent.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters long';
    }
    if (!validateDate(newEvent.date || '')) {
      newErrors.date = 'Please select a valid future date';
    }
    if (!validateTime(newEvent.time || '')) {
      newErrors.time = 'Please enter a valid time';
    }
    if (!newEvent.venue?.trim() || newEvent.venue.length < 3) {
      newErrors.venue = 'Venue must be at least 3 characters long';
    }
    if (newEvent.judges.length === 0) {
      newErrors.judges = 'At least one judge is required';
    }
    if (newEvent.coordinators.length === 0) {
      newErrors.coordinators = 'At least one coordinator is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      alert('Please fix the validation errors before submitting');
      return;
    }

    const event: Event = {
      id: Date.now().toString(),
      name: newEvent.name || '',
      eventLogo: newEvent.eventLogo || '',
      type: newEvent.type || '',
      description: newEvent.description || '',
      rules: newEvent.rules || '',
      date: newEvent.date || '',
      time: newEvent.time || '',
      venue: newEvent.venue || '',
      judges: newEvent.judges || [],
      coordinators: newEvent.coordinators || [],
      participationType: newEvent.participationType || 'Solo',
      participants: 0,
    };

    dispatch({ type: 'ADD_EVENT', payload: event });
    setNewEvent({
      name: '',
      eventLogo: '',
      type: '',
      description: '',
      rules: '',
      date: '',
      time: '',
      venue: '',
      judges: [],
      coordinators: [],
      participationType: 'Solo',
    });
    setErrors({});
    alert('Event added successfully!');
  };

  return (
    <div className="add-event-container">
      <div className="back-button-container">
        <button 
          type="button"
          className="back-button"
          onClick={() => navigate(-1)}
          title="Go back to previous page"
        >
          ← Back
        </button>
      </div>
      <div className="add-event-form">
        <h3>Add New Event</h3>
        <form onSubmit={handleAddEvent}>
          <div className="form-row">
            <div className="form-group">
              <label>Event Name:</label>
              <input
                type="text"
                value={newEvent.name}
                onChange={(e) => {
                  setNewEvent(prev => ({ ...prev, name: e.target.value }));
                  if (errors.eventName && validateName(e.target.value)) {
                    setErrors(prev => {
                      const newErrors = { ...prev };
                      delete newErrors.eventName;
                      return newErrors;
                    });
                  }
                }}
                onBlur={(e) => {
                  if (!validateName(e.target.value)) {
                    setErrors(prev => ({ ...prev, eventName: 'Event name must be at least 2 characters and contain only letters and spaces' }));
                  }
                }}
                required
                className={errors.eventName ? 'error' : ''}
              />
              {errors.eventName && <span className="error-message">{errors.eventName}</span>}
            </div>
            <div className="form-group">
              <label>Event Type:</label>
              <input
                type="text"
                value={newEvent.type}
                onChange={(e) => setNewEvent(prev => ({ ...prev, type: e.target.value }))}
                required
              />
            </div>
            <div className="form-group">
              <label>Participation Type:</label>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <label>
                  <input
                    type="radio"
                    name="participationType"
                    value="Solo"
                    checked={newEvent.participationType === 'Solo'}
                    onChange={() => setNewEvent(prev => ({ ...prev, participationType: 'Solo' }))}
                  />
                  Solo
                </label>
                <label>
                  <input
                    type="radio"
                    name="participationType"
                    value="Team"
                    checked={newEvent.participationType === 'Team'}
                    onChange={() => setNewEvent(prev => ({ ...prev, participationType: 'Team' }))}
                  />
                  Team
                </label>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date:</label>
              <input
                type="date"
                value={newEvent.date}
                onChange={(e) => {
                  setNewEvent(prev => ({ ...prev, date: e.target.value }));
                  if (errors.date && validateDate(e.target.value)) {
                    setErrors(prev => {
                      const newErrors = { ...prev };
                      delete newErrors.date;
                      return newErrors;
                    });
                  }
                }}
                onBlur={(e) => {
                  if (!validateDate(e.target.value)) {
                    setErrors(prev => ({ ...prev, date: 'Please select a valid future date' }));
                  }
                }}
                required
                className={errors.date ? 'error' : ''}
              />
              {errors.date && <span className="error-message">{errors.date}</span>}
            </div>
            <div className="form-group">
              <label>Time:</label>
              <input
                type="time"
                value={newEvent.time}
                onChange={(e) => {
                  setNewEvent(prev => ({ ...prev, time: e.target.value }));
                  if (errors.time && validateTime(e.target.value)) {
                    setErrors(prev => {
                      const newErrors = { ...prev };
                      delete newErrors.time;
                      return newErrors;
                    });
                  }
                }}
                onBlur={(e) => {
                  if (!validateTime(e.target.value)) {
                    setErrors(prev => ({ ...prev, time: 'Please enter a valid time' }));
                  }
                }}
                required
                className={errors.time ? 'error' : ''}
              />
              {errors.time && <span className="error-message">{errors.time}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Venue:</label>
            <input
              type="text"
              value={newEvent.venue}
              onChange={(e) => {
                setNewEvent(prev => ({ ...prev, venue: e.target.value }));
                if (errors.venue && e.target.value.trim().length >= 3) {
                  setErrors(prev => {
                    const newErrors = { ...prev };
                    delete newErrors.venue;
                    return newErrors;
                  });
                }
              }}
              onBlur={(e) => {
                if (!e.target.value.trim() || e.target.value.length < 3) {
                  setErrors(prev => ({ ...prev, venue: 'Venue must be at least 3 characters long' }));
                }
              }}
              required
              className={errors.venue ? 'error' : ''}
            />
            {errors.venue && <span className="error-message">{errors.venue}</span>}
          </div>

          <div className="form-group">
            <label>Event Logo (Image Upload):</label>
            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files && e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    const base64 = reader.result as string;
                    setNewEvent(prev => ({ ...prev, logo: base64 }));
                    setLogoPreview(base64);
                  };
                  reader.readAsDataURL(file);
                } else {
                  setNewEvent(prev => ({ ...prev, logo: '' }));
                  setLogoPreview('');
                }
              }}
            />
            {logoPreview && (
              <div style={{ marginTop: 10 }}>
                <img src={logoPreview} alt="Logo Preview" style={{ maxWidth: 120, maxHeight: 120, borderRadius: 8, border: '1px solid #eee' }} />
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Description:</label>
            <textarea
              value={newEvent.description}
              onChange={(e) => {
                setNewEvent(prev => ({ ...prev, description: e.target.value }));
                if (errors.description && e.target.value.trim().length >= 10) {
                  setErrors(prev => {
                    const newErrors = { ...prev };
                    delete newErrors.description;
                    return newErrors;
                  });
                }
              }}
              onBlur={(e) => {
                if (!e.target.value.trim() || e.target.value.length < 10) {
                  setErrors(prev => ({ ...prev, description: 'Description must be at least 10 characters long' }));
                }
              }}
              rows={4}
              required
              className={errors.description ? 'error' : ''}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          <div className="form-group">
            <label>Rules & Regulations:</label>
            <textarea
              value={newEvent.rules}
              onChange={(e) => setNewEvent(prev => ({ ...prev, rules: e.target.value }))}
              rows={6}
              placeholder="Enter each rule on a new line"
            />
          </div>

          {/* Judges Section */}
          <div className="section">
            <h4>Judges</h4>
            {errors.judges && <span className="error-message">{errors.judges}</span>}
            <div className="add-item-form">
              <input
                type="text"
                placeholder="Judge Name"
                value={newJudge.name}
                onChange={(e) => setNewJudge(prev => ({ ...prev, name: e.target.value }))}
                className={errors.judgeName ? 'error' : ''}
              />
              {errors.judgeName && <span className="error-message">{errors.judgeName}</span>}
              <input
                type="text"
                placeholder="Qualification"
                value={newJudge.qualification}
                onChange={(e) => setNewJudge(prev => ({ ...prev, qualification: e.target.value }))}
                className={errors.judgeQualification ? 'error' : ''}
              />
              {errors.judgeQualification && <span className="error-message">{errors.judgeQualification}</span>}
              <button type="button" onClick={handleAddJudge}>Add Judge</button>
            </div>
            <div className="items-list">
              {newEvent.judges?.map((judge, index) => (
                <div key={index} className="item">
                  <span>{judge.name} - {judge.qualification}</span>
                  <button 
                    type="button" 
                    onClick={() => setNewEvent(prev => ({
                      ...prev,
                      judges: prev.judges?.filter((_, i) => i !== index) || []
                    }))}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Coordinators Section */}
          <div className="section">
            <h4>Student Coordinators</h4>
            {errors.coordinators && <span className="error-message">{errors.coordinators}</span>}
            <div className="add-item-form">
              <input
                type="text"
                placeholder="Coordinator Name"
                value={newCoordinator.name}
                onChange={(e) => setNewCoordinator(prev => ({ ...prev, name: e.target.value }))}
                className={errors.coordinatorName ? 'error' : ''}
              />
              {errors.coordinatorName && <span className="error-message">{errors.coordinatorName}</span>}
              <input
                type="text"
                placeholder="Class"
                value={newCoordinator.class}
                onChange={(e) => setNewCoordinator(prev => ({ ...prev, class: e.target.value }))}
                className={errors.coordinatorClass ? 'error' : ''}
              />
              {errors.coordinatorClass && <span className="error-message">{errors.coordinatorClass}</span>}
              <input
                type="tel"
                placeholder="Phone Number (e.g., 98765 43210)"
                value={newCoordinator.phone}
                onChange={(e) => {
                  const formatted = formatPhoneNumber(e.target.value);
                  setNewCoordinator(prev => ({ ...prev, phone: formatted }));

                  if (errors.coordinatorPhone && validatePhoneNumber(formatted)) {
                    setErrors(prev => {
                      const newErrors = { ...prev };
                      delete newErrors.coordinatorPhone;
                      return newErrors;
                    });
                  }
                }}
                onBlur={(e) => {
                  if (!validatePhoneNumber(e.target.value)) {
                    setErrors(prev => ({
                      ...prev,
                      coordinatorPhone: 'Please enter a valid 10-digit phone number (e.g., 98765 43210)',
                    }));
                  }
                }}
                className={errors.coordinatorPhone ? 'error' : ''}
              />
              {errors.coordinatorPhone && <span className="error-message">{errors.coordinatorPhone}</span>}
              <button type="button" onClick={handleAddCoordinator}>Add Coordinator</button>
            </div>
            <div className="items-list">
              {newEvent.coordinators?.map((coordinator, index) => (
                <div key={index} className="item">
                  <span>{coordinator.name} - {coordinator.class} - {coordinator.phone}</span>
                  <button
                    type="button"
                    onClick={() => setNewEvent(prev => ({
                      ...prev,
                      coordinators: prev.coordinators?.filter((_, i) => i !== index) || []
                    }))}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="submit-btn">Add Event</button>
        </form>
      </div>
    </div>
  );
};

  export default AddEvent;
