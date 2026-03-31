import React, { useState } from 'react';
import { ShoppingCart, User, Lock, ArrowRight, ShieldCheck } from 'lucide-react';

const Login = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate network request
    setTimeout(() => {
      // Validate credentials
      if (formData.username.trim().toLowerCase() === 'hony' && formData.password === 'hony') {
        onLoginSuccess(formData.username);
      } else {
        setError('Usuario o contraseña incorrectos. Por favor, intente de nuevo.');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 relative z-10 border border-border animate-in fade-in zoom-in-95 duration-500">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-orange-50 rounded-2xl mx-auto flex items-center justify-center mb-4 transform -rotate-6 shadow-sm border border-orange-100">
            <ShoppingCart className="text-primary transform rotate-6" size={40} />
          </div>
          <h1 className="text-3xl font-black text-text-main tracking-tight">Mi Tienda POS</h1>
          <p className="text-text-muted mt-2 font-medium">Sistema de Gestión e Inventario</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-semibold text-center border border-red-100 animate-in slide-in-from-top-2">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-text-main mb-1.5 ml-1">Usuario</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="text-text-muted" size={20} />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Introduce tu usuario"
                  className="w-full pl-11 pr-4 py-3.5 bg-surface/50 border border-border rounded-xl focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-text-main"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-text-main mb-1.5 ml-1">Contraseña</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="text-text-muted" size={20} />
                </div>
                <input
                  type="password"
                  required
                  placeholder="Introduce tu contraseña"
                  className="w-full pl-11 pr-4 py-3.5 bg-surface/50 border border-border rounded-xl focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-text-main"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || !formData.username || !formData.password}
            className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-lg transition-all
              ${(isLoading || !formData.username || !formData.password)
                ? 'bg-surface border border-border text-text-muted cursor-not-allowed'
                : 'bg-primary text-white hover:bg-primary-hover shadow-lg shadow-primary/30 active:scale-[0.98]'
              }
            `}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Validando...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Iniciar Sesión <ArrowRight size={20} />
              </span>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-border flex items-center justify-center gap-2 text-sm text-text-muted font-medium">
          <ShieldCheck size={18} className="text-green-600" />
          <span>Acceso exclusivo para Administradores</span>
        </div>

      </div>
    </div>
  );
};

export default Login;
