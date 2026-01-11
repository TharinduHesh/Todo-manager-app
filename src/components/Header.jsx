import { Moon, Sun, CheckSquare, Home, BarChart3, Settings, Bell, User } from 'lucide-react';
import { useState, useEffect } from 'react';

function Header({ darkMode, setDarkMode, activeView, setActiveView }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [userName] = useState(() => localStorage.getItem('userName') || 'User');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return '🌅 Good Morning';
    if (hour < 18) return '☀️ Good Afternoon';
    return '🌙 Good Evening';
  };

  const navItems = [
    { id: 'tasks', label: 'Tasks', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  ];

  return (
    <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 shadow-2xl backdrop-blur-sm animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 py-4">
        {/* Top Row */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="bg-white dark:bg-gray-700 p-2 rounded-lg shadow-md">
              <CheckSquare className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Task Manager Pro
              </h1>
              <p className="text-sm text-primary-100 dark:text-gray-400">
                {getGreeting()}, {userName}!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <button
              className="relative p-2.5 rounded-xl bg-white/10 hover:bg-white/25 transition-all duration-300 hover:scale-110 active:scale-95 transform shadow-lg hover:shadow-xl"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 text-white" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </button>

            {/* User Menu */}
            <button
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/25 transition-all duration-300 hover:scale-110 active:scale-95 transform shadow-lg hover:shadow-xl"
              aria-label="User menu"
            >
              <User className="w-5 h-5 text-white" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/25 transition-all duration-300 hover:scale-110 active:scale-95 transform shadow-lg hover:shadow-xl"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-300" />
              ) : (
                <Moon className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex gap-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                activeView === item.id
                  ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-white shadow-xl scale-105 transform'
                  : 'text-white hover:bg-white/15 hover:scale-105 transform'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
