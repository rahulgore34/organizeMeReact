import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { useState } from 'react';

export const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };
  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <Header isSidebarOpen={isSidebarOpen}
              toggleSidebar={toggleSidebar}/>

      <div className="flex flex-1">
        <Sidebar isOpen={isSidebarOpen}/>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
};
