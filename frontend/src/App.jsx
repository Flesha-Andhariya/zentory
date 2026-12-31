/*import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './stock-management/components/Layout';
import Home from './stock-management/pages/Home';
import About from './stock-management/pages/About';
import Services from './stock-management/pages/Services';
import Contact from './stock-management/pages/Contact';
import Login from './stock-management/pages/login';
import AdminDashboard from './stock-management/pages/AdminDashboard';
import SupervisorDashboard from './stock-management/pages/SupervisorDashboard';

function App() {
  return (
    <BrowserRouter basename="/zentory">
      <Routes>

        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/supervisor-dashboard" element={<SupervisorDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;*/
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './stock-management/components/Layout';
import Home from './stock-management/pages/Home';
import About from './stock-management/pages/About';
import Services from './stock-management/pages/Services';
import Contact from './stock-management/pages/Contact';
import Login from './stock-management/pages/login';
import AdminDashboard from './stock-management/pages/AdminDashboard';
import SupervisorDashboard from './stock-management/pages/SupervisorDashboard';
import Products from './stock-management/pages/Products';

function App() {
  return (
    <BrowserRouter basename="/zentory">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/supervisor-dashboard" element={<SupervisorDashboard />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;