import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/events') {
      // Both / and /events should show Events as active
      return location.pathname === '/' || location.pathname === '/events';
    }
    return location.pathname === path;
  };
  
  // Check if current page is an admin page
  const isAdminPage = location.pathname === '/dashboard' || 
                      location.pathname === '/view-registrations' || 
                      location.pathname === '/add-event' || 
                      location.pathname === '/admin';

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🚀</span>
          TechBlast
        </Link>
        
        <ul className="navbar-nav">
          {/* Show different navigation based on whether user is on admin pages */}
          {isAdminPage ? (
            // Admin Navigation
            <>
              <li>
                <Link 
                  to="/dashboard" 
                  className={isActive('/dashboard') ? 'nav-link active' : 'nav-link'}
                >
                  <span className="nav-icon">📊</span>
                  Dashboard
                </Link>
              </li>
              <li>
                <Link 
                  to="/view-registrations" 
                  className={isActive('/view-registrations') ? 'nav-link active' : 'nav-link'}
                >
                  <span className="nav-icon">👥</span>
                  Registrations
                </Link>
              </li>
            </>
          ) : (
            // User Navigation
            <>
              <li>
                <Link 
                  to="/" 
                  className={isActive('/events') ? 'nav-link active' : 'nav-link'}
                >
                  <span className="nav-icon">🏠</span>
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/events" 
                  className={isActive('/events') ? 'nav-link active' : 'nav-link'}
                >
                  <span className="nav-icon">📅</span>
                  Events
                </Link>
              </li>
              <li>
                <Link 
                  to="/feedback" 
                  className={isActive('/feedback') ? 'nav-link active' : 'nav-link'}
                >
                  <span className="nav-icon">💬</span>
                  Feedback
                </Link>
              </li>
              <li>
                <Link 
                  to="/customer-support" 
                  className={isActive('/customer-support') ? 'nav-link active' : 'nav-link'}
                >
                  <span className="nav-icon">🎧</span>
                  Customer Support
                </Link>
              </li>
              <li>
                <Link 
                  to="/transport-details" 
                  className={isActive('/transport-details') ? 'nav-link active' : 'nav-link'}
                >
                  <span className="nav-icon">🚌</span>
                  Transport Details
                </Link>
              </li>
              <li>
                <Link 
                  to="/register" 
                  className={isActive('/register') ? 'nav-link register-btn' : 'nav-link register-btn'}
                >
                  <span className="nav-icon">✍️</span>
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
