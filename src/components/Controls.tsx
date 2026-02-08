import React from 'react';
import { BarChart, LineChart, PieChart, ChevronDown } from 'lucide-react';

interface ControlsProps {
  headers: string[];
  xAxis: string;
  yAxis: string[];
  chartType: 'bar' | 'line' | 'pie';
  onXAxisChange: (val: string) => void;
  onYAxisToggle: (val: string) => void;
  onChartTypeChange: (val: 'bar' | 'line' | 'pie') => void;
}

export const Controls: React.FC<ControlsProps> = ({
  headers,
  xAxis,
  yAxis,
  chartType,
  onXAxisChange,
  onYAxisToggle,
  onChartTypeChange
}) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      padding: '1.5rem',
      backgroundColor: 'var(--bg-surface)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      height: 'fit-content'
    }}>
      <div>
        <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
          Chart Type
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem' }}>
          {[
            { id: 'bar', icon: BarChart, label: 'Bar' },
            { id: 'line', icon: LineChart, label: 'Line' },
            { id: 'pie', icon: PieChart, label: 'Pie' }
          ].map((type) => (
            <button
              key={type.id}
              onClick={() => onChartTypeChange(type.id as any)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.25rem',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                border: `1px solid ${chartType === type.id ? 'var(--color-blue-500)' : 'var(--border-subtle)'}`,
                backgroundColor: chartType === type.id ? 'var(--color-blue-50)' : 'transparent',
                color: chartType === type.id ? 'var(--color-blue-600)' : 'var(--text-secondary)',
                transition: 'var(--transition-fast)'
              }}
            >
              <type.icon size={20} />
              <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>{type.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
          X Axis (Labels)
        </label>
        <div style={{ position: 'relative' }}>
          <select
            value={xAxis}
            onChange={(e) => onXAxisChange(e.target.value)}
            style={{
              width: '100%',
              padding: '0.625rem 1rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
              backgroundColor: 'white',
              appearance: 'none',
              fontSize: '0.875rem'
            }}
          >
            {headers.map(h => <option key={h} value={h}>{h}</option>)}
          </select>
          <ChevronDown size={16} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-secondary)' }} />
        </div>
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
          Y Axis (Data Series)
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {headers.map(h => (
            <button
              key={h}
              onClick={() => onYAxisToggle(h)}
              style={{
                padding: '0.375rem 0.75rem',
                borderRadius: '2rem',
                fontSize: '0.75rem',
                fontWeight: 500,
                border: `1px solid ${yAxis.includes(h) ? 'var(--color-blue-500)' : 'var(--border-subtle)'}`,
                backgroundColor: yAxis.includes(h) ? 'var(--color-blue-600)' : 'transparent',
                color: yAxis.includes(h) ? 'white' : 'var(--text-secondary)',
                transition: 'var(--transition-fast)'
              }}
            >
              {h}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
