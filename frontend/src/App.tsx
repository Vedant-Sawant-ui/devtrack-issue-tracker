import { useState } from 'react';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import IssueForm from './components/IssueForm';
import IssueList from './components/IssueList';
import ReleaseNotesModal from './components/ReleaseNotesModal';

// Sample placeholder data — real wiring to backend APIs would replace this
const MOCK_ISSUES = [
  { _id: '1', title: 'Fix login bug', description: 'Login broken on Safari', status: 'Open', priority: 'High', tag: 'Bug' },
  { _id: '2', title: 'Add export button', description: 'Export issues to CSV', status: 'In Progress', priority: 'Medium', tag: 'Feature' },
  { _id: '3', title: 'Improve performance', description: 'Slow loading of large lists', status: 'Resolved', priority: 'Low', tag: 'Enhancement' },
];

const MOCK_RELEASE_NOTES = [
  'Added stats bar with totals per status.',
  'Added filter bar to filter by status.',
  'Added issue form for creating/editing issues.',
  'Added release notes modal.',
];

function App() {
  const [issues] = useState(MOCK_ISSUES);
  const [showReleaseNotes, setShowReleaseNotes] = useState(false);

  const totalIssues = issues.length;
  const openIssues = issues.filter((i) => i.status === 'Open').length;
  const inProgressIssues = issues.filter((i) => i.status === 'In Progress').length;
  const resolvedIssues = issues.filter((i) => i.status === 'Resolved').length;

  return (
    <>
      <header style={{ padding: '1rem', textAlign: 'center', fontSize: '1.5rem', fontWeight: 600 }}>
        Issue Tracker
      </header>

      <StatsBar
        totalIssues={totalIssues}
        openIssues={openIssues}
        inProgressIssues={inProgressIssues}
        resolvedIssues={resolvedIssues}
      />

      <FilterBar issues={issues} />

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '1rem' }}>
        <h2>Create / Update Issue</h2>
        <IssueForm initialData={{}} onSubmit={async () => {}} />
      </div>

      <IssueList issues={issues} onStatusChange={() => {}} />

      <button
        onClick={() => setShowReleaseNotes(true)}
        style={{ position: 'fixed', bottom: '1rem', right: '1rem', padding: '0.5rem 1rem', background: '#1d4ed8', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: 0.9 }}
      >
        Release Notes
      </button>

      <ReleaseNotesModal
        open={showReleaseNotes}
        onClose={() => setShowReleaseNotes(false)}
        releaseNotes={MOCK_RELEASE_NOTES}
      />
    </>
  );
}

export default App;
