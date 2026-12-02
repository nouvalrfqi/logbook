import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export type ToastType = 'success' | 'error';

interface ToastItem {
  id: number;
  type: ToastType;
  message: string;
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void;
  success: (message: string) => void;
  error: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counter = useRef(0);

  const remove = useCallback((id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = 'success') => {
      const id = (counter.current += 1);
      setToasts((prev) => [...prev.slice(-3), { id, type, message }]);
      window.setTimeout(() => remove(id), 3200);
    },
    [remove]
  );

  const value: ToastContextValue = {
    showToast,
    success: (message) => showToast(message, 'success'),
    error: (message) => showToast(message, 'error'),
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        style={{
          position: 'fixed',
          top: 66,
          right: 16,
          zIndex: 120,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          pointerEvents: 'none',
        }}
      >
        {toasts.map((toast) => {
          const isSuccess = toast.type === 'success';
          return (
            <div
              key={toast.id}
              role="status"
              style={{
                pointerEvents: 'auto',
                minWidth: 260,
                maxWidth: 360,
                padding: '10px 12px',
                borderRadius: 8,
                background: 'var(--g-color-base-background)',
                border: '1px solid var(--g-color-line-generic)',
                borderLeft: `4px solid ${
                  isSuccess ? 'var(--g-color-base-positive)' : 'var(--g-color-base-danger)'
                }`,
                boxShadow: 'var(--g-shadow-float)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 8,
              }}
            >
              <span
                style={{
                  color: isSuccess
                    ? 'var(--g-color-base-positive)'
                    : 'var(--g-color-base-danger)',
                  display: 'flex',
                  flexShrink: 0,
                  marginTop: 1,
                }}
              >
                {isSuccess ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              </span>
              <span style={{ flex: 1, fontSize: 12.5, lineHeight: 1.35 }}>{toast.message}</span>
              <button
                type="button"
                onClick={() => remove(toast.id)}
                aria-label="Tutup notifikasi"
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--g-color-text-secondary)',
                  cursor: 'pointer',
                  padding: 0,
                  display: 'flex',
                  flexShrink: 0,
                }}
              >
                <X size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
