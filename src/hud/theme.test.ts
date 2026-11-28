import { afterEach, describe, expect, test } from 'bun:test'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  DARK_PALETTE,
  LIGHT_PALETTE,
  classifyLuminance,
  currentThemeSetting,
  detectFromColorFgBg,
  gradientAt,
  gradientFor,
  paletteFor,
  parseOscRgb,
  saveThemeSetting,
  watchSystemTheme,
} from './theme'

function luminance(hexColor: string): number {
  const ch = [0, 1, 2].map((i) => {
    const v = parseInt(hexColor.slice(1 + i * 2, 3 + i * 2), 16) / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * ch[0]! + 0.7152 * ch[1]! + 0.0722 * ch[2]!
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = luminance(fg)
  const l2 = luminance(bg)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

describe('parseOscRgb', () => {
  test('parses #RRGGBB and rgb:rrrr/gggg/bbbb', () => {
    expect(parseOscRgb('#FBF7EE')).toEqual([251, 247, 238])
    expect(parseOscRgb('rgb:ffff/ffff/ffff')).toEqual([255, 255, 255])
    expect(parseOscRgb('rgb:0000/0000/0000')).toEqual([0, 0, 0])
    expect(parseOscRgb('rgb:fbf7/f7ee/eeee')).toEqual([251, 247, 238])
    expect(parseOscRgb('rgb:f/0/8')).toEqual([255, 0, 136])
    expect(parseOscRgb('invalid')).toBeNull()
  })
})

describe('classifyLuminance', () => {
  test('classifies light and dark terminal backgrounds', () => {
    expect(classifyLuminance(255, 255, 255)).toBe('light')
    expect(classifyLuminance(251, 247, 238)).toBe('light')
    expect(classifyLuminance(0, 0, 0)).toBe('dark')
    expect(classifyLuminance(30, 32, 40)).toBe('dark')
  })
})

describe('detectFromColorFgBg', () => {
  test('detects ANSI and 256-color background indices', () => {
    expect(detectFromColorFgBg('0;15')).toBe('light')
    expect(detectFromColorFgBg('0;7')).toBe('light')
    expect(detectFromColorFgBg('15;0')).toBe('dark')
    expect(detectFromColorFgBg('15;default;0')).toBe('dark')
    expect(detectFromColorFgBg('0;8')).toBe('dark')
    expect(detectFromColorFgBg('0;255')).toBe('light')
    expect(detectFromColorFgBg('0;232')).toBe('dark')
    expect(detectFromColorFgBg('default;default')).toBeUndefined()
    expect(detectFromColorFgBg(undefined)).toBeUndefined()
  })
})

describe('palettes & contrast', () => {
  test('light palette text tokens are clearly readable on light terminal backgrounds', () => {
    const lightBgs = ['#FFFFFF', '#FBF7EE']
    const textKeys = [
      'text',
      'dim',
      'ivory',
      'beige',
      'beigeDim',
      'royal',
      'sky',
      'ice',
      'accent',
      'ok',
      'warn',
      'err',
      'rose',
      'roseDim',
      'roseFaint',
      'chatInk',
    ] as const
    for (const bg of lightBgs) {
      for (const k of textKeys) {
        expect(contrastRatio(LIGHT_PALETTE[k], bg), `${k} on ${bg}`).toBeGreaterThanOrEqual(4.0)
      }
    }
    expect(contrastRatio(LIGHT_PALETTE.roseInk, LIGHT_PALETTE.rose)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(LIGHT_PALETTE.sky, LIGHT_PALETTE.track)).toBeGreaterThanOrEqual(4.0)
    expect(contrastRatio(LIGHT_PALETTE.pipBelly, '#FBF7EE')).toBeGreaterThan(1.2)
  })

  test('paletteFor and gradientFor select matching theme palette', () => {
    expect(paletteFor('dark')).toBe(DARK_PALETTE)
    expect(paletteFor('light')).toBe(LIGHT_PALETTE)
    expect(gradientAt(gradientFor(LIGHT_PALETTE), 0).toUpperCase()).toBe(LIGHT_PALETTE.royal)
  })
})

describe('watchSystemTheme', () => {
  test('updates theme from OSC 11 response and stops on cleanup', async () => {
    const responses = ['rgb:fbf7/f7ee/eeee']
    const querier = {
      async send() {
        const data = responses.shift()
        return data ? ({ type: 'osc', code: 11, data } as never) : undefined
      },
      async flush() {},
    }
    const seen: string[] = []
    const stop = watchSystemTheme(querier, (m) => seen.push(m))
    await new Promise((r) => setTimeout(r, 20))
    stop()
    expect(seen).toEqual(['light'])
  })
})

describe('theme preference persistence', () => {
  const prevSave = process.env.LBP_SAVE
  const prevTheme = process.env.LBP_THEME
  let dir = ''

  afterEach(() => {
    if (prevSave === undefined) delete process.env.LBP_SAVE
    else process.env.LBP_SAVE = prevSave
    if (prevTheme === undefined) delete process.env.LBP_THEME
    else process.env.LBP_THEME = prevTheme
    if (dir) rmSync(dir, { recursive: true, force: true })
    dir = ''
  })

  test('persists theme setting and respects LBP_THEME override', () => {
    dir = mkdtempSync(join(tmpdir(), 'lbp-theme-'))
    process.env.LBP_SAVE = dir
    delete process.env.LBP_THEME
    saveThemeSetting('light')
    expect(currentThemeSetting()).toBe('light')
    saveThemeSetting('auto')
    expect(currentThemeSetting()).toBe('auto')
    process.env.LBP_THEME = 'dark'
    expect(currentThemeSetting()).toBe('dark')
  })
})
