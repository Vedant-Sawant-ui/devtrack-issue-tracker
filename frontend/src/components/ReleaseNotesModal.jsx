import React, { useState } from 'react';

/**
 * @param {{
 *   open: boolean,
 *   onClose: () => void,
 *   issues?: Array<{ _id: string, title: string, status: string, priority: string, tag: string, createdAt?: string }>,
 *   releaseNotes?: string[],
 *   onGenerate: () => void | Promise<void>
 * }} props
 */
const ReleaseNotesModal = ({
  open,
  onClose,
  issues = [],
  releaseNotes = [],
  onGenerate,
}) => {
  const [copyError, setCopyError] = useState('');
  const resolvedIssues = issues.filter((i) => i.status === 'Resolved');

  const generateMarkdown = () => {
    if (releaseNotes.length > 0) return releaseNotes.join('\n');

    const header = `# Release Notes\n\nGenerated on ${new Date().toLocaleDateString()}\n`;
    const summary = `## Summary\nTotal: ${issues.length} • Resolved: ${resolvedIssues.length}\n`;
    const sections = resolvedIssues.map((issue) => {
      const date = issue.createdAt ? new Date(issue.createdAt).toLocaleDateString() : '—';
      return `- **${issue.title}** (${issue.priority} · ${issue.tag}) — resolved ${date}`;
    });
    return [header, summary, ...sections, ''].join('\n');
  };

  const handleCopy = async () => {
    const markdown = generateMarkdown();
    setCopyError('');

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(markdown);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = markdown;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        try {
          textarea.select();
          if (!document.execCommand('copy')) {
            throw new Error('Clipboard access is unavailable.');
          }
        } finally {
          document.body.removeChild(textarea);
        }
      }
    } catch (error) {
      setCopyError(error instanceof Error ? error.message : 'Unable to copy release notes.');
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
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  if (!open) return null;

  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
      onClick={onClose}
    >
      <div style={{ background: '#fff', borderRadius: '8px', padding: '2rem', maxWidth: '600px', width: '95%', maxHeight: '80vh', overflowY: 'auto' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Release Notes</h2>
          <button type="button" onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>&times;</button>
        </div>

        {copyError && <p role="alert">{copyError}</p>}

        {releaseNotes.length === 0 ? (
          <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" onClick={onGenerate} disabled={resolvedIssues.length === 0} style={{ padding: '0.5rem 1rem', background: '#1d4ed8', color: '#fff', border: 'none', borderRadius: '6px' }}>
              Generate Release Notes
            </button>
            {resolvedIssues.length > 0 && (
              <>
                <button type="button" onClick={handleCopy} style={{ padding: '0.5rem 1rem', background: '#10b981', color: '#fff', border: 'none', borderRadius: '6px' }}>Copy</button>
                <button type="button" onClick={handleDownload} style={{ padding: '0.5rem 1rem', background: '#f59e0b', color: '#fff', border: 'none', borderRadius: '6px' }}>Download</button>
              </>
            )}
          </div>
        ) : (
          <div>
            <pre style={{ background: '#f1f5f9', padding: '1rem', borderRadius: '6px', overflowX: 'auto' }}>{releaseNotes.join('\n')}</pre>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              <button type="button" onClick={handleCopy} style={{ padding: '0.5rem 1rem', background: '#10b981', color: '#fff', border: 'none', borderRadius: '6px' }}>Copy</button>
              <button type="button" onClick={handleDownload} style={{ padding: '0.5rem 1rem', background: '#f59e0b', color: '#fff', border: 'none', borderRadius: '6px' }}>Download</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReleaseNotesModal;