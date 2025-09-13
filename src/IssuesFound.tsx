import { useIssues } from './IssuesContext';
import type { Issue } from './IssuesContext';

export default function IssuesFound() {
  const { issues, refreshHistory } = useIssues();

  if (!issues || issues.length === 0) return <div>No issues found.</div>;

  return (
    <div>
      <h4>Detected emails in current prompt</h4>
      <ul>
        {issues.map((it: Issue, idx: number) => (
          <li key={idx}>
            <strong>{it.email}</strong>
            <div className="ctx">{it.contextText}</div>
            <div className="time">{new Date(it.timestamp).toLocaleString()}</div>
          </li>
        ))}
      </ul>
      <div style={{ marginTop: 12 }}>
        <button
          onClick={() => {
            // force refresh history from storage (they were saved by content script)
            refreshHistory();
            alert('Stored to history (if not already).');
          }}
        >
          Refresh History
        </button>
      </div>
    </div>
  );
}