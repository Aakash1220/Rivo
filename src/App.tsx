import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './styles/common.css'
import Navbar from './component/layout/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app-container">
      <Navbar />
    </div>
  )
}

export default App
