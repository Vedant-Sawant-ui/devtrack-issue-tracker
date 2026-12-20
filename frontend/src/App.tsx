import { useState, useEffect } from 'react';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import IssueForm from './components/IssueForm';
import IssueList from './components/IssueList';
import ReleaseNotesModal from './components/ReleaseNotesModal';
import api from './services/api';

function App() {
  const [issues, setIssues] = useState([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'in-progress' | 'resolved'>('all');
  const [showReleaseNotes, setShowReleaseNotes] = useState(false);
  const [editingIssueId, setEditingIssueId] = useState<string | null>(null);

  // Fetch issues from backend on mount
  useEffect(() => {
    async function loadIssues() {
      const result = await api.listIssues();
      if (result?.success && result?.data) {
        setIssues(result.data);
      } else {
        console.error('Failed to load issues:', result?.error);
      }
    }
    loadIssues();
  }, []);

  const totalIssues = issues.length;
  const openIssues = issues.filter((i: any) => i.status === 'Open').length;
  const inProgressIssues = issues.filter((i: any) => i.status === 'In Progress').length;
  const resolvedIssues = issues.filter((i: any) => i.status === 'Resolved').length;

  // Filtered issues based on the current filter status
  const filteredIssues = filterStatus === 'all'
    ? issues
    : issues.filter((i: any) => i.status === filterStatus);

  // --- Handlers ---

  const handleCreate = async (newIssue: any) => {
    const issueApi = {
      title: newIssue.title,
      description: newIssue.description || '',
      status: 'Open',
      priority: newIssue.priority,
      tag: newIssue.tag,
    };
    const result = await api.createIssue(issueApi);
    if (result?.success && result?.data) {
      setIssues((prev) => [...prev, result.data]);
    } else {
      console.error('Create failed:', result?.error);
    }
  };

  const handleUpdate = async (updatedIssue: any) => {
    const result = await api.updateIssue(updatedIssue._id, updatedIssue);
    if (result?.success && result?.data) {
      setIssues((prev) => prev.map((i: any) => (i._id === updatedIssue._id ? result.data : i)));
    } else {
      console.error('Update failed:', result?.error);
    }
  };

  const handleDelete = async (id: string) => {
    const result = await api.deleteIssue(id);
    if (result?.success) {
      setIssues((prev) => prev.filter((i: any) => i._id !== id));
    } else {
      console.error('Delete failed:', result?.error);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    const result = await api.updateIssue(id, { status: newStatus });
    if (result?.success && result?.data) {
      setIssues((prev) => prev.map((i: any) => (i._id === id ? result.data : i)));
    } else {
      console.error('Status change failed:', result?.error);
    }
  };

  const handleFilterChange = (newStatus: 'all' | 'open' | 'in-progress' | 'resolved') => {
    setFilterStatus(newStatus);
  };

  const handleIssueFormSubmit = async (formData: any) => {
    if (editingIssueId) {
      // Update existing issue
      const updated = {
        ...formData,
        _id: editingIssueId,
        status: 'Open',
      };
      await handleUpdate(updated);
    } else {
      // Create new issue
      await handleCreate(formData);
    }
    // Reset editing state
    setEditingIssueId(null);
  };

  const handleIssueFormCancel = () => {
    setEditingIssueId(null);
  };

  const handleGenerateReleaseNotes = () => {
    setShowReleaseNotes(true);
  };

  // --- Render ---

  return (
    <>
      <header
        style={{
          padding: '1rem',
          textAlign: 'center',
          fontSize: '1.5rem',
          fontWeight: 600,
          background: '#f8f9fa',
          borderBottom: '1px solid #dee2e6',
        }}>
        Issue Tracker
      </header>

      <StatsBar
        totalIssues={totalIssues}
        openIssues={openIssues}
        inProgressIssues={inProgressIssues}
        resolvedIssues={resolvedIssues}
      />

      <FilterBar
        onStatusChange={handleFilterChange}
        activeStatus={filterStatus}
      />

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '1rem' }}>
        <h2>Create / Update Issue</h2>
        <IssueForm
          initialData={{}}
          onSubmit={handleIssueFormSubmit}
          onCancel={handleIssueFormCancel}
          editingId={editingIssueId}
        />
      </div>

      <IssueList
        issues={filteredIssues}
        onStatusChange={handleStatusChange}
        onEdit={(id) => setEditingIssueId(id)}
        onDelete={handleDelete}
      />

      <button
        onClick={handleGenerateReleaseNotes}
        style={{
          position: 'fixed',
          bottom: '1rem',
          right: '1rem',
          padding: '0.5rem 1rem',
          background: '#1d4ed8',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: 0.9,
        }}
      >
        Release Notes
      </button>

      <ReleaseNotesModal
        open={showReleaseNotes}
        onClose={() => setShowReleaseNotes(false)}
        issues={issues}
        onGenerate={handleGenerateReleaseNotes}
      />
    </>
  );
}

export default App;