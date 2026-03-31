import React, { useContext, useState, useRef } from 'react';
import { POSContext } from '../context/POSContext';
import { Settings as SettingsIcon, Upload, Save, Store, MapPin, Phone, RotateCcw, UserMinus } from 'lucide-react';

const Settings = () => {
  const { storeConfig, updateStoreConfig, resetSystem, resetClients } = useContext(POSContext);
  const [formData, setFormData] = useState({
    name: storeConfig.name || '',
    address: storeConfig.address || '',
    phone: storeConfig.phone || '',
    logo: storeConfig.logo || null
  });
  
  const [saveSuccess, setSaveSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        alert("El archivo es demasiado grande (Máximo 2MB).");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, logo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateStoreConfig(formData);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleReset = () => {
    resetSystem();
  };

  const handleResetClients = () => {
    resetClients();
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-border flex flex-col h-[calc(100vh-8rem)] overflow-hidden">
      <div className="p-6 border-b border-border bg-surface/30">
        <h2 className="text-xl font-bold flex items-center gap-2 text-text-main">
          <SettingsIcon className="text-primary" />
          Configuración de la Tienda
        </h2>
        <p className="text-sm text-text-muted mt-1">
          Personaliza la información de tu negocio. Estos datos aparecerán en las facturas.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
        <div className="max-w-2xl mx-auto space-y-12 animate-in fade-in duration-300">
          
          <form onSubmit={handleSave} className="space-y-8">
            {/* Logo Section (No changes here, just for context) */}
            <div className="bg-surface/50 rounded-2xl p-6 border border-border flex flex-col sm:flex-row items-center gap-6">
              <div className="w-32 h-32 rounded-xl bg-white border-2 border-dashed border-border flex items-center justify-center overflow-hidden shrink-0 shadow-sm relative group cursor-pointer" onClick={() => fileInputRef.current.click()}>
                {formData.logo ? (
                  <>
                    <img src={formData.logo} alt="Store Logo" className="w-full h-full object-contain p-2" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white font-semibold text-sm">
                      Cambiar
                    </div>
                  </>
                ) : (
                  <div className="text-center p-4">
                    <Upload className="mx-auto text-text-muted mb-2" size={24} />
                    <span className="text-xs text-text-muted font-medium">Subir Logo (Máx 2MB)</span>
                  </div>
                )}
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-bold text-lg mb-1">Logo de la Empresa</h3>
                <p className="text-sm text-text-muted mb-4">Recomendado: Imagen cuadrada en formato PNG o JPG con fondo transparente.</p>
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  accept="image/png, image/jpeg, image/jpg"
                  onChange={handleLogoUpload}
                />
                <button 
                  type="button"
                  onClick={() => fileInputRef.current.click()}
                  className="px-4 py-2 bg-white border border-border rounded-xl font-semibold text-sm hover:bg-surface hover:text-primary transition-colors focus:ring-2 focus:ring-primary/20 outline-none"
                >
                  Seleccionar Archivo
                </button>
                {formData.logo && (
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, logo: null})}
                    className="px-4 py-2 ml-2 text-danger font-semibold text-sm hover:bg-red-50 rounded-xl transition-colors"
                  >
                    Quitar
                  </button>
                )}
              </div>
            </div>

            <div className="grid gap-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-text-main mb-2">
                  <Store size={16} className="text-primary" />
                  Nombre del Negocio
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="Ej: Mi Supermercado"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-text-main mb-2">
                    <Phone size={16} className="text-primary" />
                    Teléfono
                  </label>
                  <input 
                    type="text" 
                    placeholder="Ej: 809-555-5555"
                    className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-semibold text-text-main mb-2">
                    <MapPin size={16} className="text-primary" />
                    Dirección
                  </label>
                  <input 
                    type="text" 
                    placeholder="Ej: Av. Principal 123, Ciudad"
                    className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 flex items-center justify-end gap-4 border-t border-border">
              {saveSuccess && (
                <span className="text-green-600 font-semibold text-sm flex items-center gap-1 animate-in slide-in-from-left-2 duration-300">
                  ✓ Guardado exitosamente
                </span>
              )}
              <button 
                type="submit"
                className="px-6 py-3 rounded-xl font-bold bg-primary text-white hover:bg-primary-hover shadow-lg shadow-primary/20 active:scale-[0.98] transition-all flex items-center gap-2"
              >
                <Save size={18} />
                Guardar Cambios
              </button>
            </div>
          </form>

          {/* Danger Zone Section */}
          <div className="pt-8 border-t border-border mt-10">
            <h3 className="text-lg font-bold text-danger flex items-center gap-2 mb-4">
              ⚠️ Zona de Peligro
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Reset Clients Card */}
              <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6 flex flex-col items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-orange-700 mb-1">Borrar Clientes</p>
                  <p className="text-xs text-orange-600">Elimina solo la base de datos de clientes sin tocar ventas o productos.</p>
                </div>
                <button 
                  onClick={handleResetClients}
                  className="w-full px-5 py-3 rounded-xl font-bold bg-orange-600 text-white hover:bg-orange-700 shadow-md shadow-orange-200 transition-all flex items-center justify-center gap-2 active:scale-[0.95]"
                >
                  <UserMinus size={18} />
                  Resetear Clientes
                </button>
              </div>

              {/* Reset System Card */}
              <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex flex-col items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-red-700 mb-1">Resetear Sistema Completo</p>
                  <p className="text-xs text-red-600">Borra permanentemente TODO (productos, ventas y clientes).</p>
                </div>
                <button 
                  onClick={handleReset}
                  className="w-full px-5 py-3 rounded-xl font-bold bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-200 transition-all flex items-center justify-center gap-2 active:scale-[0.95]"
                >
                  <RotateCcw size={18} />
                  Reiniciar Todo
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Settings;
