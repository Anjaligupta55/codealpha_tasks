import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import AppLayout from './layouts/AppLayout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page Route */}
        <Route path="/" element={<Landing />} />
        
        {/* Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Application Workspace Routes */}
        <Route path="/app" element={<AppLayout />}>
          <Route index element={
            <div className="card p-6">
              <h2 className="text-base font-bold text-neutral-900 dark:text-white leading-tight">Workspace Dashboard</h2>
              <p className="text-xs text-neutral-400 mt-1">This main area is configured as a React Router child slot inside AppLayout.</p>
            </div>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
