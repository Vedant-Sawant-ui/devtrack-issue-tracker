import React, { useState } from 'react';

/**
 * @param {{
 *   initialData?: { title?: string, description?: string, priority?: 'Low' | 'Medium' | 'High', tag?: 'Bug' | 'Feature' | 'Enhancement' },
 *   onSubmit: (data: { title: string, description: string, priority: 'Low' | 'Medium' | 'High', tag: 'Bug' | 'Feature' | 'Enhancement' }) => Promise<void>,
 *   onCancel?: () => void,
 *   editingId: string | null
 * }} props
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title.trim()) {
      setError('Issue title is required');
      return;
    }

    setLoading(true);

    try {
      await onSubmit(formData);
      setFormData({ title: '', description: '', priority: 'Medium', tag: 'Bug' });
      if (editingId) onCancel?.();
    } catch (err) {
      setError(err?.message || 'Failed to save issue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '0 auto', padding: '1rem' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        {editingId ? 'Update Issue' : 'Create Issue'}
      </h2>

      {error && (
        <div style={{ background: '#f8d7da', color: '#842029', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem' }}>
          {error}
        </div>
      )}

      <div style={{ marginBottom: '1rem' }}>
        <label>Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          maxLength={120}
          onChange={handleChange}
          required
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', width: '100%' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', width: '100%' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>Priority</label>
        <select name="priority" value={formData.priority} onChange={handleChange} style={{ padding: '0.5rem', width: '100%' }}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>Tag</label>
        <select name="tag" value={formData.tag} onChange={handleChange} style={{ padding: '0.5rem', width: '100%' }}>
          <option value="Bug">Bug</option>
          <option value="Feature">Feature</option>
          <option value="Enhancement">Enhancement</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
        <button type="submit" disabled={loading} style={{ padding: '0.75rem 1.5rem', background: '#1d4ed8', color: '#fff', border: 'none', borderRadius: '4px' }}>
          {loading ? 'Saving…' : editingId ? 'Update Issue' : 'Create Issue'}
        </button>
        {editingId && (
          <button type="button" onClick={onCancel} style={{ padding: '0.75rem 1.5rem', background: '#6c757d', color: '#fff', border: 'none', borderRadius: '4px' }}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default IssueForm;