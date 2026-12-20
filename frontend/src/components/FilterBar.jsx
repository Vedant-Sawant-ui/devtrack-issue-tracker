import React from 'react';

/**
 * FilterBar — controlled filter bar.
 *
 * @param {{
 *   onStatusChange: (status: 'all' | 'open' | 'in-progress' | 'resolved') => void,
 *   activeStatus?: 'all' | 'open' | 'in-progress' | 'resolved'
 * }} props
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
            background: activeStatus === status ? '#eff6ff' : '#fff',
            color: activeStatus === status ? '#1d4ed8' : '#555',
            cursor: 'pointer',
            fontSize: '0.9rem',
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
