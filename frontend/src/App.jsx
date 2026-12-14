
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './stock-management/pages/login';
import AdminDashboard from './stock-management/pages/AdminDashboard';
import SupervisorDashboard from './stock-management/pages/SupervisorDashboard';

function App() {
  return (
    <BrowserRouter basename="/zentory">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/supervisor-dashboard" element={<SupervisorDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
