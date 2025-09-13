
type Issue = { email: string; timestamp: number; contextText?: string };

const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/g;
let attached = false;

function ready(fn: () => void) {
  if (document.readyState !== 'loading') fn();
  else document.addEventListener('DOMContentLoaded', fn);
}

ready(() => {
  const observer = new MutationObserver(() => {
    attachWatcherIfNeeded();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  attachWatcherIfNeeded();
});

function attachWatcherIfNeeded() {
  if (attached) return;

  const prompt = document.querySelector<HTMLDivElement>("#prompt-textarea.ProseMirror p");
  const promptForEnter = document.querySelector<HTMLDivElement>("#prompt-textarea.ProseMirror");

  const trailingArea = document.querySelector('[class*="grid-area:trailing"]');
  if (!trailingArea) return null;

  const submitButton =  Array.from(trailingArea.querySelectorAll('button')).find(
    b =>
      !b.getAttribute('aria-label')?.toLowerCase().includes('voice') &&
      !b.getAttribute('aria-label')?.toLowerCase().includes('dictate') &&
      !b.getAttribute('data-testid')?.includes('speech-button')
  ) || null;

  if (!prompt || !submitButton) return;

  submitButton.addEventListener("click", onSubmitHandler, { capture: true });

  promptForEnter!.addEventListener("keydown", (ev: any) => {
    if (prompt?.innerText) localStorage.setItem("lastPromptValue", prompt?.innerText);
    if (ev.key === "Enter" && !ev.shiftKey) {
      setTimeout(() => {
        onSubmitHandler();
      }, 10);
    }
  });

  attached = true;
  console.log("[EmailWatcher] attached to prompt & submit button");
}

function onSubmitHandler() {
  try {
    const prosemirror = document.querySelector<HTMLDivElement>("#prompt-textarea.ProseMirror p");

    if (!prosemirror) return;

    const lastValue = localStorage.getItem("lastPromptValue") || "";
    const text = prosemirror.innerText || lastValue || '';

    const matches = [...(text.matchAll(EMAIL_REGEX) || [])].map(m => m[0]);
    if (matches.length === 0) return;

    const issues: Issue[] = matches.map(email => ({
      email,
      timestamp: Date.now(),
      contextText: truncate(text, 300),
    }));

    const event = new CustomEvent("email-watcher:found", { detail: { issues } });
    window.dispatchEvent(event);

    saveIssuesToStorage(issues);

    alert(`Email address${issues.length > 1 ? "es" : ""} detected: ${issues.map(i => i.email).join(", ")}`);
  } catch (err) {
    console.error("[EmailWatcher] onSubmitHandler error", err);
  }
}

function truncate(s: string, max = 200) {
  if (s.length <= max) return s;
  return s.slice(0, max) + '…';
}

function saveIssuesToStorage(issues: Issue[]) {
  try {
    chrome.storage.local.get(['email_issues'], (res) => {
      const existing: Issue[] = Array.isArray(res.email_issues) ? res.email_issues : [];
      const updated = existing.concat(issues);
      chrome.storage.local.set({ email_issues: updated });
    });
  } catch (err) {
    console.warn('[EmailWatcher] chrome.storage not available or error', err);
  }
}

(function injectRootDiv() {
  if (document.getElementById('email-watcher-root')) return;
  const root = document.createElement('div');
  root.id = 'email-watcher-root';
  root.style.zIndex = '9999999';
  document.documentElement.appendChild(root);
})();