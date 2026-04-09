'use client'

import { useEffect, useState } from 'react'
import { CheckCircle, XCircle, Info } from 'lucide-react'

export interface ToastData {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
}

interface ToastProps {
  toasts: ToastData[]
  onRemove: (id: string) => void
}

function ToastItem({ toast, onRemove }: { toast: ToastData; onRemove: () => void }) {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setExiting(true), 3200)
    const t2 = setTimeout(() => onRemove(), 3600)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onRemove])

  const icons = {
    success: <CheckCircle size={16} color="var(--success)" />,
    error: <XCircle size={16} color="var(--danger)" />,
    info: <Info size={16} color="var(--accent)" />,
  }

  const borders = {
    success: 'var(--success)',
    error: 'var(--danger)',
    info: 'var(--accent)',
  }

  return (
    <div
      className={`toast${exiting ? ' exit' : ''}`}
      onClick={() => { setExiting(true); setTimeout(onRemove, 300) }}
      style={{
        background: 'var(--bg-card)',
        border: `1px solid ${borders[toast.type]}`,
        borderRadius: 10,
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        cursor: 'pointer',
        boxShadow: `0 4px 20px rgba(0,0,0,0.4), 0 0 0 1px ${borders[toast.type]}22`,
        maxWidth: 320,
        minWidth: 220,
      }}
    >
      {icons[toast.type]}
      <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500, flex: 1 }}>
        {toast.message}
      </span>
    </div>
  )
}

export default function ToastContainer({ toasts, onRemove }: ToastProps) {
  return (
    <div style={{
      position: 'fixed',
      bottom: 24,
      right: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      zIndex: 9999,
    }}>
      {toasts.map(t => (
        <ToastItem key={t.id} toast={t} onRemove={() => onRemove(t.id)} />
      ))}
    </div>
  )
}
