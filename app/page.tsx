'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { Download, Eye, Code2, RefreshCw, Trash2, Zap, Package } from 'lucide-react'
import { generateWordPressPlugin } from '@/lib/generatePlugin'
import ToastContainer, { ToastData } from '@/components/Toast'

const CodeEditor = dynamic(() => import('@/components/CodeEditor'), { ssr: false })
const LivePreview = dynamic(() => import('@/components/LivePreview'), { ssr: false })

const DEFAULT_HTML = `<div class="card">
  <div class="card-icon">✨</div>
  <h2>My Custom Widget</h2>
  <p>Yeh widget Elementor mein use hoga!</p>
  <button class="btn" onclick="handleClick()">Click Me</button>
  <div class="counter" id="counter">0</div>
</div>`

const DEFAULT_CSS = `.card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 40px;
  text-align: center;
  color: white;
  font-family: system-ui, sans-serif;
  max-width: 400px;
  margin: 20px auto;
  box-shadow: 0 20px 60px rgba(102,126,234,0.4);
}

.card-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.card h2 {
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 8px;
}

.card p {
  opacity: 0.85;
  margin: 0 0 24px;
  font-size: 15px;
}

.btn {
  background: white;
  color: #764ba2;
  border: none;
  padding: 12px 28px;
  border-radius: 50px;
  font-weight: 700;
  cursor: pointer;
  font-size: 14px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.2);
}

.counter {
  margin-top: 20px;
  font-size: 48px;
  font-weight: 900;
  opacity: 0.9;
}`

const DEFAULT_JS = `let count = 0;

function handleClick() {
  count++;
  document.getElementById('counter').textContent = count;
}

// Widget initialize hone par chale
console.log('Widget loaded successfully!');`

export default function Home() {
  const [html, setHtml] = useState(DEFAULT_HTML)
  const [css, setCss] = useState(DEFAULT_CSS)
  const [js, setJs] = useState(DEFAULT_JS)

  const [pluginName, setPluginName] = useState('My Custom Widget')
  const [widgetTitle, setWidgetTitle] = useState('My Custom Widget')
  const [isGenerating, setIsGenerating] = useState(false)
  const [toasts, setToasts] = useState<ToastData[]>([])

  // Resizable panels
  const [editorWidth, setEditorWidth] = useState(50) // percent
  const isDragging = useRef(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const addToast = (message: string, type: ToastData['type'] = 'info') => {
    const id = Math.random().toString(36).slice(2)
    setToasts(prev => [...prev, { id, message, type }])
  }

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }

  const handleDownload = async () => {
    if (!pluginName.trim()) {
      addToast('Plugin ka naam daalo pehle!', 'error')
      return
    }
    try {
      setIsGenerating(true)
      addToast('Plugin generate ho raha hai...', 'info')
      await generateWordPressPlugin({
        pluginName: pluginName.trim(),
        pluginSlug: pluginName.trim(),
        widgetTitle: widgetTitle.trim() || pluginName.trim(),
        html,
        css,
        js,
      })
      addToast('✅ Plugin ZIP download ho gaya!', 'success')
    } catch (err) {
      console.error(err)
      addToast('Error: Plugin generate nahi hua', 'error')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleReset = () => {
    if (confirm('Saara code reset karna chahte ho?')) {
      setHtml(DEFAULT_HTML)
      setCss(DEFAULT_CSS)
      setJs(DEFAULT_JS)
      addToast('Code reset ho gaya', 'info')
    }
  }

  const handleClear = () => {
    if (confirm('Saara code clear karna chahte ho?')) {
      setHtml('')
      setCss('')
      setJs('')
      addToast('Code clear ho gaya', 'info')
    }
  }

  // Resize logic
  const handleMouseDown = useCallback(() => {
    isDragging.current = true
    document.body.style.userSelect = 'none'
    document.body.style.cursor = 'col-resize'
  }, [])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!isDragging.current || !containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const pct = ((e.clientX - rect.left) / rect.width) * 100
      setEditorWidth(Math.max(25, Math.min(75, pct)))
    }
    const onUp = () => {
      isDragging.current = false
      document.body.style.userSelect = ''
      document.body.style.cursor = ''
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
  }, [])

  const charCount = html.length + css.length + js.length

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      background: 'var(--bg-primary)',
      overflow: 'hidden',
      position: 'relative',
      zIndex: 1,
    }}>

      {/* ── TOP NAVBAR ─────────────────────────────────────────────── */}
      <header style={{
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border)',
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        height: 60,
        flexShrink: 0,
        zIndex: 10,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 8 }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--accent), var(--accent-secondary))',
            borderRadius: 8,
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Package size={18} color="white" />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>
              WP Plugin Builder
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
              HTML → Elementor Widget
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 32, background: 'var(--border)' }} />

        {/* Plugin Name Input */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, maxWidth: 280 }}>
          <label style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap', fontWeight: 500 }}>
            Plugin Name:
          </label>
          <input
            className="plugin-input"
            value={pluginName}
            onChange={e => setPluginName(e.target.value)}
            placeholder="My Custom Widget"
          />
        </div>

        {/* Widget Title Input */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, maxWidth: 260 }}>
          <label style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap', fontWeight: 500 }}>
            Widget Title:
          </label>
          <input
            className="plugin-input"
            value={widgetTitle}
            onChange={e => setWidgetTitle(e.target.value)}
            placeholder="My Widget"
          />
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Stats */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          fontSize: 11,
          color: 'var(--text-muted)',
          fontFamily: 'JetBrains Mono, monospace',
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span className="status-dot live" />
            Live
          </span>
          <span>{charCount.toLocaleString()} chars</span>
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 32, background: 'var(--border)' }} />

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={handleReset}
            title="Default code se reset karo"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: '8px 12px',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              fontFamily: 'Sora, sans-serif',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
          >
            <RefreshCw size={13} />
            Reset
          </button>

          <button
            onClick={handleClear}
            title="Saara code clear karo"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: '8px 12px',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              fontFamily: 'Sora, sans-serif',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--danger)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
          >
            <Trash2 size={13} />
            Clear
          </button>

          <button
            className="btn-download"
            onClick={handleDownload}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Zap size={15} />
                Generating...
              </>
            ) : (
              <>
                <Download size={15} />
                Download as Plugin
              </>
            )}
          </button>
        </div>
      </header>

      {/* ── INFO STRIP ──────────────────────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(90deg, #7c6aff15, #ff6b9d10, transparent)',
        borderBottom: '1px solid var(--border)',
        padding: '6px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-secondary)' }}>
          <Code2 size={12} color="var(--accent)" />
          <span>HTML/CSS/JS likho</span>
          <span style={{ color: 'var(--text-muted)' }}>→</span>
          <Eye size={12} color="var(--success)" />
          <span>Live preview dekho</span>
          <span style={{ color: 'var(--text-muted)' }}>→</span>
          <Download size={12} color="var(--accent-secondary)" />
          <span>WordPress Plugin download karo</span>
          <span style={{ color: 'var(--text-muted)' }}>→</span>
          <Zap size={12} color="#eab308" />
          <span>Elementor mein widget ke roop mein use karo</span>
        </div>
      </div>

      {/* ── MAIN PANELS ─────────────────────────────────────────────── */}
      <div
        ref={containerRef}
        style={{
          flex: 1,
          display: 'flex',
          overflow: 'hidden',
          gap: 0,
        }}
      >
        {/* Editor Panel */}
        <div style={{
          width: `${editorWidth}%`,
          display: 'flex',
          flexDirection: 'column',
          borderRight: '1px solid var(--border)',
          overflow: 'hidden',
        }}>
          {/* Panel title bar */}
          <div style={{
            background: 'var(--bg-secondary)',
            padding: '6px 16px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexShrink: 0,
          }}>
            <Code2 size={13} color="var(--accent)" />
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              Code Editor
            </span>
          </div>

          <div style={{ flex: 1, overflow: 'hidden' }}>
            <CodeEditor
              html={html}
              css={css}
              js={js}
              onHtmlChange={setHtml}
              onCssChange={setCss}
              onJsChange={setJs}
            />
          </div>
        </div>

        {/* Resize Handle */}
        <div
          className="resize-handle"
          onMouseDown={handleMouseDown}
          title="Drag to resize"
        />

        {/* Preview Panel */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          minWidth: 0,
        }}>
          {/* Panel title bar */}
          <div style={{
            background: 'var(--bg-secondary)',
            padding: '6px 16px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexShrink: 0,
          }}>
            <Eye size={13} color="var(--success)" />
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              Live Preview
            </span>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="status-dot live" />
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Auto-refresh</span>
            </div>
          </div>

          <div style={{ flex: 1, overflow: 'hidden' }}>
            <LivePreview html={html} css={css} js={js} />
          </div>
        </div>
      </div>

      {/* ── BOTTOM STATUS BAR ───────────────────────────────────────── */}
      <div style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border)',
        padding: '4px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        flexShrink: 0,
        height: 28,
      }}>
        <span style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
          HTML: {html.split('\n').length}L  CSS: {css.split('\n').length}L  JS: {js.split('\n').length}L
        </span>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
          WP Plugin Builder • Elementor Widget Generator
        </span>
      </div>

      {/* ── TOAST NOTIFICATIONS ─────────────────────────────────────── */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
}
