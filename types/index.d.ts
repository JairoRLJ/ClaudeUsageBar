export type Snap = {
  contextPct: number | null
  fiveHour: { pct: number; resetsAt?: string } | null
  week: { pct: number; resetsAt?: string } | null
  cacheExpiresAt: number | null
  cacheTtlMs: number
}

declare module 'claude-code' {
  interface PluginState {
    'uso-band': { snap: Snap | null; tick: number; isHidden: boolean }
  }
}
