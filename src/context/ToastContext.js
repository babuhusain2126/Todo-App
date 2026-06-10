/**
 * ToastContext.js
 * Global toast notification system via React Context
 */
import React, { createContext, useContext, useState, useCallback } from 'react';
import ReactDOM from 'react-dom';
import { uid } from '../utils';

const ToastContext = createContext(null);

/** Hook to trigger toasts from any component */
export const useToast = () => useContext(ToastContext);

/** Provider — wrap the app once at the top level */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((msg, type = 'success') => {
    const id = uid();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  }, []);

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      {ReactDOM.createPortal(
        <div className="toast-container">
          {toasts.map((t) => (
            <div key={t.id} className={`toast ${t.type}`}>
              <span className="toast-dot" />
              {t.msg}
            </div>
          ))}
        </div>,
        document.getElementById('toast-root')
      )}
    </ToastContext.Provider>
  );
}
