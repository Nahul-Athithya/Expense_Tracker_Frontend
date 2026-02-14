import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Income', path: '/income' },
    { name: 'Expense', path: '/expense' },
    { name: 'Download Sheets', path: '/download' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="w-64 bg-gray-100 h-screen fixed left-0 top-0 border-r border-gray-200">
      <div className="p-5 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <span className="font-medium">{user?.username || 'User'}</span>
        </div>
      </div>

      <nav className="flex flex-col">
        {menuItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`px-5 py-4 text-left border-b border-gray-200 hover:bg-gray-200 transition ${
              location.pathname === item.path ? 'bg-white font-medium' : ''
            }`}
          >
            {item.name}
          </button>
        ))}
        <button
          onClick={handleLogout}
          className="px-5 py-4 text-left border-b border-gray-200 hover:bg-red-50 hover:text-red-600 transition"
        >
          Logout
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
