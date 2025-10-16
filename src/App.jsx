import { useState } from 'react'
import Welcome from './Welcome'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Welcome name="Kaushik" />
        <Welcome name="Deepak" />
      </div>
    </>
  )
}

export default App
