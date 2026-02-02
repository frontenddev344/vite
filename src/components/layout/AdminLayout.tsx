// Admin Layout Component
import { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import './AdminLayout.css';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="admin-layout">
      <Header />
      <Sidebar isCollapsed={isSidebarCollapsed} onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)} />
      <main className={`admin-main ${isSidebarCollapsed ? 'admin-main-collapsed' : ''}`}>
        {children}
      </main>
    </div>
  );
};

