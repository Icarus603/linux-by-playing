import { describe, expect, test } from 'bun:test'
import { resolveFeedback } from './game'

describe('resolveFeedback', () => {
  test('returns empty string when check script produces no output', () => {
    expect(resolveFeedback('')).toBe('')
    expect(resolveFeedback('   \n\n  ')).toBe('')
  })

  test('returns the first non-empty line when check prints an explicit error', () => {
    expect(resolveFeedback('金鑰不對。\n')).toBe('金鑰不對。')
    expect(resolveFeedback('\n第一行錯誤\n第二行細節\n')).toBe('第一行錯誤')
  })
})
