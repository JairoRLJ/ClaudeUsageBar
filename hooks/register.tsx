import { atom, read, update } from 'claude-code'
import type { Register, SessionUsage } from 'claude-code'

import type { Snap } from '../types'

const snap = atom({ plugin: 'claude-usage-bar', key: 'snap' } as const, null)
const tick = atom({ plugin: 'claude-usage-bar', key: 'tick' } as const, 0)
const isHidden = atom({ plugin: 'claude-usage-bar', key: 'isHidden' } as const, false)

const toSnap = (u: Pick<SessionUsage, 'context' | 'rateLimits' | 'promptCache'>): Snap => {
  const win = (kind: string) => {
    const r = u.rateLimits.find(l => l.kind === kind)
    return r ? { pct: r.percentUsed, resetsAt: r.resetsAt } : null
  }
  return {
    contextPct: u.context.percent ?? null,
    fiveHour: win('five_hour'),
    week: win('seven_day'),
    cacheExpiresAt: u.promptCache?.isWarm ? (u.promptCache.expiresAt ?? null) : null,
    cacheTtlMs: u.promptCache?.ttl === '1h' ? 3_600_000 : 300_000,
  }
}

const STRINGS = {
  pt: {
    context: 'Contexto', session: 'Sessão 5h', week: 'Semana', cache: 'Cache',
    windowUsed: 'da janela usada', renews: 'renova', renewsIn: 'renova em', left: 'restantes',
    slow: 'Desempenho reduzido!', slowShort: 'desempenho reduzido', used: 'usado',
    expand: 'Expandir', collapse: 'Recolher',
  },
  en: {
    context: 'Context', session: '5h session', week: 'Week', cache: 'Cache',
    windowUsed: 'of window used', renews: 'resets', renewsIn: 'resets in', left: 'left',
    slow: 'Reduced performance!', slowShort: 'reduced performance', used: 'used',
    expand: 'Expand', collapse: 'Collapse',
  },
}

// "auto": português se o sistema estiver em português, senão inglês.
const pickLang = (opt: unknown): keyof typeof STRINGS => {
  if (opt === 'pt' || opt === 'en') return opt
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase().startsWith('pt') ? 'pt' : 'en'
  } catch {
    return 'en'
  }
}

const ORANGE = '#f28c28' // destaque do cache expirado

const tone = (pct: number) => (pct >= 80 ? 'error' : pct >= 50 ? 'warning' : 'success')

const hhmm = (iso?: string) => {
  if (!iso) return ''
  const d = new Date(iso)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

const inDaysHours = (iso: string | undefined, now: number) => {
  if (!iso) return ''
  const h = Math.max(0, Math.floor((Date.parse(iso) - now) / 3_600_000))
  return h >= 24 ? `${Math.floor(h / 24)}d ${h % 24}h` : `${h}h`
}

export const register: Register = (on, options) => {
  const t = STRINGS[pickLang(options.language)]

  on('session.start', async ($, e, next) => {
    // shortcut: refresca a cada 30s para o tempo do cache; os % só mudam quando chega uma resposta da API
    $.clock.every(30_000, async () => {
      const u = await $.session.usage()
      await update($, snap, () => toSnap(u))
      await update($, tick, t => t + 1)
    })
    const u = await $.session.usage()
    await update($, snap, () => toSnap(u))
    return next(e)
  })

  on('session.measure', async ($, e, next) => {
    await update($, snap, () => toSnap(e))
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const s = await read($, snap)
    await read($, tick)
    if (e.props.hasSurvey || s === null) return next(e)

    const now = await $.clock.now()
    const { Box, Text, Button } = $.ui.resolve(e)
    const hidden = await read($, isHidden)
    const toggle = (
      <Box key="toggle-col" flexShrink={0} justifyContent="center" alignItems="center" paddingX="xs" borderStyle={hidden ? undefined : 'round'} borderColor="promptBorder">
        <Button key="toggle" plain label={hidden ? t.expand : t.collapse} onPress={() => update($, isHidden, v => !v)}>
          <Text bold color="#4f9cf9">{hidden ? '⊞' : '⊟'}</Text>
        </Button>
      </Box>
    )

    // Cores do tema escuro do app: o Svg é desenhado isolado e não lê o tema.
    const hex: Record<string, string> = { success: '#4eba65', warning: '#ffc107', error: '#ff6b80', suggestion: '#b1b9f9' }
    const els = $.ui.resolve(e)
    const Svg = 'Svg' in els ? els.Svg : undefined // o terminal não tem Svg

    // Barra de 4px: parte usada cheia; o resto pontilhado na mesma cor, como o ░ da 1.0.
    const bar = (pct: number, color: string, key: string) => {
      const w = Math.round(Math.max(0, Math.min(100, pct)))
      const c = hex[color] ?? color
      if (!Svg) {
        return (
          <Box key={key} height={1} flexDirection="row" backgroundColor="subtle" overflow="hidden">
            <Box height={1} width={`${w}%`} backgroundColor={color} />
          </Box>
        )
      }
      const source =
        `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="4" viewBox="0 0 100 4" preserveAspectRatio="none">` +
        `<defs><pattern id="p" width="1.2" height="2" patternUnits="userSpaceOnUse">` +
        `<rect width="0.6" height="1" fill="${c}"/><rect x="0.6" y="1" width="0.6" height="1" fill="${c}"/></pattern></defs>` +
        `<rect x="0" y="0" width="100" height="4" fill="url(#p)" opacity="0.45"/>` +
        `<rect x="0" y="0" width="${w}" height="4" fill="${c}"/></svg>`
      return (
        <Box key={key} flexDirection="column" overflow="hidden">
          <Svg source={source} alt={`${w}% ${t.used}`} height={4} />
        </Box>
      )
    }

    // largura de 21% (4 colunas + botão): sem ela a imagem SVG de 1000px estica o cartão e quebra as colunas
    const card = (key: string, label: string, big: string, color: string, pct: number, sub: string, isAlert = false) => (
      <Box key={key} flexDirection="column" flexGrow={1} flexShrink={1} width="21%" minWidth={14} gap="xs" paddingX="sm" paddingY="xs" borderStyle="round" borderColor="promptBorder">
        <Box flexDirection="row" justifyContent="space-between" alignItems="flex-end">
          <Text size="caption" dimColor>{label}</Text>
          <Text size="heading" weight="semibold" tabular color={color}>{big}</Text>
        </Box>
        {bar(pct, color, `${key}-bar`)}
        {isAlert ? (
          <Box flexDirection="row">
            <Text size="caption" weight="bold" color="#1a1a1a" backgroundColor={ORANGE}>{` ${sub} `}</Text>
          </Box>
        ) : (
          <Text size="caption" dimColor wrap="truncate-end">{sub || ' '}</Text>
        )}
      </Box>
    )

    if (hidden) {
      const item = (key: string, label: string, value: string, color: string) => (
        <Text key={key} size="caption" tabular>
          <Text dimColor>{label} </Text>
          <Text color={color} weight="semibold">{value}</Text>
        </Text>
      )
      const items = []
      if (s.contextPct !== null) items.push(item('c', t.context, `${Math.round(s.contextPct)}%`, tone(s.contextPct)))
      if (s.fiveHour) items.push(item('h', t.session, `${Math.round(s.fiveHour.pct)}%`, tone(s.fiveHour.pct)))
      if (s.week) items.push(item('w', t.week, `${Math.round(s.week.pct)}%`, tone(s.week.pct)))
      const left = s.cacheExpiresAt ? Math.ceil(Math.max(0, s.cacheExpiresAt - now) / 60_000) : 0
      items.push(left > 0
        ? item('k', t.cache, `${left}min`, left <= 5 ? 'warning' : 'success')
        : item('k', t.cache, `💤 (${t.slowShort})`, ORANGE))
      return (
        <Box flexDirection="row" alignItems="center" gap="md" flexWrap="wrap">
          {toggle}
          {items}
        </Box>
      )
    }

    const cards = []
    if (s.contextPct !== null) {
      cards.push(card('ctx', t.context, `${Math.round(s.contextPct)}%`, tone(s.contextPct), s.contextPct, t.windowUsed))
    }
    if (s.fiveHour) {
      const p = s.fiveHour.pct
      cards.push(card('5h', t.session, `${Math.round(p)}%`, tone(p), p,
        s.fiveHour.resetsAt ? `${t.renews} ${hhmm(s.fiveHour.resetsAt)}` : ''))
    }
    if (s.week) {
      const p = s.week.pct
      cards.push(card('week', t.week, `${Math.round(p)}%`, tone(p), p,
        s.week.resetsAt ? `${t.renewsIn} ${inDaysHours(s.week.resetsAt, now)}` : ''))
    }
    const leftMs = s.cacheExpiresAt ? Math.max(0, s.cacheExpiresAt - now) : 0
    const min = Math.ceil(leftMs / 60_000)
    cards.push(min > 0
      ? card('cache', t.cache, '⌛', min <= 5 ? 'warning' : 'success', (leftMs / s.cacheTtlMs) * 100, `${min}min ${t.left}`)
      : card('cache', t.cache, '💤', ORANGE, 0, t.slow, true))

    return (
      <Box flexDirection="row" flexWrap="wrap" gap="sm">
        {toggle}
        {cards}
      </Box>
    )
  })
}
