import React, { useContext, useMemo } from 'react';
import { POSContext } from '../context/POSContext';
import { DollarSign, AlertCircle, ShoppingBag, Flame, TrendingUp, Package } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const { sales } = useContext(POSContext);

  // --- MATEMÁTICAS Y KPI ---
  const now = new Date();
  const todayDay = now.getDate();
  const todayMonth = now.getMonth() + 1;
  const todayYear = now.getFullYear();

  // Ventas de Hoy
  const todaySales = sales.filter(s => 
    s.dia === todayDay && 
    s.mes === todayMonth && 
    s.año === todayYear
  );
  const todayTotal = todaySales.reduce((sum, sale) => sum + sale.total, 0);
  const todayCount = todaySales.length;

  // Ventas del Mes
  const monthSales = sales.filter(s => 
    s.mes === todayMonth && s.año === todayYear
  );
  const monthTotal = monthSales.reduce((sum, sale) => sum + sale.total, 0);

  // Productos Más Vendidos
  const topProducts = useMemo(() => {
    const itemMap = {};
    sales.forEach(sale => {
      sale.productos.forEach(item => {
        if (!itemMap[item.id]) {
          itemMap[item.id] = { name: item.name, quantity: 0, revenue: 0 };
        }
        itemMap[item.id].quantity += item.quantity;
        itemMap[item.id].revenue += (item.price * item.quantity);
      });
    });

    return Object.values(itemMap)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5); // Tomamos los mejores 5
  }, [sales]);

  // Datos para la Gráfica (Últimos 7 días)
  const chartData = useMemo(() => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateString = d.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric' });
      
      const dayStart = new Date(d.setHours(0,0,0,0));
      const dayEnd = new Date(d.setHours(23,59,59,999));

      const dailyRevenue = sales
        .filter(s => {
          return s.dia === d.getDate() && 
                 s.mes === (d.getMonth() + 1) && 
                 s.año === d.getFullYear();
        })
        .reduce((sum, s) => sum + s.total, 0);

      data.push({
        name: dateString,
        Ingresos: dailyRevenue
      });
    }
    return data;
  }, [sales]);

  // Transacciones recientes (últimas 5)
  const recentSales = [...sales].slice(0, 5);

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-text-main flex items-center gap-2">
          <TrendingUp className="text-primary" />
          Dashboard PRO
        </h2>
        <span className="text-sm font-semibold text-text-muted bg-surface px-3 py-1 rounded-full border border-border">
          Resumen Analítico
        </span>
      </div>
      
      {/* 1. Metric Cards (KPIs) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-xl bg-green-100 text-green-600 flex items-center justify-center shrink-0">
            <DollarSign size={28} />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-text-muted whitespace-nowrap">Ventas de Hoy</p>
            <p className="text-2xl font-black text-text-main truncate">RD$ {todayTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            <p className="text-xs text-green-600 font-medium mt-1">Gabinete Actual</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
            <AlertCircle size={28} />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-text-muted whitespace-nowrap">Ventas del Mes</p>
            <p className="text-2xl font-black text-text-main truncate">RD$ {monthTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            <p className="text-xs text-blue-600 font-medium mt-1">Acumulado Mensual</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-xl bg-orange-100 text-primary flex items-center justify-center shrink-0">
            <ShoppingBag size={28} />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-text-muted whitespace-nowrap">Transacciones de Hoy</p>
            <p className="text-2xl font-black text-text-main truncate">{todayCount}</p>
            <p className="text-xs text-primary font-medium mt-1">Órdenes Finalizadas</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* 2. Gráfica de Líneas (Ocupa 2/3 del espacio) */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border lg:col-span-2 flex flex-col h-[400px]">
          <h3 className="text-lg font-bold text-text-main mb-6 flex items-center gap-2">
            Ingresos de los Últimos 7 Días
          </h3>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }}
                  tickFormatter={(value) => `$${value}`}
                  dx={-10}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  itemStyle={{ color: '#F97316', fontWeight: 'bold' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="Ingresos" 
                  stroke="#F97316" 
                  strokeWidth={4} 
                  dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} 
                  activeDot={{ r: 6, strokeWidth: 0, fill: '#ea580c' }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Productos Más Vendidos (Ocupa 1/3 del espacio) */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border flex flex-col h-[400px]">
          <h3 className="text-lg font-bold text-text-main mb-6 flex items-center gap-2">
            <Flame className="text-red-500" />
            Top Productos 🔥
          </h3>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4">
            {topProducts.length > 0 ? (
              topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-surface/50 rounded-xl hover:bg-orange-50 transition-colors group border border-transparent hover:border-orange-100">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0
                      ${index === 0 ? 'bg-yellow-100 text-yellow-700' : 
                        index === 1 ? 'bg-gray-200 text-gray-700' : 
                        index === 2 ? 'bg-orange-100 text-orange-700' : 'bg-white text-text-muted border border-border'}
                    `}>
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-text-main truncate">{product.name}</p>
                      <p className="text-xs text-text-muted font-medium">{product.quantity} unidades</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-black text-primary">RD$ {product.revenue.toLocaleString()}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-text-muted opacity-60">
                <Package size={40} className="mb-2" />
                <p className="text-sm font-medium text-center">Aún no hay ventas suficientes para el ranking.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. Actividad Reciente */}
      <div className="bg-white rounded-2xl shadow-sm border border-border mt-8 overflow-hidden">
        <div className="px-6 py-5 border-b border-border flex justify-between items-center">
          <h3 className="text-lg font-bold text-text-main">
            Transacciones Recientes
          </h3>
        </div>
        
        {recentSales.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface text-text-muted text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">ID Transacción</th>
                  <th className="px-6 py-4 font-semibold">Fecha</th>
                  <th className="px-6 py-4 font-semibold">Artículos</th>
                  <th className="px-6 py-4 font-semibold text-right">Monto Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentSales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-surface/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-text-main">{sale.id}</td>
                    <td className="px-6 py-4 text-sm text-text-muted font-medium">
                      {sale.fecha} a las {sale.hora}
                    </td>
                    <td className="px-6 py-4 text-sm text-text-muted font-medium">
                      <span className="bg-surface-card border border-border px-2 py-1 rounded-md">
                        {sale.productos.length} {sale.productos.length === 1 ? 'artículo' : 'artículos'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-black text-primary text-right">
                      RD$ {sale.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-text-muted">
            <p>El libro de ventas histórico está vacío.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
