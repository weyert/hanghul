import { describe, expect, it } from 'vitest'
import { nativeCounterNumber, nativeKoreanNumber, sinoKoreanNumber } from '../koreanNumbers'

describe('Korean number helpers', () => {
  it('builds native Korean numbers from 1 to 99', () => {
    expect(nativeKoreanNumber(1)).toBe('하나')
    expect(nativeKoreanNumber(10)).toBe('열')
    expect(nativeKoreanNumber(11)).toBe('열하나')
    expect(nativeKoreanNumber(20)).toBe('스물')
    expect(nativeKoreanNumber(21)).toBe('스물하나')
    expect(nativeKoreanNumber(34)).toBe('서른넷')
    expect(nativeKoreanNumber(58)).toBe('쉰여덟')
    expect(nativeKoreanNumber(99)).toBe('아흔아홉')
    expect(nativeKoreanNumber(100)).toBeUndefined()
  })

  it('applies native counter form changes', () => {
    expect(nativeCounterNumber(1)).toBe('한')
    expect(nativeCounterNumber(2)).toBe('두')
    expect(nativeCounterNumber(3)).toBe('세')
    expect(nativeCounterNumber(4)).toBe('네')
    expect(nativeCounterNumber(5)).toBe('다섯')
    expect(nativeCounterNumber(20)).toBe('스무')
    expect(nativeCounterNumber(21)).toBe('스물한')
    expect(nativeCounterNumber(24)).toBe('스물네')
  })

  it('builds Sino-Korean numbers through ten-thousand groups', () => {
    expect(sinoKoreanNumber(0)).toBe('영')
    expect(sinoKoreanNumber(10)).toBe('십')
    expect(sinoKoreanNumber(11)).toBe('십일')
    expect(sinoKoreanNumber(20)).toBe('이십')
    expect(sinoKoreanNumber(101)).toBe('백일')
    expect(sinoKoreanNumber(250)).toBe('이백오십')
    expect(sinoKoreanNumber(1000)).toBe('천')
    expect(sinoKoreanNumber(10000)).toBe('만')
    expect(sinoKoreanNumber(10001)).toBe('만 일')
    expect(sinoKoreanNumber(12500)).toBe('만 이천오백')
    expect(sinoKoreanNumber(100000)).toBe('십만')
    expect(sinoKoreanNumber(1000000)).toBe('백만')
  })
})
