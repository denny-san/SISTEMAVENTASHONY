import * as XLSX from 'xlsx';

/**
 * Exports a list of sales to an Excel file.
 * @param {Array} todaySales - Array of sale objects.
 */
export const exportSalesToExcel = (todaySales) => {
  if (!todaySales || todaySales.length === 0) {
    alert("No hay ventas hoy para exportar.");
    return;
  }

  // 1. Format the data for the rows
  const rows = [];
  let grandTotal = 0;

  todaySales.forEach(sale => {
    grandTotal += sale.total;
    
    sale.productos.forEach(item => {
      rows.push({
        'Fecha': sale.fecha,
        'Hora': sale.hora,
        'Producto': item.name,
        'Cantidad': item.quantity,
        'Precio': item.price,
        'Total': item.price * item.quantity
      });
    });
  });

  // 2. Add an empty row for separation
  rows.push({});

  // 3. Add the Final Total row
  rows.push({
    'Fecha': 'TOTAL GENERAL',
    'Hora': '',
    'Producto': '',
    'Cantidad': '',
    'Precio': '',
    'Total': grandTotal
  });

  // 4. Create worksheet and workbook
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Ventas de Hoy");

  // 5. Stylize (Optional but helpful: setting some column widths)
  const COL_WIDTHS = [
    { wch: 15 }, // Fecha
    { wch: 12 }, // Hora
    { wch: 40 }, // Producto
    { wch: 10 }, // Cantidad
    { wch: 15 }, // Precio
    { wch: 15 }  // Total
  ];
  worksheet['!cols'] = COL_WIDTHS;

  // 6. Automatically generate and download the file
  XLSX.writeFile(workbook, "ventas_hoy.xlsx");
};
