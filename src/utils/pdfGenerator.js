import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const generateDailyReport = (todaySales, storeConfig) => {
  // 1. Create a new PDF document
  const doc = new jsPDF();
  
  // 2. Set basic Document Info
  const dateObj = new Date();
  const dateStr = dateObj.toLocaleDateString();
  const timeStr = dateObj.toLocaleTimeString();

  // Typography Settings
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);

  // Business Name
  const businessName = storeConfig?.name || 'Mi Tienda POS';
  doc.text(businessName, 105, 20, { align: "center" });

  // Report Title
  doc.setFontSize(14);
  doc.setFont("helvetica", "normal");
  doc.text("Reporte de Ventas del Día", 105, 30, { align: "center" });
  
  // Date and Time
  doc.setFontSize(10);
  doc.text(`Fecha: ${dateStr} - Hora de cierre: ${timeStr}`, 105, 38, { align: "center" });

  // 3. Process and Aggregate Sales Data
  // We need to group items by ID/Name to show total quantity sold per product today
  const aggregatedItems = {};
  let dailyTotal = 0;

  todaySales.forEach(sale => {
    dailyTotal += sale.total;
    sale.productos.forEach(item => {
      if (aggregatedItems[item.id]) {
        aggregatedItems[item.id].quantity += item.quantity;
        aggregatedItems[item.id].total += (item.price * item.quantity);
      } else {
        aggregatedItems[item.id] = {
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          total: (item.price * item.quantity)
        };
      }
    });
  });

  // Convert object into an array for the table
  const tableData = Object.values(aggregatedItems).map(item => [
    item.name,
    item.quantity.toString(),
    `RD$ ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
    `RD$ ${item.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}`
  ]);

  // 4. Generate Table
  doc.autoTable({
    startY: 45,
    head: [['Producto', 'Cantidad', 'Precio Unitario', 'Total']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [249, 115, 22] }, // Tailwind Orange 500
    styles: { fontSize: 10 },
    columnStyles: {
      0: { cellWidth: 80 },
      1: { halign: 'center' },
      2: { halign: 'right' },
      3: { halign: 'right' }
    }
  });

  // 5. Add Grand Total at the bottom
  const finalY = doc.lastAutoTable.finalY || 45;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text(`Total del Día: RD$ ${dailyTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, 195, finalY + 15, { align: "right" });

  // 6. Save the PDF
  doc.save(`Reporte_Ventas_${dateStr.replace(/\//g, '-')}.pdf`);
};
