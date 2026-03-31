import React, { useContext, useState } from 'react';
import { POSContext } from '../context/POSContext';
import { Users, Plus, Phone, Search, X } from 'lucide-react';

const Clients = () => {
  const { clients, addClient } = useContext(POSContext);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '' });

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    addClient({ name: formData.name, phone: formData.phone });
    setIsModalOpen(false);
    setFormData({ name: '', phone: '' });
  };

  return (
    <div className="max-w-5xl mx-auto py-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-text-main flex items-center gap-2">
            <Users className="text-primary" />
            Directorio de Clientes
          </h2>
          <p className="text-text-muted text-sm mt-1">Administra la base de datos de tus clientes frecuentes.</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:bg-primary-hover shadow-md shadow-primary/20 transition-all"
        >
          <Plus size={18} /> Nuevo Cliente
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-2 rounded-xl shadow-sm border border-border flex items-center gap-2 mb-6">
        <div className="pl-3 py-2 text-text-muted">
          <Search size={20} />
        </div>
        <input 
          type="text" 
          placeholder="Buscar por nombre o teléfono..." 
          className="flex-1 bg-transparent border-none outline-none py-2 px-2 text-text-main"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredClients.map((client) => (
          <div key={client.id} className="bg-white p-5 rounded-2xl shadow-sm border border-border group hover:border-primary/40 transition-colors">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-surface text-text-muted flex items-center justify-center font-bold text-lg group-hover:bg-primary-hover group-hover:text-white transition-colors">
                {client.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="font-bold text-text-main text-lg">{client.name}</h3>
                <p className="text-text-muted text-sm flex items-center gap-1.5 mt-1">
                  <Phone size={14} /> 
                  <a href={`tel:${client.phone}`} className="hover:text-primary transition-colors">{client.phone}</a>
                </p>
              </div>
            </div>
          </div>
        ))}
        {filteredClients.length === 0 && (
          <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-dashed border-border text-text-muted">
            <Users className="mx-auto mb-3 opacity-30" size={48} />
            <p className="font-medium">No se encontraron clientes.</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-border flex justify-between items-center bg-surface/50">
              <h3 className="text-lg font-bold text-text-main">Añadir Nuevo Cliente</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-text-muted hover:text-text-main bg-white hover:bg-surface p-1.5 rounded-lg border border-border transition-colors">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-text-main mb-1">Nombre Completo</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ej: José Hernández"
                  className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-main mb-1">Teléfono</label>
                <input 
                  type="tel" 
                  required
                  placeholder="Ej: 809-555-4444"
                  className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full px-4 py-3 rounded-xl font-bold bg-primary text-white hover:bg-primary-hover shadow-md shadow-primary/20 transition-all flex items-center justify-center gap-2"
                >
                  <Users size={18} /> Guardar Cliente
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clients;
