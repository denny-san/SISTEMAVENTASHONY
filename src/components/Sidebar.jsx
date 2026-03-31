import React from 'react';
import { LayoutDashboard, ShoppingCart, Package, Users, Settings, X } from 'lucide-react';

const Sidebar = ({ currentView, setCurrentView, isOpen, onClose }) => {
  const navItems = [
    { id: 'dashboard', label: 'Resumen', icon: <LayoutDashboard size={20} /> },
    { id: 'sales', label: 'Ventas', icon: <ShoppingCart size={20} /> },
    { id: 'inventory', label: 'Inventario', icon: <Package size={20} /> },
    { id: 'clients', label: 'Clientes', icon: <Users size={20} /> },
    { id: 'settings', label: 'Configuración', icon: <Settings size={20} /> },
  ];

  const handleNavClick = (id) => {
    setCurrentView(id);
    if (onClose) onClose(); // Close sidebar on mobile after clicking
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar Content */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-white border-r border-border h-full flex flex-col shadow-sm z-50 transition-transform duration-300
        lg:relative lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b border-border flex items-center justify-between">
          <div className="text-center w-full">
            <h2 className="text-2xl font-bold text-primary tracking-tight flex items-center justify-center gap-2">
              <ShoppingCart className="text-primary" size={24} />
              Mi Tienda
            </h2>
            <p className="text-xs text-text-muted mt-1 uppercase tracking-wider font-semibold">POS System</p>
          </div>
          <button 
            onClick={onClose}
            className="lg:hidden p-2 text-text-muted hover:bg-surface rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm
                  ${isActive 
                    ? 'bg-primary text-white shadow-md shadow-primary/20 scale-[1.02]' 
                    : 'text-text-muted hover:bg-surface hover:text-text-main hover:scale-[1.01]'
                  }
                `}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-6 border-t border-border mt-auto">
          <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
            <p className="text-xs text-orange-800 font-semibold mb-1 text-center">Soporte Técnico</p>
            <p className="text-[10px] text-orange-600 text-center font-bold">809-555-5555</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
