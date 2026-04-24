export const parseCSV = (text: string, columnsMapping: {header: string, key: string}[]): any[] => {
  const result: any[] = [];
  const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(h => h.trim().replace(/^"/, '').replace(/"$/, ''));
  
  // Find which key goes with which index
  const keyMap = headers.map(header => {
    const col = columnsMapping.find(c => c.header === header);
    return col ? col.key : header; 
  });

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    const vals: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let j = 0; j < line.length; j++) {
      const char = line[j];
      if (char === '"' && line[j+1] === '"') {
        current += '"';
        j++;
      } else if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        vals.push(current);
        current = '';
      } else {
        current += char;
      }
    }
    vals.push(current);

    const rowObj: any = {};
    vals.forEach((val, index) => {
      const key = keyMap[index] || `col_${index}`;
      rowObj[key] = val;
    });
    
    // Auto generate id if missing
    if (!rowObj.id) {
       rowObj.id = Math.random().toString(36).substring(7);
    }
    result.push(rowObj);
  }
  return result;
};

export const parseJSON = (text: string): any[] => {
  try {
    const data = JSON.parse(text);
    if (Array.isArray(data)) {
      return data.map(item => ({
        ...item,
        id: item.id || Math.random().toString(36).substring(7)
      }));
    }
    return [];
  } catch (e) {
    throw new Error('Invalid JSON format');
  }
};

export const parseSQL = (text: string): any[] => {
  const result: any[] = [];
  const insertRegex = /INSERT INTO .*? \((.*?)\) VALUES \((.*?)\);/gs;
  
  let match;
  while ((match = insertRegex.exec(text)) !== null) {
    const columnsString = match[1];
    const valuesString = match[2];
    
    const columns = columnsString.split(',').map(c => c.trim().replace(/^["`']/, '').replace(/["`']$/, ''));
    
    const vals: string[] = [];
    let currentVal = '';
    let inQuotes = false;
    for (let i = 0; i < valuesString.length; i++) {
      const char = valuesString[i];
      if (char === "'" && valuesString[i+1] === "'") { // escaped quote
        currentVal += "'";
        i++;
      } else if (char === "'") {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        vals.push(currentVal.trim());
        currentVal = '';
      } else {
        currentVal += char;
      }
    }
    vals.push(currentVal.trim());

    const rowObj: any = {};
    columns.forEach((col, index) => {
      let val = vals[index];
      if (val === 'NULL') {
        rowObj[col] = null;
      } else {
        rowObj[col] = val;
      }
    });

    if (!rowObj.id) {
      rowObj.id = Math.random().toString(36).substring(7);
    }
    result.push(rowObj);
  }
  return result;
};
