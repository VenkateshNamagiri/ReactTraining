import React,{useContext} from 'react'
import { Pass } from '../App'

export default function ContextButton() {
    const {theme, setTheme}=useContext(Pass)
  return (
    <div>
      <button onClick={()=>setTheme("black")}>Theme</button>
    </div>
  )
}