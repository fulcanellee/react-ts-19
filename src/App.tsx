import { useState } from 'react'
import { TextSpoiler } from "text-spoiler";
import './App.css'

function App() {
    const [revealed, setRevealed] = useState(false);

  return (
    <>
        <div onClick={() => setRevealed((v) => !v)}>
            <TextSpoiler in={revealed} color="lightcoral">
                The secret is hidden in the dots
            </TextSpoiler>
        </div>
    </>
  )
}

export default App
