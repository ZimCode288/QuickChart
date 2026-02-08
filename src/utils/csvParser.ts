import Papa from 'papaparse';

export interface CSVData {
  headers: string[];
  rows: any[];
  types: Record<string, 'number' | 'string' | 'date'>;
}

export const parseCSV = (file: File): Promise<CSVData> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        const headers = results.meta.fields || [];
        const rows = results.data;
        const types: Record<string, 'number' | 'string' | 'date'> = {};

        if (rows.length > 0) {
          headers.forEach((header) => {
            const firstRow = rows[0] as any;
            const val = firstRow[header];
            if (typeof val === 'number') {
              types[header] = 'number';
            } else if (val instanceof Date) {
              types[header] = 'date';
            } else if (typeof val === 'string' && !isNaN(Date.parse(val)) && isNaN(Number(val))) {
              types[header] = 'date';
            } else {
              types[header] = 'string';
            }
          });
        }

        resolve({ headers, rows, types });
      },
      error: (error: Error) => {
        reject(error);
      },
    });
  });
};

export const suggestChartType = (data: CSVData): 'bar' | 'line' | 'pie' => {
  const numericColumns = data.headers.filter(h => data.types[h] === 'number');
  const dateColumns = data.headers.filter(h => data.types[h] === 'date');
  
  if (dateColumns.length > 0 && numericColumns.length > 0) {
    return 'line';
  }
  
  if (numericColumns.length === 1 && data.rows.length <= 10) {
    return 'pie';
  }
  
  return 'bar';
};
