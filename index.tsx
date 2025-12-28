
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Mount the React application to the DOM element with id 'root'
const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
