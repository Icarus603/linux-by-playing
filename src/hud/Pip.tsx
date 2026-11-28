import React from 'react'
import { Box, Text } from './ink'
import { usePalette } from './theme'

// Pip：Kernel-7 號空間站的領航企鵝雛鳥。原創設計。
// 寬 9 欄、高 5 列，只用 ASCII 當眼睛（避免東亞寬度歧義字元造成錯位）。
// 做法：每列拆成「側邊 / 臉 / 翅膀」片段，姿勢只替換變動的片段。

export type PipPose = 'idle' | 'blink' | 'happy' | 'think' | 'wave' | 'sleep' | 'worry' | 'dance1' | 'dance2'

type Look = { eyes: string; beak: string; armsUp: boolean }

const LOOKS: Record<PipPose, Look> = {
  idle: { eyes: 'o o', beak: 'v', armsUp: false },
  blink: { eyes: '- -', beak: 'v', armsUp: false },
  happy: { eyes: '^ ^', beak: 'v', armsUp: true },
  think: { eyes: 'o .', beak: 'v', armsUp: false },
  wave: { eyes: 'o o', beak: 'v', armsUp: true },
  sleep: { eyes: '- -', beak: 'o', armsUp: false },
  worry: { eyes: 'o o', beak: '~', armsUp: false },
  dance1: { eyes: '^ ^', beak: 'o', armsUp: true },
  dance2: { eyes: '^ ^', beak: 'v', armsUp: false },
}

export const PIP_WIDTH = 9
export const PIP_HEIGHT = 5

export function Pip({ pose = 'idle', talking = false }: { pose?: PipPose; talking?: boolean }): React.ReactNode {
  const C = usePalette()
  const look = LOOKS[pose]
  const { eyes, armsUp } = look
  const beak = talking ? (Math.floor(Date.now() / 140) % 2 === 0 ? 'o' : 'v') : look.beak
  const [l, , r] = [eyes[0]!, eyes[1]!, eyes[2]!]
  return (
    <Box flexDirection="column" width={PIP_WIDTH} height={PIP_HEIGHT} flexShrink={0}>
      <Text color={C.pipNavy}>{'  ▄███▄  '}</Text>
      <Text>
        <Text color={C.pipNavy}>{armsUp ? '▗▐█' : ' ▐█'}</Text>
        <Text color={C.pipFace} backgroundColor={C.pipNavy}>{`${l} ${r}`}</Text>
        <Text color={C.pipNavy}>{armsUp ? '█▌▖' : '█▌ '}</Text>
      </Text>
      <Text>
        <Text color={C.pipNavy}>{armsUp ? ' ▐█' : '▗▐█'}</Text>
        <Text color={C.pipBeak} backgroundColor={C.pipNavy}>{` ${beak} `}</Text>
        <Text color={C.pipNavy}>{armsUp ? '█▌ ' : '█▌▖'}</Text>
      </Text>
      <Text>
        <Text color={C.pipNavy}>{' ▝▜'}</Text>
        <Text color={C.pipBelly}>{'███'}</Text>
        <Text color={C.pipNavy}>{'▛▘ '}</Text>
      </Text>
      <Text color={C.pipFeet}>{'  ▀▘ ▝▀  '}</Text>
    </Box>
  )
}

/** 一段動畫：每格 (姿勢, 垂直位移)，每格持續 frameMs。 */
export type Frame = { pose: PipPose; lift: 0 | 1 }
export const JUMP: Frame[] = [
  { pose: 'idle', lift: 0 },
  { pose: 'happy', lift: 1 },
  { pose: 'happy', lift: 1 },
  { pose: 'idle', lift: 0 },
  { pose: 'happy', lift: 1 },
  { pose: 'happy', lift: 1 },
  { pose: 'happy', lift: 0 },
]
