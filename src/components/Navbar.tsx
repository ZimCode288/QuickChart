import React from 'react';
import { BarChart2 } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav style={{
      height: '64px',
      borderBottom: '1px solid var(--border-subtle)',
      backgroundColor: 'var(--bg-surface)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 1.5rem',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          backgroundColor: 'var(--color-blue-600)',
          color: 'white',
          padding: '0.5rem',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <BarChart2 size={20} />
        </div>
        <span style={{ fontWeight: 600, fontSize: '1.25rem', letterSpacing: '-0.025em' }}>
          QuickChart
        </span>
      </div>
    </nav>
  );
};
