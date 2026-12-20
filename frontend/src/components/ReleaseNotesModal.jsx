import React from 'react';

/**
 * ReleaseNotesModal — modal dialog with Generate Release Notes action.
 *
 * Props:
 *  - open: boolean
 *  - onClose: () => void
 *  - issues: Issue[] (full issue list; only Resolved ones are formatted)
 *  - releaseNotes: string[] (pre-computed notes; when empty, "Generate" is shown)
 *  - onGenerate: () => Promise<void>  (called to format Resolved issues into Markdown)
 */
interface Issue {
  _id: string;
  title: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  priority: 'Low' | 'Medium' | 'High';
  tag: 'Bug' | 'Feature' | 'Enhancement';
  createdAt?: string;
}

const ReleaseNotesModal = ({
  open,
  onClose,
  issues: propIssues = [],
  releaseNotes = [],
  onGenerate,
}) => {
  const resolvedIssues = propIssues.filter((i) => i.status === 'Resolved');

  const generateMarkdown = (): string => {
    const header = `# Release Notes\n\nGenerated on ${new Date().toLocaleDateString()}\n`;
    const summary = `## Summary\nTotal: ${propIssues.length} • Resolved: ${resolvedIssues.length}\n`;
    const sections = resolvedIssues.map((issue) => {
      const date = issue.createdAt ? new Date(issue.createdAt).toLocaleDateString() : '—';
      return `- **${issue.title}** (${issue.priority} · ${issue.tag}) — resolved ${date}`;
    }).join('\n');
    return [header, summary, ...sections, '\n'].join('\n');
  };

  const handleGenerate = async () => {
    if (onGenerate) {
      await onGenerate();
    } else {
      // Fallback: set internal notes (but parent controls state, so this is a no-op without parent wiring)
      console.log('Generate clicked — onGenerate not wired');
    }
  };

  const handleCopy = async () => {
    const markdown = generateMarkdown();
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(markdown);
      alert('Markdown copied to clipboard!');
    } else {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = markdown;
      textarea.style.position = 'fixed';
      textarea.opacity = 0;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      alert('Markdown copied to clipboard (fallback)!');
    }
  };

  const handleDownload = () => {
    const markdown = generateMarkdown();
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `release-notes-${new Date().toISOString().split('T')[0]}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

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
          maxWidth: '600px',
          width: '95%',
          maxHeight: '80vh',
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Release Notes</h2>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: '#888' }}
          >
            &times;
          </button>
        </div>

        {/* Generation section */}
        {releaseNotes.length === 0 ? (
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ margin: '0 0 0.75rem', fontSize: 0.9, color: '#555' }}>
              No release notes yet. Click below to generate them from Resolved issues.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={handleGenerate}
                style={{
                  padding: '0.5rem 1rem', background: '#1d4ed8', color: 'white', border: 'none',
                  borderRadius: '6px', cursor: 'pointer', fontSize: 0.9,
                }}
                disabled={resolvedIssues.length === 0}
              >
                Generate Release Notes
              </button>
              {resolvedIssues.length > 0 && (
                <button
                  onClick={handleCopy}
                  style={{
                    padding: '0.5rem 1rem', background: '#10b981', color: 'white', border: 'none',
                    borderRadius: '6px', cursor: 'pointer', fontSize: 0.9,
                  }}
                  title="Copy to clipboard"
                >
                  Copy
                </button>
              )}
              {resolvedIssues.length > 0 && (
                <button
                  onClick={handleDownload}
                  style={{
                    padding: '0.5rem 1rem', background: '#f59e0b', color: 'white', border: 'none',
                    borderRadius: '6px', cursor: 'pointer', fontSize: 0.9,
                  }}
                  title="Download .md"
                >
                  Download
                </button>
              )}
            </div>
          </div>
        ) : (
          <div>
            <p style={{ margin: '0 0 0.75rem', fontSize: 0.9, color: '#555' }}>
              Generated release notes ( {resolvedIssues.length} resolved issues ):
            </p>
            <pre
              style={{
                background: '#f1f5f9', padding: '1rem', borderRadius: '6px', overflowX: 'auto',
                fontSize: 0.85, color: '#333',
              }}
            >
              {releaseNotes.join('\n')}
            </pre>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              <button
                onClick={handleCopy}
                style={{
                  padding: '0.5rem 1rem', background: '#10b981', color: 'white', border: 'none',
                  borderRadius: '6px', cursor: 'pointer', fontSize: 0.9,
                }}
                title="Copy to clipboard"
              >
                Copy
              </button>
              <button
                onClick={handleDownload}
                style={{
                  padding: '0.5rem 1rem', background: '#f59e0b', color: 'white', border: 'none',
                  borderRadius: '6px', cursor: 'pointer', fontSize: 0.9,
                }}
                title="Download .md"
              >
                Download
              </button>
            </div>
          </div>
        )}

        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={onClose} style={{ padding: '0.5rem 1rem', background: '#e5e7eb', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReleaseNotesModal;