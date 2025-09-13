import { useIssues } from './IssuesContext';

export default function HistoryTab() {
  const { history, refreshHistory } = useIssues();

  const clearAll = () => {
    if (!confirm('Clear all stored email issues?')) return;
    chrome.storage.local.set({ email_issues: [] }, () => {
      refreshHistory();
    });
  };

  if (!history || history.length === 0) return (
    <div>
      <div>No previously stored issues.</div>
    </div>
  );

  return (
    <div>
      <h4>Previously found issues</h4>
      <ol className="history-list">
        {history.map((it, i) => (
          <li key={i}>
            <div><strong>{it.email}</strong> <span className="time">({new Date(it.timestamp).toLocaleString()})</span></div>
            <div className="ctx">{it.contextText}</div>
          </li>
        ))}
      </ol>
      <div style={{ marginTop: 12 }}>
        <button onClick={clearAll}>Clear history</button>
        <button onClick={() => refreshHistory()} style={{ marginLeft: 8 }}>Refresh</button>
      </div>
    </div>
  );
}