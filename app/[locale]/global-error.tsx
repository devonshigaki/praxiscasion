'use client'

import { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Global error caught:', error)
  }, [error])

  return (
    <html>
      <body style={{ backgroundColor: '#0a0a0f', color: '#fff' }}>
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}>
          <div style={{ textAlign: 'center', maxWidth: '400px' }}>
            <p style={{ fontFamily: 'monospace', color: '#55ddc3', marginBottom: '16px' }}>
              CRITICAL ERROR
            </p>
            <h1 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px' }}>
              System Failure
            </h1>
            <p style={{ color: '#888', marginBottom: '24px' }}>
              A critical system error has occurred. Please refresh and retry.
            </p>
            <button
              onClick={reset}
              style={{
                padding: '12px 24px',
                backgroundColor: '#fff',
                color: '#0a0a0f',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              Retry Operation
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
