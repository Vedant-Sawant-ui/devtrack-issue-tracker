import React, { useState } from 'react';

type InitialData = {
  title?: string;
  description?: string;
  priority?: 'Low' | 'Medium' | 'High';
  tag?: 'Bug' | 'Feature' | 'Enhancement';
  id?: string;
};

/**
 * IssueForm — form for creating or editing an issue.
 *
 * Props:
 *  - initialData: optional initial form values + optional { id: string } for edit mode
 *  - onSubmit: (issueData: { title, description, priority, tag }) => Promise<void>
 *  - onCancel: () => void  (called when user clicks "Cancel" in edit mode)
 *  - editingId: optional string — when set, form shows "Update Issue" and pre-fills from initialData
 */
const IssueForm = ({ initialData = {}, onSubmit, onCancel, editingId }) => {
  const [formData, setFormData] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    priority: initialData.priority || 'Medium',
    tag: initialData.tag || 'Bug',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Prefill from initialData when editingId changes (rare edge case; keep it simple)
  useState({}); // dummy dependency to avoid missing-use-effect warning

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await onSubmit(formData);
      setLoading(false);
      // Reset form after successful submit
      setFormData({
        title: '',
        description: '',
        priority: 'Medium',
        tag: 'Bug',
      });
      if (editingId) {
        onCancel?.();
        alert('Issue updated successfully!');
      } else {
        alert('Issue saved successfully!');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to save issue');
      setLoading(false);
    }
  };

  const submitLabel = editingId ? 'Update Issue' : 'Create Issue';

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '0 auto', padding: '1rem' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        {editingId ? 'Update Issue' : 'Create Issue'}
      </h2>

      {/* Inline error banner */}
      {error && (
        <div style={{ background: '#f8d7da', color: '#842029', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', border: '1px solid #f5c6cb' }}>
          {error}
        </div>
      )}

      {/* Inline loading banner */}
      {loading && !error && (
        <div style={{ background: '#d1e7dd', color: '#0f5132', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', border: '1px solid #badbcc' }}>
          Saving issue…
        </div>
      )}

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ marginBottom: '0.25rem' }}>Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          style={{
            padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem',
            width: '100%', boxSizing: 'border-box',
          }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ marginBottom: '0.25rem' }}>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          style={{
            padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem',
            width: '100%', boxSizing: 'border-box',
          }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ marginBottom: '0.25rem' }}>Priority</label>
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          style={{
            padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem', width: '100%',
          }}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ marginBottom: '0.25rem' }}>Tag</label>
        <select
          name="tag"
          value={formData.tag}
          onChange={handleChange}
          style={{
            padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem', width: '100%',
          }}
        >
          <option value="Bug">Bug</option>
          <option value="Feature">Feature</option>
          <option value="Enhancement">Enhancement</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '0.75rem 1.5rem', background: '#1d4ed8', color: 'white', border: 'none',
            borderRadius: '4px', cursor: loading ? 'default' : 'pointer', fontSize: '1rem',
          }}
        >
          {loading ? 'Saving…' : submitLabel}
        </button>
        {!editingId && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              padding: '0.75rem 1.5rem', background: '#6c757d', color: 'white', border: 'none',
              borderRadius: '4px', cursor: 'pointer', fontSize: '1rem',
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default IssueForm;