import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { POSProvider } from './context/POSContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <POSProvider>
      <App />
    </POSProvider>
  </React.StrictMode>
);
