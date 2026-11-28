import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { useStdin } from './ink'
import { T } from '../i18n'

export type ThemeMode = 'dark' | 'light'
export type ThemeSetting = 'auto' | ThemeMode

export const THEMES: { code: ThemeSetting; label: string }[] = [
  { code: 'auto', label: T('自動（跟隨終端機配色）') },
  { code: 'dark', label: T('深色') },
  { code: 'light', label: T('淺色') },
]

export type Palette = {
  royal: `#${string}`
  sky: `#${string}`
  ice: `#${string}`
  brand: `#${string}`
  accent: `#${string}`
  ok: `#${string}`
  warn: `#${string}`
  err: `#${string}`
  dim: `#${string}`
  text: `#${string}`
  ivory: `#${string}`
  rule: `#${string}`
  beige: `#${string}`
  beigeDim: `#${string}`
  beigeFaint: `#${string}`
  ink: `#${string}`
  rose: `#${string}`
  roseDim: `#${string}`
  roseFaint: `#${string}`
  roseInk: `#${string}`
  info: `#${string}`
  track: `#${string}`
  chatLine: `#${string}`
  chatInk: `#${string}`
  chatHint: `#${string}`
  pipNavy: `#${string}`
  pipFace: `#${string}`
  pipBelly: `#${string}`
  pipBeak: `#${string}`
  pipFeet: `#${string}`
}

// 深色主題：寶藍 → 天藍 → 淡冰藍的漸層。數值取「偏綠版」與「偏紫版」的中間值。金色只用在任務卡與重點。
export const DARK_PALETTE: Palette = {
  royal: '#2878E8', // 寶藍
  sky: '#47B8E8', // 天藍（微帶青）
  ice: '#B8E4F0', // 淡冰藍
  brand: '#47B8E8',
  accent: '#FFC845', // 黃金色
  ok: '#98DAEA',
  warn: '#FFC845',
  err: '#FF7A90',
  dim: '#7F9FB9',
  text: '#E7F6FA',
  ivory: '#F6F2E2', // 象牙白：輸入框文字
  rule: '#8F8B7F', // 輸入框上下橫線：象牙白調暗，降低存在感
  beige: '#F6F2E2', // 象牙白（popup 與輸入框統一）
  beigeDim: '#B9B6A8', // 米白的次要文字
  beigeFaint: '#7F7E73',
  ink: '#2B2A24', // 米白底上的深色字
  rose: '#8ED8F7', // 寶石藍（稍微偏青）：popup 主色（變數名沿用 rose）
  roseDim: '#B6E6FA',
  roseFaint: '#7FB1CC',
  roseInk: '#06202E', // 選取反白底上的深色字
  info: '#78C8F0',
  track: '#254459',
  chatLine: '#2F6F94', // 聊天模式的橫線：比天藍暗
  chatInk: '#9CCBDD', // 聊天模式輸入文字
  chatHint: '#5F8EA8', // 聊天模式的提示文字
  pipNavy: '#4BA3F0',
  pipFace: '#F4F6FB',
  pipBelly: '#F4F6FB',
  pipBeak: '#FFB020',
  pipFeet: '#FFB020',
}

// 淺色主題：保留相同的藍金配色性格，調整明度與對比以適配白底／米白底終端機。
export const LIGHT_PALETTE: Palette = {
  royal: '#1858C8', // 深寶藍
  sky: '#0972B0', // 深天藍（淺底清晰可讀）
  ice: '#0B748C', // 深冰青（淺底可讀，同時作漸層終點與玩家對話字色）
  brand: '#0972B0',
  accent: '#B06200', // 琥珀金（淺底高對比）
  ok: '#0B7D78',
  warn: '#B06200',
  err: '#C82348',
  dim: '#586D7E',
  text: '#1A2630', // 深石板墨
  ivory: '#23211C', // 深暖墨：輸入框文字
  rule: '#B2ACA0', // 淺底輸入框橫線
  beige: '#3A362C', // 暖墨（目錄路徑）
  beigeDim: '#6B675C', // 暖灰次要文字
  beigeFaint: '#8A8578',
  ink: '#FBF9F4',
  rose: '#1368A8', // 選單亮條主色／完成標記
  roseDim: '#355E78', // 選單說明文字
  roseFaint: '#5E7C8F', // 選單未選項目
  roseInk: '#FFFFFF', // 亮條底上的白字
  info: '#1678B8',
  track: '#DCE8F2', // 淺冰灰（進度條底軌、指令標籤底色）
  chatLine: '#3A89B8', // 聊天模式的橫線
  chatInk: '#0B557A', // 聊天模式輸入文字
  chatHint: '#54839E', // 聊天模式提示文字
  pipNavy: '#247AD0',
  pipFace: '#FFFFFF',
  pipBelly: '#D0E0EF', // 淺底上仍看得見企鵝白肚
  pipBeak: '#FFBF38', // 畫在深藍臉上，保持明亮
  pipFeet: '#D97706', // 直接畫在淺底上，飽和穩重
}

/** 為了相容預設引用保留的深色色票；UI 元件請使用 usePalette()。 */
export const C = DARK_PALETTE

/** 漸層停駐點（由左至右） */
export const GRADIENT = [DARK_PALETTE.royal, DARK_PALETTE.sky, DARK_PALETTE.ice] as const

export function paletteFor(mode: ThemeMode): Palette {
  return mode === 'light' ? LIGHT_PALETTE : DARK_PALETTE
}

export function gradientFor(palette: Palette): readonly [string, string, string] {
  return [palette.royal, palette.sky, palette.ice]
}

export const PRAISE = [
  T('漂亮！這招你已經會用了。'),
  T('乾淨俐落，連我都學到了。'),
  T('過關！引擎室的燈亮了。'),
  T('就是這樣！下一個挑戰在等你。'),
  T('不錯喔，指令感越來越好了。'),
]

const hex = (s: string): [number, number, number] => [
  parseInt(s.slice(1, 3), 16),
  parseInt(s.slice(3, 5), 16),
  parseInt(s.slice(5, 7), 16),
]

/** 在多個色彩停駐點之間做線性插值，t ∈ [0,1]。 */
export function gradientAt(stops: readonly string[], t: number): `#${string}` {
  if (stops.length === 1) return stops[0]! as `#${string}`
  const x = Math.min(0.9999, Math.max(0, t)) * (stops.length - 1)
  const i = Math.floor(x)
  const f = x - i
  const a = hex(stops[i]!)
  const b = hex(stops[i + 1]!)
  const c = a.map((v, k) => Math.round(v + (b[k]! - v) * f))
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

// ---- 主題偵測與偏好持久化 ----

const SAVE_DIR = (): string => process.env.LBP_SAVE ?? '/save'
const THEME_FILE = (): string => join(SAVE_DIR(), 'theme')
const VALID_SETTINGS = new Set<ThemeSetting>(['auto', 'dark', 'light'])

let cachedSetting: ThemeSetting | null = null
let cachedSystemTheme: ThemeMode | undefined

function readSavedTheme(): ThemeSetting | null {
  try {
    const v = readFileSync(THEME_FILE(), 'utf8').trim()
    return VALID_SETTINGS.has(v as ThemeSetting) ? (v as ThemeSetting) : null
  } catch {
    return null
  }
}

export function currentThemeSetting(): ThemeSetting {
  const env = process.env.LBP_THEME?.trim().toLowerCase()
  if (env && VALID_SETTINGS.has(env as ThemeSetting)) return env as ThemeSetting
  if (cachedSetting === null) cachedSetting = readSavedTheme() ?? 'auto'
  return cachedSetting
}

export function saveThemeSetting(next: ThemeSetting): void {
  cachedSetting = next
  try {
    const dir = SAVE_DIR()
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
    writeFileSync(THEME_FILE(), next)
  } catch {}
}

/** 由 $COLORFGBG 推測終端機深淺（例如 0;15 或 0;7 為淺色）。 */
export function detectFromColorFgBg(value = process.env.COLORFGBG): ThemeMode | undefined {
  if (!value) return undefined
  const parts = value.split(';')
  if (parts.length < 2) return undefined
  const bg = parseInt(parts[parts.length - 1]!, 10)
  if (Number.isNaN(bg)) return undefined
  if (bg >= 232) return bg >= 244 ? 'light' : 'dark'
  return bg === 7 || bg >= 15 ? 'light' : 'dark'
}

export function getSystemTheme(): ThemeMode {
  if (cachedSystemTheme === undefined) {
    cachedSystemTheme = detectFromColorFgBg() ?? 'dark'
  }
  return cachedSystemTheme
}

export function setCachedSystemTheme(mode: ThemeMode): void {
  cachedSystemTheme = mode
}

/** 解析 XParseColor 格式（#RRGGBB 或 rgb:R/G/B）為 8-bit RGB。 */
export function parseOscRgb(spec: string): [number, number, number] | null {
  const s = spec.trim()
  const h = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(s)
  if (h) return [parseInt(h[1]!, 16), parseInt(h[2]!, 16), parseInt(h[3]!, 16)]
  const rgb = /^rgb:([0-9a-f]{1,4})\/([0-9a-f]{1,4})\/([0-9a-f]{1,4})$/i.exec(s)
  if (rgb) {
    const scale = (x: string) => Math.round((parseInt(x, 16) / (16 ** x.length - 1)) * 255)
    return [scale(rgb[1]!), scale(rgb[2]!), scale(rgb[3]!)]
  }
  return null
}

/** 依感知亮度判斷終端機背景為深色或淺色（ITU-R BT.601）。 */
export function classifyLuminance(r: number, g: number, b: number): ThemeMode {
  return 0.299 * r + 0.587 * g + 0.114 * b > 128 ? 'light' : 'dark'
}

const POLL_MS = 3000

type QuerierLike = {
  send: <T extends { type: string }>(q: { request: string; match: (r: { type: string }) => r is T }) => Promise<T | undefined>
  flush: () => Promise<void>
}

const OSC11_QUERY = {
  request: `\x1b]11;?${process.env.TERM_PROGRAM === 'kitty' ? '\x1b\\' : '\x07'}`,
  match: (r: { type: string; code?: number }): r is { type: 'osc'; code: number; data: string } =>
    r.type === 'osc' && r.code === 11,
}

/** 透過 OSC 11 查詢並追蹤終端機實際背景色（支援 Docker PTY 與即時切換深淺）。 */
export function watchSystemTheme(querier: QuerierLike, onChange: (mode: ThemeMode) => void): () => void {
  let cancelled = false
  let timer: ReturnType<typeof setTimeout> | undefined

  async function poll(): Promise<void> {
    if (cancelled) return
    try {
      const [res] = await Promise.all([querier.send(OSC11_QUERY), querier.flush()])
      if (cancelled) return
      if (res) {
        const rgb = parseOscRgb(res.data)
        if (rgb) {
          const mode = classifyLuminance(rgb[0], rgb[1], rgb[2])
          setCachedSystemTheme(mode)
          onChange(mode)
        }
      }
    } catch {}
    if (!cancelled) timer = setTimeout(poll, POLL_MS)
  }

  void poll()
  return () => {
    cancelled = true
    if (timer !== undefined) clearTimeout(timer)
  }
}

// ---- React Context ----

type ThemeCtx = { mode: ThemeMode; palette: Palette }
const ThemeContext = createContext<ThemeCtx>({ mode: 'dark', palette: DARK_PALETTE })

export function ThemeProvider({ setting, children }: { setting: ThemeSetting; children: React.ReactNode }): React.ReactNode {
  const [sysMode, setSysMode] = useState<ThemeMode>(getSystemTheme)
  const { isRawModeSupported, internal_querier } = useStdin()

  useEffect(() => {
    if (setting !== 'auto' || !isRawModeSupported || !internal_querier) return
    setSysMode(getSystemTheme())
    return watchSystemTheme(internal_querier as unknown as QuerierLike, setSysMode)
  }, [setting, isRawModeSupported, internal_querier])

  const mode: ThemeMode = setting === 'auto' ? sysMode : setting
  const value = useMemo<ThemeCtx>(() => ({ mode, palette: paletteFor(mode) }), [mode])
  return React.createElement(ThemeContext.Provider, { value }, children)
}

export function usePalette(): Palette {
  return useContext(ThemeContext).palette
}

export function useThemeMode(): ThemeMode {
  return useContext(ThemeContext).mode
}
