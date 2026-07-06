import { useNavigate } from 'react-router-dom';
import { Menu, X } from "lucide-react";
import { useAuth } from '../features/auth/hooks/useAuth';


type HeaderProps = {
    isSidebarOpen: boolean;
    toggleSidebar: () => void;
};

export const Header = ({ isSidebarOpen, toggleSidebar }: HeaderProps) => {
  const { email,logout } = useAuth();
  const localPart = email ? email.split('@')[0] : null;
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="bg-black px-6 py-4 text-white shadow-md">
      <div className="flex items-center justify-between">
      <div className="flex items-center justify-between">
             <button
                onClick={toggleSidebar}
                className="mr-4"
            >
               {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          <h1 className="text-xl font-semibold"> Dashboard Header</h1>
      </div>
        {localPart && (
          <div className="ml-4 text-sm flex items-center">
            <span>Welcome {localPart.toUpperCase()}</span>
            <button
              onClick={handleLogout}
              className="ml-3 bg-gray-600 hover:bg-gray-500 text-white px-3 py-1 rounded text-sm"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
