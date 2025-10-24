
import { useState, forwardRef, useImperativeHandle, useRef } from "react"

const FancyInput = forwardRef((props, ref) => {

  const inputRef = useRef()
  const [count, setCount] = useState(0)

  useImperativeHandle(ref, () => ({
    focus: (value) => {
      if (count === 4) {
        const colors = ["red", "green", "orange", "pink", "purple", "blue","yellow"];

        const style = ` 4px solid ${colors[value]}`
        inputRef.current.style.border = style;
      }
    },
    countMax: () => {
      if (count < 5) {
        setCount(count + 1)
      }
    }
  }))

  return (
    <div>
      <h1>{count}</h1>
      <input ref={inputRef}  type="text" />
    </div>
  )
})



export default FancyInput;
