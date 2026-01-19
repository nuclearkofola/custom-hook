import { useState } from 'react'

export function useCounter(initialValue: number) {
  const [count, setCount] = useState<number>(initialValue)

  const handlePlus = () => {
    setCount(cnt => cnt + 1)
  }

  const handleMinus = () => {
    setCount(cnt => cnt - 1)
  }

  // return [count, handlePlus] as [number, () => void];
  // vrací pole s přesným typem  - číslo a funkcí

  return { count, handlePlus, handleMinus }
  // nemušíš používat přesné pořadí jako v poli, zjednodušení vlasnost:hodnota - když jsou stejne názvy
}