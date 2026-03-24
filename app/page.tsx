'use client'

import { useState } from 'react'
import { BoardView }     from '@/components/BoardView'
import { LoadingScreen } from '@/components/LoadingScreen'

export default function Page() {
  const [done, setDone] = useState(false)
  return done
    ? <BoardView />
    : <LoadingScreen onDone={() => setDone(true)} />
}
