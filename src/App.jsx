import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>SHORT THE URL</h1>
      <p style={{textAlign:"center"}}>This make us to short</p>
        
        <div>
          <textarea placeholder='Enter Url'></textarea><br></br>
          <button style={{padding:"10px 20px",backgroundColor:"black",color:"white"}}>SHORTEN</button>
        <div style={{textalign:"center"}}>
        <p>This page will help you to shorten the url and help others to shorten the things what we want to short!</p>
      </div>
      </div>
      
    </>
  )
}

export default App