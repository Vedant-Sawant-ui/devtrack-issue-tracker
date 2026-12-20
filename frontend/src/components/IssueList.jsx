import React from 'react';

/**
 * IssueList — simple list of issues.
 *
 * Props:
 *  - issues: Issue[]
 *  - onStatusChange: (id: string, newStatus: string) => void
 */
const IssueList = ({ issues, onStatusChange }) => {
  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1rem' }}>
      <h2>Issues</h2>
      {issues.length === 0 ? (
        <p>No issues found.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {issues.map((issue) => (
            <li
              key={issue._id || issue.id}
              style={{
                border: '1px solid #dee2e6',
                borderRadius: '8px',
                padding: '1rem',
                marginBottom: '0.75rem',
                background: '#fff',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong>{issue.title}</strong>
                  <div style={{ fontSize: 0.85, color: '#777' }}>
                    {issue.status} · {issue.priority} · {issue.tag}
                  </div>
                </div>
                <select
                  value={issue.status}
                  onChange={(e) => onStatusChange(issue._id || issue.id, e.target.value)}
                  style={{ padding: '0.25rem 0.5rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: 0.85 }}
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default IssueList;