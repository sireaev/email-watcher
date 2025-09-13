import { useState } from 'react';
import { useIssues } from './IssuesContext';
import IssuesFound from './IssuesFound';
import HistoryTab from './HistoryTab';

export default function ModalRoot() {
  const { showModal, hideModal } = useIssues();
  const [active, setActive] = useState<'issues' | 'history'>('issues');

  if (!showModal) return null;

  return (
    <div className="ew-modal-overlay" role="dialog" aria-modal="true">
      <div className="ew-modal">
        <div className="ew-modal-header">
          <h3>ChatGPT Email Watcher</h3>
          <button className="ew-close" aria-label="Close" onClick={hideModal}>×</button>
        </div>

        <div className="ew-tabs">
          <button className={active === 'issues' ? 'active' : ''} onClick={() => setActive('issues')}>Issues Found</button>
          <button className={active === 'history' ? 'active' : ''} onClick={() => setActive('history')}>History</button>
        </div>

        <div className="ew-content">
          {active === 'issues' ? <IssuesFound /> : <HistoryTab />}
        </div>

        <div className="ew-footer">
          <small>Stored locally on this browser extension.</small>
        </div>
      </div>
    </div>
  );
}