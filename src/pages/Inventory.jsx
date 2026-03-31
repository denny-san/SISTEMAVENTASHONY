import React, { useContext, useState, useRef } from 'react';
import { POSContext } from '../context/POSContext';
import { PackageOpen, Plus, Edit2, Trash2, Search, X, Image as ImageIcon, Upload } from 'lucide-react';

const Inventory = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useContext(POSContext);
  const [searchTerm, setSearchTerm] = useState('');
  const fileInputRef = useRef(null);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // Form state
  const [formData, setFormData] = useState({ name: '', price: '', stock: '', image: null });

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingId(product.id);
      setFormData({ 
        name: product.name, 
        price: product.price, 
        stock: product.stock, 
        image: product.image || null 
      });
    } else {
      setEditingId(null);
      setFormData({ name: '', price: '', stock: '', image: null });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ name: '', price: '', stock: '', image: null });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1 * 1024 * 1024) { // 1MB limit for localStorage safety
        alert("La imagen es muy pesada (máximo 1MB)");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.stock) return;

    const payload = {
      name: formData.name,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      image: formData.image
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    closeModal();
  };

  const PlaceholderLogo = () => (
    <div className="w-10 h-10 bg-surface rounded-lg flex items-center justify-center text-xl grayscale opacity-50">
      📦
    </div>
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-border flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="p-6 border-b border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <PackageOpen className="text-primary" />
          Gestión de Inventario
        </h2>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Buscar producto..." 
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => handleOpenModal()}
            className="bg-primary text-white px-4 py-2 rounded-xl font-semibold flex items-center gap-2 hover:bg-primary-hover shadow-md shadow-primary/20 transition-all"
          >
            <Plus size={18} /> <span className="hidden sm:inline">Nuevo Producto</span>
          </button>
        </div>
      </div>

      {/* Table grid */}
      <div className="flex-1 overflow-auto custom-scrollbar p-6">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface text-text-muted text-xs uppercase tracking-wider sticky top-0 z-10">
              <th className="px-6 py-4 font-semibold rounded-tl-xl w-16">Foto</th>
              <th className="px-6 py-4 font-semibold">Nombre del Producto</th>
              <th className="px-6 py-4 font-semibold text-right">Precio ($)</th>
              <th className="px-6 py-4 font-semibold text-center">Stock</th>
              <th className="px-6 py-4 font-semibold text-right rounded-tr-xl">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredProducts.map(product => (
              <tr key={product.id} className="hover:bg-surface/50 transition-colors">
                <td className="px-6 py-3">
                  {product.image ? (
                    <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded-lg border border-border shadow-sm" />
                  ) : (
                    <PlaceholderLogo />
                  )}
                </td>
                <td className="px-6 py-4 font-medium text-text-main">{product.name}</td>
                <td className="px-6 py-4 font-bold text-primary text-right">${product.price.toLocaleString()}</td>
                <td className="px-6 py-4 text-center">
                  <span className={`inline-block min-w-[3rem] px-2 py-1 rounded-full text-xs font-bold ${
                    product.stock > 10 ? 'bg-green-100 text-green-700' : product.stock > 0 ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {product.stock}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      onClick={() => handleOpenModal(product)}
                      className="p-2 text-text-muted hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => {
                        if (window.confirm('¿Seguro que deseas eliminar este producto?')) {
                          deleteProduct(product.id);
                        }
                      }}
                      className="p-2 text-text-muted hover:text-danger hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="5" className="py-10 text-center text-text-muted">
                  No se encontraron productos en el inventario.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-border flex justify-between items-center bg-surface/50">
              <h3 className="text-lg font-bold text-text-main">
                {editingId ? 'Editar Producto' : 'Nuevo Producto'}
              </h3>
              <button onClick={closeModal} className="text-text-muted hover:text-text-main bg-white hover:bg-surface p-1.5 rounded-lg border border-border transition-colors">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              
              {/* Image Upload Section */}
              <div className="flex flex-col items-center gap-3 mb-2">
                <div 
                  onClick={() => fileInputRef.current.click()}
                  className="w-24 h-24 rounded-2xl border-2 border-dashed border-border flex items-center justify-center overflow-hidden bg-surface hover:bg-orange-50 hover:border-primary/50 transition-colors cursor-pointer relative group"
                >
                  {formData.image ? (
                    <>
                      <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <Upload size={20} className="text-white" />
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center text-text-muted">
                      <ImageIcon size={24} />
                      <span className="text-[10px] mt-1 font-bold">Añadir Foto</span>
                    </div>
                  )}
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  accept="image/*"
                  onChange={handleImageChange}
                />
                {formData.image && (
                  <button 
                    type="button" 
                    onClick={() => setFormData({...formData, image: null})}
                    className="text-xs text-danger font-bold hover:underline"
                  >
                    Eliminar foto
                  </button>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-main mb-1">Nombre</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ej: Arroz Súper Selecto"
                  className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-text-main mb-1">Precio ($)</label>
                  <input 
                    type="number" 
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-text-main mb-1">Stock</label>
                  <input 
                    type="number" 
                    required
                    min="0"
                    className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    value={formData.stock}
                    onChange={e => setFormData({...formData, stock: e.target.value})}
                  />
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="button" 
                  onClick={closeModal}
                  className="flex-1 px-4 py-2.5 rounded-xl font-semibold border border-border text-text-muted hover:bg-surface transition-all"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2.5 rounded-xl font-semibold bg-primary text-white hover:bg-primary-hover shadow-md shadow-primary/20 transition-all"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
