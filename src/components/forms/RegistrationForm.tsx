import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import './RegistrationForm.css';

const PRICE_PER_PERSON = 200;

const initialForm = {
  student_name: '',
  roll_no: '',
  contact_number: '',
  email: '',
  college_name: '',
  department: '',
  degree: '',
  year: '',
  events: [] as string[],
};

const yearOptions = ['I Year', 'II Year', 'III Year', 'IV Year'];

export default function RegistrationForm() {
  const { state } = useApp();
  const [form, setForm] = useState(initialForm);
  const [success, setSuccess] = useState(false);

  // Get event names from cache memory
  const eventOptions = state.events.length > 0 
    ? state.events.map(event => event.name)
    : [
        'AI Chatbot',
        'Prompt Craft', 
        'Nextwrite',
        'Bytebattle',
        'AI Video Making',
        'Tech Meme',
        'RC Racing',
        'Brain Hack',
      ];

  const teamSize = 1; // Only individual registration
  const total = teamSize * PRICE_PER_PERSON;

  // Email validation helper
  const isValidEmail = (email: string) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email) && !email.includes('..') && !email.startsWith('.') && !email.endsWith('.');
  };

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value, checked } = e.target as HTMLInputElement;
    if (name === 'events') {
      let newEvents = [...form.events];
      if (checked) {
        if (newEvents.length < 2) newEvents.push(value);
        else {
          alert("You can select a maximum of 2 events.");
          return;
        }
      } else {
        newEvents = newEvents.filter(ev => ev !== value);
      }
      setForm(f => ({ ...f, events: newEvents }));
    } else if (name === 'contact_number') {
      // Remove all non-digits
      const digits = value.replace(/\D/g, '');
      
      // Limit to 10 digits
      if (digits.length <= 10) {
        // Format as "XXXXX XXXXX"
        const formattedValue = digits.length > 5 
          ? `${digits.slice(0, 5)} ${digits.slice(5)}`
          : digits;
        setForm(f => ({ ...f, contact_number: formattedValue }));
      }
    } else if (name === 'email') {
      // Convert to lowercase and trim whitespace for email
      const cleanEmail = value.toLowerCase().trim();
      setForm(f => ({ ...f, email: cleanEmail }));
    } else if (name === 'year') {
      setForm(f => ({ ...f, year: value }));
    } else {
      setForm(f => ({ ...f, [name]: value }));
    }
  }

  function validate() {
    // Remove spaces from contact number for validation
    const contactDigits = form.contact_number.replace(/\s/g, '');
    
    if (!/^[6-9]\d{9}$/.test(contactDigits)) {
      alert('Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.');
      return false;
    }
    
    // Enhanced email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(form.email.trim())) {
      alert('Please enter a valid email address (e.g., user@example.com).');
      return false;
    }
    
    // Check for common email format issues
    if (form.email.includes('..') || form.email.startsWith('.') || form.email.endsWith('.')) {
      alert('Email address cannot have consecutive dots or start/end with a dot.');
      return false;
    }
    
    if (!form.year) {
      alert('Please select a Year.');
      return false;
    }
    if (form.events.length === 0) {
      alert('Please select at least 1 event.');
      return false;
    }
    if (form.events.length > 2) {
      alert('You are Allowed to join only in 2 events.');
      return false;
    }
    return true;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSuccess(true);
    alert("Registration successful! (No backend connection)");
  }

  if (success) {
    return (
      <div className="success-container">
        <div className="registration-card" style={{ textAlign: 'center', maxWidth: '500px' }}>
          <h2 className="success-title">Registration successful! (No backend connection)</h2>
          <p className="success-message">Thank you for registering! We'll contact you soon with more details.</p>
          <button 
            onClick={() => setSuccess(false)}
            className="register-another-btn"
          >
            Register Another Participant
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-container">
      <div className="registration-card">
        <h2 className="form-title gradient-title">
          🌟 TECH BLAST REGISTRATION 🌟
        </h2>
        <p className="form-subtitle">Fill the details to register & pay</p>
        
        <form onSubmit={handleSubmit} className="form-spacing">
          {/* Student Name */}
          <div className="form-group">
            <label className="form-label">Student Name *</label>
            <input 
              type="text" 
              name="student_name" 
              value={form.student_name} 
              onChange={handleChange} 
              required 
              className="form-input" 
            />
          </div>

          {/* Roll No */}
          <div className="form-group">
            <label className="form-label">Roll No *</label>
            <input 
              type="text" 
              name="roll_no" 
              value={form.roll_no} 
              onChange={handleChange} 
              required 
              className="form-input" 
            />
          </div>

          {/* Contact Number */}
          <div className="form-group">
            <label className="form-label">Contact Number *</label>
            <input 
              type="text" 
              name="contact_number" 
              value={form.contact_number} 
              onChange={handleChange} 
              required 
              className="form-input" 
              placeholder="XXXXX XXXXX (10-digit number)"
              maxLength={11}
            />
          </div>

          {/* Email ID */}
          <div className="form-group">
            <label className="form-label">Email ID *</label>
            <input 
              type="email" 
              name="email" 
              value={form.email} 
              onChange={handleChange} 
              required 
              className={`form-input ${form.email && !isValidEmail(form.email) ? 'invalid-input' : ''}`}
              placeholder="example@domain.com" 
            />
            {form.email && !isValidEmail(form.email) && (
              <span className="error-message">Please enter a valid email address</span>
            )}
          </div>

          {/* College Name */}
          <div className="form-group">
            <label className="form-label">College Name *</label>
            <input 
              type="text" 
              name="college_name" 
              value={form.college_name} 
              onChange={handleChange} 
              required 
              className="form-input" 
            />
          </div>

          {/* Department */}
          <div className="form-group">
            <label className="form-label">Department *</label>
            <input 
              type="text" 
              name="department" 
              value={form.department} 
              onChange={handleChange} 
              required 
              className="form-input" 
            />
          </div>

          {/* Degree */}
          <div className="form-group">
            <label className="form-label">Degree *</label>
            <input 
              type="text" 
              name="degree" 
              value={form.degree} 
              onChange={handleChange} 
              required 
              className="form-input" 
              placeholder="e.g., B.Sc CS, BCA, MCA" 
            />
          </div>

          {/* Year (Radio buttons) */}
          <div className="form-group">
            <label className="form-label">Year *</label>
            <div className="grid-cols-2">
              {yearOptions.map(y => (
                <label key={y} className="radio-label">
                  <input 
                    type="radio" 
                    name="year" 
                    value={y} 
                    checked={form.year === y} 
                    onChange={handleChange} 
                    required 
                    className="radio-input" 
                  />
                  {y}
                </label>
              ))}
            </div>
          </div>

          {/* Events Selection */}
          <div className="form-group">
            <label className="form-label">Select Events (Max 2) *</label>
            <div className="grid-cols-2">
              {eventOptions.map(ev => (
                <label key={ev} className="checkbox-label">
                  <input 
                    type="checkbox" 
                    name="events" 
                    value={ev} 
                    checked={form.events.includes(ev)} 
                    onChange={handleChange} 
                    className="checkbox-input" 
                  />
                  {ev}
                </label>
              ))}
            </div>
          </div>

          {/* Team Size and Total */}
          <div className="team-info">
            <span className="team-size">Registration Type: <span className="team-size-value">Individual</span></span>
            <span className="total-amount">Total Amount: <span className="total-amount-value">₹{total}</span></span>
          </div>

          {/* Submit Button */}
          <div style={{ textAlign: 'center' }}>
            <button 
              type="submit" 
              className="submit-btn"
            >
              🚀 Proceed to Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
