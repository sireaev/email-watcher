// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import App from './App.tsx'
// import './modal.css'

// ReactDOM.createRoot(document.getElementById('root')!).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
// )

// import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './modal.css';

const container = document.getElementById('email-watcher-root')!;
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}