import React, { useContext, useState } from 'react';
import { POSContext } from '../context/POSContext';
import { Search, Plus, Minus, Trash2, ShoppingCart, FileSpreadsheet } from 'lucide-react';
import InvoiceModal from '../components/InvoiceModal';

const Sales = () => {
  const { 
    products, 
    cart, 
    addToCart, 
    removeFromCart, 
    updateCartQuantity, 
    checkout, 
    closeDay,
    exportTodaySales 
  } = useContext(POSContext);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [completedSale, setCompletedSale] = useState(null);

  const handleCheckout = () => {
    const sale = checkout();
    if (sale) {
      setCompletedSale(sale);
    }
  };

  const handleExportExcel = () => {
    exportTodaySales();
  };

  const handleCloseDay = () => {
    if (window.confirm("¿Seguro que deseas cerrar el turno?")) {
      const success = closeDay();
      if (success) {
        alert("Turno cerrado correctamente (Reporte descargado).");
      } else {
        alert("No hay ventas para hoy.");
      }
    }
  };

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6">
      {/* Products Grid (Left Side) */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Search Bar */}
        <div className="mb-6 relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="text-text-muted" size={20} />
          </div>
          <input
            type="text"
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm"
            placeholder="Buscar productos por nombre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Products List */}
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-10">
            {filteredProducts.map(product => (
              <div 
                key={product.id} 
                onClick={() => addToCart(product)}
                className={`bg-white p-4 rounded-2xl shadow-sm border border-border cursor-pointer transition-all hover:shadow-md hover:border-primary/50 flex flex-col
                  ${product.stock <= 0 ? 'opacity-50 pointer-events-none' : ''}
                `}
              >
                <div className="h-32 bg-surface rounded-xl flex items-center justify-center mb-3 overflow-hidden border border-border/50">
                  {product.image ? (
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" />
                  ) : (
                    <span className="text-4xl text-text-muted/30">📦</span>
                  )}
                </div>
                <h3 className="font-bold text-text-main text-sm line-clamp-2 leading-tight flex-1">{product.name}</h3>
                <div className="mt-3 flex justify-between items-end">
                  <span className="text-primary font-bold text-lg">${product.price}</span>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {product.stock > 0 ? `${product.stock} disp.` : 'Agotado'}
                  </span>
                </div>
              </div>
            ))}
            {filteredProducts.length === 0 && (
              <div className="col-span-full py-10 text-center text-text-muted">
                No se encontraron productos.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Cart (Right Side) */}
      <div className="w-full lg:w-[400px] h-full bg-white rounded-2xl shadow-sm border border-border flex flex-col">
        <div className="p-5 border-b border-border bg-surface/50 rounded-t-2xl flex justify-between items-center">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <ShoppingCart className="text-primary" size={20} /> 
            Carrito de Venta
          </h2>
          <span className="bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-full">{cart.length}</span>
        </div>

        <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-text-muted space-y-3 opacity-60">
              <ShoppingCart size={48} />
              <p>El carrito está vacío</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex items-start justify-between border-b border-border pb-4 last:border-0">
                  <div className="flex-1 pr-4">
                    <p className="font-semibold text-sm line-clamp-2 leading-tight mb-1">{item.name}</p>
                    <p className="text-primary font-bold text-sm">${item.price}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2 bg-surface rounded-lg p-1 border border-border">
                      <button 
                        onClick={() => updateCartQuantity(item.id, -1)}
                        className="w-7 h-7 flex items-center justify-center rounded-md bg-white text-text-main shadow-sm hover:text-primary transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(item.id, 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-md bg-white text-text-main shadow-sm hover:text-primary transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-danger hover:text-red-700 text-xs flex items-center gap-1 font-semibold transition-colors"
                    >
                      <Trash2 size={12} /> Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-5 border-t border-border bg-surface/50 rounded-b-2xl">
          <div className="flex justify-between items-center mb-5">
            <span className="text-text-muted font-semibold">Total a pagar</span>
            <span className="text-2xl font-black text-primary">${cartTotal.toLocaleString()}</span>
          </div>
          <button 
            onClick={handleCheckout}
            disabled={cart.length === 0}
            className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-lg transition-all
              ${cart.length > 0 
                ? 'bg-primary text-white hover:bg-primary-hover shadow-lg shadow-primary/30 active:scale-[0.98]' 
                : 'bg-surface text-text-muted cursor-not-allowed border border-border'}
            `}
          >
            Completar Venta
          </button>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <button 
              onClick={handleExportExcel}
              className="py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm bg-green-50 text-green-700 hover:bg-green-100 transition-colors border border-green-200"
            >
              <FileSpreadsheet size={18} />
              Excel
            </button>

            <button 
              onClick={handleCloseDay}
              className="py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm bg-red-50 text-red-600 hover:bg-red-100 transition-colors border border-red-200"
            >
              PDF Cierre
            </button>
          </div>
        </div>
      </div>

      {completedSale && (
        <InvoiceModal 
          sale={completedSale} 
          onClose={() => setCompletedSale(null)} 
        />
      )}
    </div>
  );
};

export default Sales;
