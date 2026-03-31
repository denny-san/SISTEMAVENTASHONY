import React, { useContext } from 'react';
import { POSContext } from '../context/POSContext';
import { Printer, X } from 'lucide-react';

const InvoiceModal = ({ sale, onClose }) => {
  const { storeConfig } = useContext(POSContext);

  if (!sale) return null;

  const handlePrint = () => {
    window.print();
  };

  const formattedDate = `${sale.fecha} ${sale.hora}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 print:bg-white print:p-0">
      
      {/* Action Buttons - Hidden when printing */}
      <div className="absolute top-4 right-4 flex gap-3 print:hidden">
        <button 
          onClick={handlePrint}
          className="bg-primary text-white p-3 rounded-xl shadow-lg hover:bg-primary-hover transition-colors flex items-center gap-2 font-bold"
        >
          <Printer size={20} /> Imprimir Factura
        </button>
        <button 
          onClick={onClose}
          className="bg-white text-text-main p-3 rounded-xl shadow-lg hover:bg-surface transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* The Printable Invoice (Ticket format) */}
      <div 
        id="printable-invoice" 
        className="bg-white text-black p-6 rounded-2xl shadow-2xl w-full max-w-sm max-h-[90vh] overflow-y-auto print:max-h-none print:shadow-none print:w-full print:rounded-none"
        style={{ fontFamily: 'monospace' }}
      >
        <div className="text-center mb-6">
          {storeConfig.logo && (
            <img 
              src={storeConfig.logo} 
              alt="Logo" 
              className="w-24 h-24 object-contain mx-auto mb-3"
            />
          )}
          <h2 className="text-xl font-bold uppercase">{storeConfig.name || 'Mi Tienda'}</h2>
          {(storeConfig.address || storeConfig.phone) && (
            <div className="text-sm text-gray-600 mt-1">
              {storeConfig.address && <p>{storeConfig.address}</p>}
              {storeConfig.phone && <p>Tel: {storeConfig.phone}</p>}
            </div>
          )}
        </div>

        <div className="border-t border-b border-dashed border-gray-400 py-3 mb-4 text-sm">
          <p><strong>Factura:</strong> {sale.id}</p>
          <p><strong>Fecha:</strong> {formattedDate}</p>
        </div>

        <div className="mb-4">
          <div className="text-xs font-bold border-b border-gray-400 pb-2 mb-2 grid grid-cols-12 gap-1 uppercase">
            <div className="col-span-6">Descripción</div>
            <div className="col-span-2 text-center">Cant</div>
            <div className="col-span-4 text-right">Importe</div>
          </div>
          
          {sale.productos.map((item, index) => (
            <div key={index} className="text-sm grid grid-cols-12 gap-1 mb-2 items-start">
              <div className="col-span-6 leading-tight">{item.name}</div>
              <div className="col-span-2 text-center">{item.quantity}</div>
              <div className="col-span-4 text-right">${(item.price * item.quantity).toFixed(2)}</div>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-3 text-right text-lg font-bold mb-6">
          Total a Pagar: ${sale.total.toFixed(2)}
        </div>

        <div className="text-center text-sm text-gray-500 italic mt-8 border-t border-dashed border-gray-400 pt-4">
          ¡Gracias por su compra!<br />
          Vuelva pronto.
        </div>
      </div>
    </div>
  );
};

export default InvoiceModal;
