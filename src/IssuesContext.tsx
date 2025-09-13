import React, { createContext, useContext, useEffect, useState } from 'react';

export type Issue = { email: string; timestamp: number; contextText?: string };

type IssuesState = {
  issues: Issue[]; // current detected (last run) — or we can keep last found list
  history: Issue[]; // stored history from chrome.storage.local
  showModal: boolean;
  showIssues: (issues: Issue[]) => void;
  hideModal: () => void;
  refreshHistory: () => void;
};

const defaultState: IssuesState = {
  issues: [],
  history: [],
  showModal: true,
  hideModal: () => {},
  showIssues: () => {},
  refreshHistory: () => {}
};

const IssuesContext = createContext<IssuesState>(defaultState);

export const useIssues = () => useContext(IssuesContext);

export const IssuesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [history, setHistory] = useState<Issue[]>([]);
  const [showModal, setShowModal] = useState(true);

  useEffect(() => {
    // Load history on mount
    loadHistory();
    // Listen for custom event from content script
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent).detail;
      if (detail?.issues) {
        showIssues(detail.issues as Issue[]);
      }
    };
    window.addEventListener('email-watcher:found', handler);
    return () => {
      window.removeEventListener('email-watcher:found', handler);
    };
  }, []);

  function loadHistory() {
    try {
      chrome.storage.local.get(['email_issues'], (res) => {
        const arr: Issue[] = Array.isArray(res.email_issues) ? res.email_issues : [];
        setHistory(arr);
      });
    } catch (err) {
      console.warn('chrome.storage not available', err);
    }
  }

  function showIssues(newIssues: Issue[]) {
    setIssues(newIssues);
    setShowModal(true);
    // Refresh history to reflect saved issues
    loadHistory();
  }

  function hideModal() {
    setShowModal(false);
    setIssues([]);
  }

  function refreshHistory() {
    loadHistory();
  }

  return (
    <IssuesContext.Provider value={{ issues, history, showModal, showIssues, hideModal, refreshHistory }}>
      {children}
    </IssuesContext.Provider>
  );
};