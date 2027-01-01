import { useEffect, useState } from 'react'
import { PRIZE_EVENT, readPrize } from '../utils/prize'

// بيحدّث كل الأسعار في نفس اللحظة أول ما العجلة تقف
export default function usePrize() {
  const [prize, setPrize] = useState(readPrize)

  useEffect(() => {
    const update = () => setPrize(readPrize())
    window.addEventListener(PRIZE_EVENT, update)
    return () => {
      window.removeEventListener(PRIZE_EVENT, update)
    }
  }, [])

  return prize
}
