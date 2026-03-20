import { Routes, Route, BrowserRouter } from 'react-router-dom'
import './App.css'
import './styles/common.css'
import Navbar from './component/layout/Navbar'
import Landing from './component/pages/landing'
BrowserRouter
function App() {

  return (
    <div className="app-container">
      <Navbar />
         <Landing />
    </div>
  )
}

export default App
