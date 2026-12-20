import { useCallback, useEffect, useMemo, useState } from 'react';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import IssueForm from './components/IssueForm';
import IssueList from './components/IssueList';
import ReleaseNotesModal from './components/ReleaseNotesModal';
import api from './services/api';

type IssueStatus = 'Open' | 'In Progress' | 'Resolved';
type IssuePriority = 'Low' | 'Medium' | 'High';
type IssueTag = 'Bug' | 'Feature' | 'Enhancement';
type FilterStatus = 'all' | 'open' | 'in-progress' | 'resolved';

interface Issue {
  _id: string;
  title: string;
  description: string;
  status: IssueStatus;
  priority: IssuePriority;
  tag: IssueTag;
  createdAt?: string;
  updatedAt?: string;
}

interface IssueFormPayload {
  title: string;
  description?: string;
  priority: IssuePriority;
  tag: IssueTag;
}

const FILTER_TO_STATUS: Record<Exclude<FilterStatus, 'all'>, IssueStatus> = {
  open: 'Open',
  'in-progress': 'In Progress',
  resolved: 'Resolved',
};

function App() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [showReleaseNotes, setShowReleaseNotes] = useState(false);
  const [releaseNotes, setReleaseNotes] = useState<string[]>([]);
  const [editingIssueId, setEditingIssueId] = useState<string | null>(null);
  const [bannerError, setBannerError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  const loadIssues = useCallback(async () => {
    try {
      const result = await api.listIssues();
      if (result?.success && Array.isArray(result.data)) {
        setIssues(result.data);
      } else {
        setBannerError(result?.error || 'Failed to load issues from backend.');
      }
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Unexpected error loading issues.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadIssues();
  }, [loadIssues]);

  const editingIssue = useMemo(
    () => issues.find((item) => item._id === editingIssueId) ?? null,
    [issues, editingIssueId]
  );

  const totalIssues = issues.length;
  const openIssues = issues.filter((i) => i.status === 'Open').length;
  const inProgressIssues = issues.filter((i) => i.status === 'In Progress').length;
  const resolvedIssues = issues.filter((i) => i.status === 'Resolved').length;

  const filteredIssues = useMemo(() => {
    if (filterStatus === 'all') return issues;
    const targetStatus = FILTER_TO_STATUS[filterStatus];
    return issues.filter((i) => i.status === targetStatus);
  }, [issues, filterStatus]);

  const handleCreate = async (newIssue: IssueFormPayload) => {
    setBannerError('');
    const result = await api.createIssue({
      title: newIssue.title.trim(),
      description: (newIssue.description || '').trim(),
      status: 'Open',
      priority: newIssue.priority,
      tag: newIssue.tag,
    });
    if (result?.success && result.data) {
      setIssues((prev) => [result.data, ...prev]);
    } else {
      const msg = result?.error || 'Create failed.';
      setBannerError(msg);
      throw new Error(msg);
    }
  };

  const handleUpdate = async (id: string, payload: Partial<Issue>) => {
    setBannerError('');
    const result = await api.updateIssue(id, payload);
    if (result?.success && result.data) {
      setIssues((prev) => prev.map((i) => (i._id === id ? result.data : i)));
    } else {
      const msg = result?.error || 'Update failed.';
      setBannerError(msg);
      throw new Error(msg);
    }
  };

  const handleDelete = async (id: string) => {
    setBannerError('');
    const result = await api.deleteIssue(id);
    if (result?.success) {
      setIssues((prev) => prev.filter((i) => i._id !== id));
      if (editingIssueId === id) setEditingIssueId(null);
    } else {
      setBannerError(result?.error || 'Delete failed.');
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await handleUpdate(id, { status: newStatus as IssueStatus });
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Status change failed.');
    }
  };

  const handleIssueFormSubmit = async (formData: IssueFormPayload) => {
    if (editingIssue) {
      await handleUpdate(editingIssue._id, {
        title: formData.title.trim(),
        description: (formData.description || '').trim(),
        priority: formData.priority,
        tag: formData.tag,
        status: editingIssue.status,
      });
      setEditingIssueId(null);
    } else {
      await handleCreate(formData);
    }
  };

  const handleGenerateNotesMarkdown = async () => {
    const resolved = issues.filter((i) => i.status === 'Resolved');
    const lines = [
      `# Release Notes (${new Date().toLocaleDateString()})`,
      '',
      ...resolved.map(
        (item) => `- **${item.title}** [${item.tag} · ${item.priority}]${item.description ? ` — ${item.description}` : ''}`
      ),
    ];
    setReleaseNotes(lines);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>DevTrack</h1>
          <p>MERN Issue Tracker &amp; Release Notes Exporter</p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setBannerError('');
              void loadIssues();
            }}
            disabled={loading}
          >
            {loading ? 'Syncing…' : 'Refresh'}
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              handleGenerateNotesMarkdown();
              setShowReleaseNotes(true);
            }}
          >
            Release Notes ({resolvedIssues})
          </button>
        </div>
      </header>

      {bannerError && (
        <div className="error-banner" role="alert">
          <span>{bannerError}</span>
          <button type="button" onClick={() => setBannerError('')}>
            Dismiss
          </button>
        </div>
      )}

      <StatsBar
        totalIssues={totalIssues}
        openIssues={openIssues}
        inProgressIssues={inProgressIssues}
        resolvedIssues={resolvedIssues}
      />

      <FilterBar
        onStatusChange={(status: FilterStatus) => setFilterStatus(status)}
        activeStatus={filterStatus}
      />

      <div className="workspace">
        <section>
          <IssueForm
            key={editingIssueId ?? 'new'}
            initialData={editingIssue ?? {}}
            onSubmit={handleIssueFormSubmit}
            onCancel={() => setEditingIssueId(null)}
            editingId={editingIssueId}
          />
        </section>

        <section>
          <IssueList
            issues={filteredIssues}
            onStatusChange={handleStatusChange}
            onEdit={(id: string) => setEditingIssueId(id)}
            onDelete={handleDelete}
          />
        </section>
      </div>

      <ReleaseNotesModal
        open={showReleaseNotes}
        onClose={() => setShowReleaseNotes(false)}
        issues={issues}
        releaseNotes={releaseNotes}
        onGenerate={handleGenerateNotesMarkdown}
      />
    </div>
  );
}

export default App;