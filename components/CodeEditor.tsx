'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false })

interface CodeEditorProps {
  html: string
  css: string
  js: string
  onHtmlChange: (v: string) => void
  onCssChange: (v: string) => void
  onJsChange: (v: string) => void
}

type TabType = 'html' | 'css' | 'js'

const TABS: { id: TabType; label: string; color: string; lang: string }[] = [
  { id: 'html', label: 'HTML', color: '#f97316', lang: 'html' },
  { id: 'css', label: 'CSS', color: '#3b82f6', lang: 'css' },
  { id: 'js', label: 'JavaScript', color: '#eab308', lang: 'javascript' },
]

export default function CodeEditor({
  html, css, js,
  onHtmlChange, onCssChange, onJsChange,
}: CodeEditorProps) {
  const [activeTab, setActiveTab] = useState<TabType>('html')

  const getValue = () => {
    if (activeTab === 'html') return html
    if (activeTab === 'css') return css
    return js
  }

  const handleChange = (val: string | undefined) => {
    const v = val ?? ''
    if (activeTab === 'html') onHtmlChange(v)
    else if (activeTab === 'css') onCssChange(v)
    else onJsChange(v)
  }

  const activeLang = TABS.find(t => t.id === activeTab)?.lang ?? 'html'
  const activeColor = TABS.find(t => t.id === activeTab)?.color ?? '#fff'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Tab Bar */}
      <div className="panel-header" style={{ gap: 0 }}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            className="tab-btn"
            onClick={() => setActiveTab(tab.id)}
            style={{
              color: activeTab === tab.id ? tab.color : 'var(--text-muted)',
              borderBottomColor: activeTab === tab.id ? tab.color : 'transparent',
              background: activeTab === tab.id ? `${tab.color}10` : 'transparent',
            }}
          >
            {tab.label}
          </button>
        ))}

        {/* Line count badge */}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            fontSize: 11,
            color: 'var(--text-muted)',
            fontFamily: 'JetBrains Mono, monospace',
          }}>
            {getValue().split('\n').length} lines
          </span>
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: activeColor, opacity: 0.8,
            boxShadow: `0 0 6px ${activeColor}`,
          }} />
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="panel-body">
        <MonacoEditor
          height="100%"
          language={activeLang}
          value={getValue()}
          onChange={handleChange}
          theme="vs-dark"
          options={{
            fontSize: 14,
            fontFamily: 'JetBrains Mono, Fira Code, monospace',
            fontLigatures: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            lineNumbers: 'on',
            tabSize: 2,
            wordWrap: 'on',
            automaticLayout: true,
            padding: { top: 16, bottom: 16 },
            smoothScrolling: true,
            cursorBlinking: 'phase',
            renderLineHighlight: 'gutter',
            bracketPairColorization: { enabled: true },
            formatOnPaste: true,
          }}
        />
      </div>
    </div>
  )
}
