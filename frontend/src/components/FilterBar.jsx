import React from 'react';

/**
 * FilterBar — controlled filter bar.
 *
 * Props:
 *  - onStatusChange: (status: 'all' | 'open' | 'in-progress' | 'resolved') => void
 *  - activeStatus: the currently active filter status
 */
const FilterBar = ({ onStatusChange, activeStatus = 'all' }) => {
  const statuses = ['all', 'open', 'in-progress', 'resolved'];
  return (
    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
      {statuses.map((status) => (
        <button
          key={status}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            border: activeStatus === status ? '2px solid #1d4ed8' : '1px solid #dee2e6',
            background: activeStatus === status ? '#effective6ff' : '#fff',
            color: activeStatus === status ? '#1d4ed8' : '#555',
            cursor: 'pointer',
            fontSize: 0.9,
          }}
          onClick={() => onStatusChange(status)}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
