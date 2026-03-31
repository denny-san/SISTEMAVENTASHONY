import React, { createContext, useState, useEffect } from 'react';
import { initialProducts, initialClients } from '../data/initialData';
import { generateDailyReport } from '../utils/pdfGenerator';
import { exportSalesToExcel } from '../utils/excelGenerator';

export const POSContext = createContext();

export const POSProvider = ({ children }) => {
  // Initialize state from localStorage or use defaults
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('pos_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem('pos_clients');
    return saved ? JSON.parse(saved) : initialClients;
  });

  const [sales, setSales] = useState(() => {
    const saved = localStorage.getItem('ventas');
    return saved ? JSON.parse(saved) : [];
  });

  const [storeConfig, setStoreConfig] = useState(() => {
    const saved = localStorage.getItem('pos_store_config');
    return saved ? JSON.parse(saved) : {
      name: 'Mi Tienda',
      address: 'Dirección de la tienda',
      phone: '000-000-0000',
      logo: null
    };
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('pos_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('pos_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('pos_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('ventas', JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem('pos_store_config', JSON.stringify(storeConfig));
  }, [storeConfig]);

  useEffect(() => {
    localStorage.setItem('pos_cart', JSON.stringify(cart));
  }, [cart]);

  // Product Actions
  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now().toString() }]);
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updatedProduct } : p));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // Cart Actions
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) {
        alert("¡No hay suficiente stock!");
        return;
      }
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      if (product.stock > 0) {
        setCart([...cart, { ...product, quantity: 1 }]);
      } else {
        alert("Producto agotado");
      }
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id, change) => {
    setCart(prevCart => {
      const updatedCart = prevCart.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + change;
          
          // Check stock limit if increasing
          if (change > 0) {
            const product = products.find(p => p.id === id);
            if (product && newQuantity > product.stock) {
              alert("Límite de stock alcanzado");
              return item;
            }
          }
          
          return { ...item, quantity: newQuantity };
        }
        return item;
      });

      // Filter out items with quantity 0 or less
      return updatedCart.filter(item => item.quantity > 0);
    });
  };

  const clearCart = () => setCart([]);

  // Checkout Action
  const checkout = () => {
    if (cart.length === 0) return;

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const now = new Date();
    
    // Create sale object according to requirements
    const newSale = {
      id: Date.now(),
      fecha: now.toLocaleDateString('es-ES'), // Format: DD/MM/YYYY
      hora: now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      año: now.getFullYear(),
      mes: now.getMonth() + 1,
      dia: now.getDate(),
      productos: cart,
      total: total
    };

    // Update stock in products
    let outOfStockAlerts = [];

    const updatedProducts = products.map(product => {
      const cartItem = cart.find(item => item.id === product.id);
      if (cartItem) {
        const newStock = product.stock - cartItem.quantity;
        if (newStock <= 0) {
          outOfStockAlerts.push(product.name);
        }
        return { ...product, stock: newStock };
      }
      return product;
    });

    setProducts(updatedProducts);
    setSales([newSale, ...sales]);
    clearCart();

    if (outOfStockAlerts.length > 0) {
      setTimeout(() => {
        alert("⚠️ Producto agotado:\n- " + outOfStockAlerts.join('\n- '));
      }, 500);
    }

    return newSale;
  };

  // Client Actions
  const addClient = (client) => {
    setClients([...clients, { ...client, id: 'C-' + Date.now() }]);
  };

  // Store Config Actions
  const updateStoreConfig = (newConfig) => {
    setStoreConfig({ ...storeConfig, ...newConfig });
  };

  // Close Day Action
  const closeDay = () => {
    const today = new Date().toLocaleDateString('es-ES');
    const todaySales = sales.filter(s => s.fecha === today);
    
    if (todaySales.length === 0) {
      return false;
    }

    generateDailyReport(todaySales, storeConfig);

    const remainingSales = sales.filter(s => s.fecha !== today);
    setSales(remainingSales);
    setCart([]);
    
    return true;
  };

  // Export Today's Sales to Excel Action
  const exportTodaySales = () => {
    const today = new Date().toLocaleDateString('es-ES');
    const todaySales = sales.filter(s => s.fecha === today);
    
    if (todaySales.length === 0) {
      alert("No hay ventas hoy.");
      return;
    }

    exportSalesToExcel(todaySales);
  };

  // Reset System Action
  const resetSystem = () => {
    if (window.confirm("¿Seguro que deseas borrar TODOS los datos del sistema? Esta acción no se puede deshacer.")) {
      // Clear States
      setProducts([]);
      setClients([]);
      setSales([]);
      setCart([]);
      
      // Clear LocalStorage explicitly to ensure it doesn't fall back to initialData
      localStorage.setItem('pos_products', JSON.stringify([]));
      localStorage.setItem('pos_clients', JSON.stringify([]));
      localStorage.setItem('ventas', JSON.stringify([]));
      localStorage.setItem('pos_cart', JSON.stringify([]));
      
      alert("Sistema reiniciado correctamente. Ahora el sistema está vacío y listo para un nuevo cliente.");
      return true;
    }
    return false;
  };

  // Reset Only Clients
  const resetClients = () => {
    if (window.confirm("¿Seguro que deseas borrar TODOS los clientes? Esta acción no se puede deshacer.")) {
      setClients([]);
      localStorage.setItem('pos_clients', JSON.stringify([]));
      alert("Clientes eliminados correctamente.");
      return true;
    }
    return false;
  };

  return (
    <POSContext.Provider value={{
      products,
      clients,
      sales,
      cart,
      storeConfig,
      addProduct,
      updateProduct,
      deleteProduct,
      setCart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      checkout,
      addClient,
      updateStoreConfig,
      closeDay,
      resetSystem,
      exportTodaySales,
      resetClients
    }}>
      {children}
    </POSContext.Provider>
  );
};
