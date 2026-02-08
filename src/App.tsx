import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { UploadZone } from './components/UploadZone';
import { ChartContainer } from './components/ChartContainer';
import { Controls } from './components/Controls';
import { parseCSV, suggestChartType, type CSVData } from './utils/csvParser';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Trash2, Database } from 'lucide-react';
import './styles/globals.css';
import './styles/App.css';

const App: React.FC = () => {
  const [data, setData] = useState<CSVData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  // Chart settings
  const [chartType, setChartType] = useState<'bar' | 'line' | 'pie'>('bar');
  const [xAxis, setXAxis] = useState<string>('');
  const [yAxis, setYAxis] = useState<string[]>([]);

  const handleFileUpload = async (file: File) => {
    setLoading(true);
    setError(null);
    try {
      const result = await parseCSV(file);
      if (result.headers.length < 2) {
        throw new Error('CSV must have at least two columns.');
      }
      
      setData(result);
      setFileName(file.name);
      
      // Default settings
      const suggested = suggestChartType(result);
      setChartType(suggested);
      setXAxis(result.headers[0]);
      
      // Select first numeric column as Y axis
      const numericCols = result.headers.filter(h => result.types[h] === 'number');
      if (numericCols.length > 0) {
        setYAxis([numericCols[0]]);
      } else {
        setYAxis([result.headers[1]]);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to parse CSV');
    } finally {
      setLoading(false);
    }
  };

  const toggleYAxis = (col: string) => {
    setYAxis(prev => 
      prev.includes(col) 
        ? prev.filter(item => item !== col) 
        : [...prev, col]
    );
  };

  const clearData = () => {
    setData(null);
    setFileName(null);
    setYAxis([]);
    setXAxis('');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      <main className="container" style={{ flex: 1, padding: '2rem 1.5rem' }}>
        <AnimatePresence mode="wait">
          {!data ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                  <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1rem', letterSpacing: '-0.04em' }}>
                    Visualize your data in seconds.
                  </h1>
                  <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                    Upload a CSV file and watch QuickChart automatically generate beautiful, interactive visualizations for you.
                  </p>
                </div>
                
                <UploadZone onFileUpload={handleFileUpload} isLoading={loading} />
                
                {error && (
                  <div style={{ 
                    marginTop: '1.5rem', 
                    padding: '1rem', 
                    backgroundColor: '#FEF2F2', 
                    border: '1px solid #FCA5A5', 
                    borderRadius: 'var(--radius-md)',
                    color: '#991B1B',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <AlertCircle size={20} />
                    <span>{error}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="dashboard-grid"
            >
              {/* Sidebar */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="card sidebar-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
                    <Database size={18} style={{ color: 'var(--color-blue-600)', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {fileName}
                    </span>
                  </div>
                  <button 
                    onClick={clearData}
                    className="icon-button"
                    title="Remove dataset"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <Controls
                  headers={data.headers}
                  xAxis={xAxis}
                  yAxis={yAxis}
                  chartType={chartType}
                  onXAxisChange={setXAxis}
                  onYAxisToggle={toggleYAxis}
                  onChartTypeChange={setChartType}
                />
              </div>

              {/* Main Content */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <ChartContainer
                  data={data}
                  chartType={chartType}
                  xAxis={xAxis}
                  yAxis={yAxis}
                />
                
                {/* Data Preview */}
                <div className="card data-table-container">
                  <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border-subtle)', backgroundColor: 'var(--color-slate-50)' }}>
                    <h3 style={{ fontSize: '0.875rem', fontWeight: 600 }}>Data Preview</h3>
                  </div>
                  <div style={{ overflowX: 'auto', maxHeight: '300px' }}>
                    <table className="data-table">
                      <thead>
                        <tr>
                          {data.headers.map(h => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {data.rows.slice(0, 10).map((row, i) => (
                          <tr key={i}>
                            {data.headers.map(h => (
                              <td key={h}>{String(row[h])}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {data.rows.length > 10 && (
                    <div style={{ padding: '0.75rem 1.5rem', textAlign: 'center', borderTop: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                      Showing 10 of {data.rows.length} rows
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer style={{ padding: '2rem', textAlign: 'center', borderTop: '1px solid var(--border-subtle)', backgroundColor: 'white' }}>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          © 2026 QuickChart • Built for data lovers
        </p>
      </footer>
    </div>
  );
};

export default App;
