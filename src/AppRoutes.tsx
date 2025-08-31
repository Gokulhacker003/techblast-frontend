import { Routes, Route } from "react-router-dom";
import { Events, EventDetails, Feedback, CustomerSupport, TransportDetails } from "@/pages";
import RegistrationForm from '@/components/forms/RegistrationForm';
import { Admin, Dashboard, AddEvent, ViewRegistrations } from "@/components";

export default function AppRoutes() {
    return (
        <Routes>
            {/* User-side Routes (Public) */}
            <Route path="/" element={<Events />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:eventId" element={<EventDetails />} />
            <Route path="/register" element={<RegistrationForm />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/customer-support" element={<CustomerSupport />} />
            <Route path="/transport-details" element={<TransportDetails />} />
            
            {/* Admin-side Routes */}
            <Route path="/admin" element={<Admin />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/add-event" element={<AddEvent />} />
            <Route path="/view-registrations" element={<ViewRegistrations />} />
        </Routes>
    );
}
