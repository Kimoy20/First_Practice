'use client'

import { useEffect } from 'react'

type ThemeMode = 'light' | 'dark' | 'auto'

type StoredSettings = {
  appearance?: {
    theme?: ThemeMode
    compactMode?: boolean
  }
}

const SETTINGS_STORAGE_KEY = 'mpm_settings_v1'

function getSystemPrefersDark(): boolean {
  return window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ?? false
}

function applyTheme(theme: ThemeMode) {
  const root = document.documentElement
  const resolved = theme === 'auto' ? (getSystemPrefersDark() ? 'dark' : 'light') : theme
  if (resolved === 'dark') root.classList.add('dark')
  else root.classList.remove('dark')
}

function applyCompactMode(enabled: boolean) {
  if (enabled) document.body.classList.add('compact-mode')
  else document.body.classList.remove('compact-mode')
}

export default function ThemeBootstrap() {
  useEffect(() => {
    let theme: ThemeMode = 'light'
    let compactMode = false

    try {
      const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as StoredSettings
        if (parsed.appearance?.theme) theme = parsed.appearance.theme
        if (typeof parsed.appearance?.compactMode === 'boolean') compactMode = parsed.appearance.compactMode
      }
    } catch {
      // ignore
    }

    applyTheme(theme)
    applyCompactMode(compactMode)

    if (theme === 'auto') {
      const mql = window.matchMedia?.('(prefers-color-scheme: dark)')
      const handler = () => applyTheme('auto')
      mql?.addEventListener?.('change', handler)
      return () => mql?.removeEventListener?.('change', handler)
    }
  }, [])

  return null
}
