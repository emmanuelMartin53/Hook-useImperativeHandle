import { useRef } from 'react'
import FancyInput from './components/FancyInput'
import './App.css'

const App = () => {


  const date = new Date();

  const fancyInputRef = useRef()

  const focusInput = (value) => {
    console.log(value)
    fancyInputRef.current.focus(value)
    fancyInputRef.current.countMax()

    console.log(fancyInputRef.current)
  }

  return (
    <div>
      <FancyInput  ref={fancyInputRef} />
      <button onClick={() => focusInput(date.getDay())}>Cliquez</button>
    </div>
  )
}

export default App
