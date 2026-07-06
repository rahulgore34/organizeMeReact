import React from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/dashboard/home', label: 'Home' },
  { to: '/dashboard/reports', label: 'Reports' },
  { to: '/dashboard/profile', label: 'Profile' },
];

type SidebarProps = {
  isOpen: boolean;
};

export const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  return (
    <aside className={`bg-black px-4 py-6 text-white  border-r transition-all duration-300
                overflow-hidden ${isOpen ? 'w-64' : 'w-0'}`}>
      {isOpen && (
        <>
          <h2 className="mb-4 text-lg font-semibold">Sidebar</h2>
          <nav className="space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `block rounded px-3 py-2 transition hover:bg-slate-800 ${isActive ? 'bg-slate-800' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </>
      )}
    </aside>
  );
};
