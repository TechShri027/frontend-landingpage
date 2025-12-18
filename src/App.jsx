import { useState } from 'react'
import Navbar from './Navbar'
import Hero from './Hero'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <Navbar/>
   <Hero/>
   </>
  )
}

export default App
