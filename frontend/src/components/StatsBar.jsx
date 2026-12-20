import React from 'react';

/**
 * StatsBar — tiny dashboard widget showing aggregate counts.
 * Receives counts from a parent and renders them as a responsive grid.
 *
 * @param {{
 *   totalIssues: number,
 *   openIssues: number,
 *   inProgressIssues: number,
 *   resolvedIssues: number
 * }} props
 */
const StatsBar = ({ totalIssues, openIssues, inProgressIssues, resolvedIssues }) => {
  const hasIssues = totalIssues > 0;
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
        gap: '1rem',
        padding: '1rem',
        background: '#fafafa',
        borderRadius: '8px',
      }}
    >
      {hasIssues ? (
        <>
          <div style={{ textAlign: 'center', color: '#555' }}>
            <div style={{ fontSize: '2.2rem', fontWeight: 600, marginBottom: 4 }}>
              {totalIssues}
            </div>
            <div>Total Issues</div>
          </div>
          <div style={{ textAlign: 'center', color: '#555' }}>
            <div style={{ fontSize: '2.2rem', fontWeight: 600, marginBottom: 4, color: '#28a745' }}>
              {openIssues}
            </div>
            <div>Open</div>
          </div>
          <div style={{ textAlign: 'center', color: '#555' }}>
            <div style={{ fontSize: '2.2rem', fontWeight: 600, marginBottom: 4, color: '#ffc107' }}>
              {inProgressIssues}
            </div>
            <div>In Progress</div>
          </div>
          <div style={{ textAlign: 'center', color: '#555' }}>
            <div style={{ fontSize: '2.2rem', fontWeight: 600, marginBottom: 4, color: '#17a2b8' }}>
              {resolvedIssues}
            </div>
            <div>Resolved</div>
          </div>
        </>
      ) : (
        <div style={{ textAlign: 'center', color: '#888', fontSize: '0.9rem', padding: '2rem' }}>
          <span style={{ fontStyle: 'italic' }}>No issues yet — add one above!</span>
        </div>
      )}
    </div>
  );
};

export default StatsBar;
