import { BrowserRouter } from 'react-router-dom';
import { Navbar } from '@/components';
import AppRoutes from '@/AppRoutes';
import '@/styles/App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <AppRoutes />
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
