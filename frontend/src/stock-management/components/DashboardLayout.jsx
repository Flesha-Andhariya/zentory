import { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

function DashboardLayout({ title, subtitle, lowStockCount = 0, actions, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="admin-dashboard">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="admin-main">
        <Navbar
          title={title}
          subtitle={subtitle}
          lowStockCount={lowStockCount}
          actions={actions}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <section className="admin-content">{children}</section>
      </main>
    </div>
  );
}

export default DashboardLayout;
