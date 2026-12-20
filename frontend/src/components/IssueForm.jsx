import React, { useState, useEffect } from 'react';

/**
 * IssueForm — form for creating or editing an issue.
 *
 * Props:
 *  - initialData: optional { title: string, description: string, priority: string, tag: string }
 *  - onSubmit: (issueData) => Promise<void>
 *
 * This component is intended for both creation and editing.
 */
const IssueForm = ({ initialData = {}, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    priority: initialData.priority || 'Medium',
    tag: initialData.tag || 'Bug',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await onSubmit(formData);
      // Reset form after successful submit
      setFormData({
        title: '',
        description: '',
        priority: 'Medium',
        tag: 'Bug',
      });
      alert('Issue saved successfully!');
    } catch (err) {
      setError(err.message || 'Failed to save issue');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '0 auto', padding: '1rem' }}>
      <h2 style={{ textAlign: 'center' }}>Issue Form</h2>
      {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}

      <div style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column' }}>
        <label style={{ marginBottom: '0.25rem' }}>Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem' }}
        />
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>

      <div style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column' }}>
        <label style={{ marginBottom: '0.25rem' }}>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem' }}
        />
      </div>

      <div style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column' }}>
        <label style={{ marginBottom: '0.25rem' }}>Priority</label>
        <select name="priority" value={formData.priority} onChange={handleChange} style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem' }}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <div style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column' }}>
        <label style={{ marginBottom: '0.25rem' }}>Tag</label>
        <select name="tag" value={formData.tag} onChange={handleChange} style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem' }}>
          <option value="Bug">Bug</option>
          <option value="Feature">Feature</option>
          <option value="Enhancement">Enhancement</option>
        </select>
      </div>

      <button type="submit" style={{ padding: '0.75rem 1.5rem', background: '#1d4ed8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem' }}>
        Save Issue
      </button>
    </form>
  );
};

export default IssueForm;