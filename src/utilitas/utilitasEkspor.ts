import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const exportToSQL = (data: any[], filename: string) => {
  if (!data || data.length === 0) {
    alert("Data kosong, tidak dapat export ke SQL.");
    return;
  }

  // Determine Table Name based on filename
  const tableName = filename.replace(/[^a-zA-Z0-9_]/g, '_').toLowerCase();
  const tableTitle = tableName.toUpperCase();

  // Find all unique keys
  const keysSet = new Set<string>();
  data.forEach(item => {
    Object.keys(item).forEach(k => keysSet.add(k));
  });
  let allKeys = Array.from(keysSet);

  // Identifikasi primary key
  const pkCandidate = allKeys.find(k => {
    const lowerK = k.toLowerCase();
    return lowerK === 'id' || lowerK.includes('nis') || lowerK.includes('nip') || lowerK.includes('kode_mapel') || lowerK.includes('kode');
  });
  const primaryKey = pkCandidate || allKeys[0];

  // Pastikan primaryKey di urutan pertama
  allKeys = [primaryKey, ...allKeys.filter(k => k !== primaryKey)];

  // Mapping tipe data dinamis
  const types: Record<string, string> = {};
  allKeys.forEach(key => {
    let isNumber = true;
    let maxStrLen = 0;

    data.forEach(item => {
      const val = item[key];
      if (val !== undefined && val !== null && val !== '') {
        if (typeof val === 'number') {
           // still number
        } else if (typeof val === 'string') {
          if (isNaN(Number(val))) {
            isNumber = false;
          }
          if (val.length > maxStrLen) maxStrLen = val.length;
        } else {
          isNumber = false;
          const str = String(val);
          if (str.length > maxStrLen) maxStrLen = str.length;
        }
      }
    });

    if (key === primaryKey) {
       types[key] = "VARCHAR(50)";
    } else if (isNumber) {
      types[key] = "INT";
    } else if (maxStrLen > 255) {
      types[key] = "TEXT";
    } else {
      types[key] = "VARCHAR(255)";
    }
  });

  // Construct SQL Query
  let sql = `-- =========================================================================\n`;
  sql += `-- TABEL: ${tableTitle}\n`;
  sql += `-- =========================================================================\n`;
  sql += `DROP TABLE IF EXISTS ${tableName};\n`;
  sql += `CREATE TABLE ${tableName} (\n`;

  const colDefs = allKeys.map(key => {
    let def = `${key} ${types[key]}`;
    if (key === primaryKey) {
      def += " PRIMARY KEY";
    }
    return def;
  });

  sql += colDefs.join(',\n') + '\n);\n';

  // Construct INSERT statements
  const columnsStr = allKeys.map(k => `"${k}"`).join(', ');
  
  data.forEach(item => {
    const valuesStr = allKeys.map(key => {
      let val = item[key];
      if (val === null || val === undefined) return 'NULL';
      
      const strVal = String(val);
      if (strVal.trim() === '') return "''";
      
      // Escape single quotes: O'Brien -> O''Brien
      const escaped = strVal.replace(/'/g, "''");
      return `'${escaped}'`;
    }).join(', ');
    
    sql += `INSERT INTO ${tableName} (${columnsStr}) VALUES (${valuesStr});\n`;
  });

  // Download Blob
  const blob = new Blob([sql], { type: 'application/sql;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.sql`;
  link.click();
  URL.revokeObjectURL(url);
};

export const exportToJSON = (data: any[], filename: string) => {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.json`;
  link.click();
  URL.revokeObjectURL(url);
};

export const exportToCSV = (data: any[], filename: string, columns: { header: string, key: string }[]) => {
  const headers = columns.map(c => c.header).join(',');
  const rows = data.map(item => columns.map(c => `"${String(item[c.key] || '').replace(/"/g, '""')}"`).join(','));
  const csvContent = [headers, ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

export const exportToTXT = (data: any[], filename: string, columns: { header: string, key: string }[]) => {
  const headers = columns.map(c => c.header).join('\t');
  const rows = data.map(item => columns.map(c => String(item[c.key] || '')).join('\t'));
  const txtContent = [headers, ...rows].join('\n');
  const blob = new Blob([txtContent], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.txt`;
  link.click();
  URL.revokeObjectURL(url);
};

export const exportToDOC = (data: any[], filename: string, columns: { header: string, key: string }[]) => {
  const headerHtml = columns.map(c => `<th>${c.header}</th>`).join('');
  const rowsHtml = data.map(item => {
    const tds = columns.map(c => `<td>${item[c.key] || ''}</td>`).join('');
    return `<tr>${tds}</tr>`;
  }).join('');
  
  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
    <head><meta charset="utf-8"><title>${filename}</title></head>
    <body>
      <h2>${filename}</h2>
      <table border="1" style="border-collapse: collapse; width: 100%;">
        <thead><tr>${headerHtml}</tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </body>
    </html>
  `;
  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.doc`;
  link.click();
  URL.revokeObjectURL(url);
};

export const exportToPDF = (data: any[], filename: string, columns: { header: string, key: string }[], title: string = "Data Export") => {
  const doc = new jsPDF();
  const headers = columns.map(c => c.header);
  const rows = data.map(item => columns.map(c => item[c.key] || ''));
  
  doc.setFontSize(14);
  doc.text(title, 14, 15);
  
  autoTable(doc, {
    startY: 20,
    head: [headers],
    body: rows,
    theme: 'grid',
    styles: { fontSize: 8, font: 'helvetica' },
    headStyles: { fillColor: [16, 185, 129] } // emerald-500
  });
  
  doc.save(`${filename}.pdf`);
};
