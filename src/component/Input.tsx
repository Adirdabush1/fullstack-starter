import {useRef} from 'react'

export default function Input() {
    const inputRef = useRef<HTMLInputElement>(null)
  return (
    <div>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>מקד שדה קלט</button>
    </div>
  )
}
