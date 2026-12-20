import React from 'react';

/**
 * IssueList — list of issues with per-row actions.
 *
 * @param {{
 *   issues: Array<{ _id: string, title: string, status: string, priority: string, tag: string }>,
 *   onStatusChange: (id: string, status: string) => void,
 *   onEdit: (id: string) => void,
 *   onDelete: (id: string) => void
 * }} props
 */
const IssueList = ({ issues, onStatusChange, onEdit, onDelete }) => {
  const hasIssues = issues.length > 0;
  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1rem' }}>
      <h2>Issues</h2>
      {!hasIssues ? (
        <p style={{ textAlign: 'center', color: '#888', fontStyle: 'italic' }}>
          No issues yet — add one above!
        </p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {issues.map((issue) => (
            <li
              key={issue._id}
              style={{
                border: '1px solid #dee2e6',
                borderRadius: '8px',
                padding: '1rem',
                marginBottom: '0.75rem',
                background: '#fff',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div style={{ flex: 1 }}>
                <strong>{issue.title}</strong>
                <div style={{ fontSize: '0.85rem', color: '#777', marginTop: '0.25rem' }}>
                  {issue.status} · {issue.priority} · {issue.tag}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <select
                  value={issue.status}
                  style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    border: '1px solid #ccc',
                    fontSize: '0.85rem',
                  }}
                  onChange={(e) => onStatusChange(issue._id, e.target.value)}
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
                <button
                  type="button"
                  onClick={() => onEdit(issue._id)}
                  style={{
                    padding: '0.25rem 0.75rem',
                    border: '1px solid #6c757d',
                    borderRadius: '4px',
                    background: '#f8f9fa',
                    color: '#6c757d',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    marginLeft: '0.25rem',
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(issue._id)}
                  style={{
                    padding: '0.25rem 0.75rem',
                    border: '1px solid #dc3545',
                    borderRadius: '4px',
                    background: '#fff',
                    color: '#dc3545',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default IssueList;