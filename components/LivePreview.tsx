'use client'

import { useEffect, useRef } from 'react'

interface LivePreviewProps {
  html: string
  css: string
  js: string
}

export default function LivePreview({ html, css, js }: LivePreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const doc = iframeRef.current?.contentDocument
    if (!doc) return

    const content = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    ${css}
  </style>
</head>
<body>
${html}
<script>
try {
  ${js}
} catch(e) {
  const err = document.createElement('div');
  err.style = 'position:fixed;bottom:0;left:0;right:0;background:#f87171;color:#fff;padding:8px 12px;font-family:monospace;font-size:12px;z-index:9999;';
  err.textContent = '⚠ JS Error: ' + e.message;
  document.body.appendChild(err);
  setTimeout(() => err.remove(), 4000);
}
<\/script>
</body>
</html>`

    doc.open()
    doc.write(content)
    doc.close()
  }, [html, css, js])

  return (
    <div style={{ height: '100%', background: 'white', borderRadius: '0 0 8px 8px', overflow: 'hidden' }}>
      <iframe
        ref={iframeRef}
        title="Live Preview"
        sandbox="allow-scripts allow-same-origin allow-forms"
        style={{ width: '100%', height: '100%', border: 'none' }}
      />
    </div>
  )
}
