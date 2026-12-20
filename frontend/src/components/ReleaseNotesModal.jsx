import React from 'react';

/**
 * ReleaseNotesModal — modal dialog to view release notes.
 *
 * Props:
 *  - open: boolean
 *  - onClose: () => void
 *  - releaseNotes: string[] (array of note strings)
 */
const ReleaseNotesModal = ({ open, onClose, releaseNotes = [] }) => {
  if (!open) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: '8px',
          padding: '2rem',
          maxWidth: '500px',
          width: '90%',
          maxHeight: '80vh',
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2>Release Notes</h2>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: '#888' }}
          >
            &times;
          </button>
        </div>
        {releaseNotes.length > 0 ? (
          <ul>
            {releaseNotes.map((note, i) => (
              <li key={i} style={{ marginBottom: '0.5rem' }}>{note}</li>
            ))}
          </ul>
        ) : (
          <p>No release notes available.</p>
        )}
      </div>
    </div>
  );
};

export default ReleaseNotesModal;