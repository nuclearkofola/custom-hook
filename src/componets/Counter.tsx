import { useCounter } from '../hooks/useCounter'

export function Counter() {


    
// verze pro pole
//   const [count1, handlePlus1, handleMinus1] = useCounter()
//   const [count2, handlePlus2, handleMinus2] = useCounter()   



// verze pro objekt
  const counter1 = useCounter(7)
  const counter2 = useCounter(25)

  return (
    <>
      <h1>Počet kliknutí: {counter1.count}</h1>
      <button onClick={counter1.handlePlus}>Zvětšit +1</button>
      <button onClick={counter1.handleMinus}>Zmenšit -1</button>

      <h1>Počet kliknutí: {counter2.count}</h1>
      <button onClick={counter2.handlePlus}>Zvětšit +1</button>
      <button onClick={counter2.handleMinus}>Zmenšit -1</button>
    </>
  )
}
