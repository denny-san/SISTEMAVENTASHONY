import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Sales from './pages/Sales';
import Inventory from './pages/Inventory';
import Clients from './pages/Clients';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Clock from './components/Clock';
import { LogOut, Menu, Plus } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('pos_is_logged_in') === 'true';
  });
  const [user, setUser] = useState(() => {
    return localStorage.getItem('pos_user') || 'Hony';
  });

  const handleLogin = (username) => {
    setIsAuthenticated(true);
    setUser(username);
    localStorage.setItem('pos_is_logged_in', 'true');
    localStorage.setItem('pos_user', username);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('pos_is_logged_in');
    localStorage.removeItem('pos_user');
    setCurrentView('dashboard');
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLogin} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'sales':
        return <Sales />;
      case 'inventory':
        return <Inventory />;
      case 'clients':
        return <Clients />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-surface font-sans text-text-main overflow-hidden">
      {/* Sidebar Component handles Navigation */}
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)}
      />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full relative overflow-y-auto">
        <header className="bg-surface-card px-4 md:px-8 py-3 md:py-5 border-b border-border sticky top-0 z-30 shadow-sm flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-text-muted hover:bg-surface rounded-xl border border-border"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-lg md:text-xl font-bold text-text-main capitalize truncate max-w-[140px] md:max-w-none text-left">
              {currentView === 'dashboard' ? 'Resumen' : currentView}
            </h1>
          </div>

          <div className="hidden lg:flex flex-1 justify-center">
            <Clock />
          </div>
          
          <div className="flex items-center gap-2 md:gap-4 shrink-0">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-bold text-text-main">👑 {user}</span>
              <span className="text-xs font-medium text-text-muted">Administrador</span>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 text-text-muted hover:text-danger hover:bg-red-50 rounded-xl transition-colors tooltip-trigger relative group"
              title="Cerrar Sesión"
            >
              <LogOut size={20} />
            </button>
          </div>
        </header>
        
        <main className="flex-1 p-4 md:p-8 w-full max-w-7xl mx-auto">
          {renderView()}
        </main>

        {/* Floating Action Button (Mobile Only) */}
        {currentView !== 'sales' && (
          <button 
            onClick={() => setCurrentView('sales')}
            className="lg:hidden fixed bottom-6 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center active:scale-90 transition-transform z-40"
          >
            <Plus size={28} />
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
