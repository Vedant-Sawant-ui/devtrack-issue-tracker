import React from 'react';

/**
 * FilterBar — simple filter controls (All / Open / In Progress / Resolved).
 *
 * Props:
 *  - issues: Issue[] (array of issue objects)
 */
const FilterBar = ({ issues }) => {
  const statuses = ['all', 'open', 'in-progress', 'resolved'];
  return (
    <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
      {statuses.map((status) => (
        <button
          key={status}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            border: status === 'all' ? '2px solid #3b82f6' : '1px solid #dee2e6',
            background: status === 'all' ? '#eff6ff' : '#fff',
            color: status === 'all' ? '#1d4ed8' : '#555',
            cursor: 'pointer',
            fontSize: 0.9,
          }}
          onClick={() => console.log(`Filter to ${status}`)}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
