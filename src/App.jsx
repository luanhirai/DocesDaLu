import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'

import Header from './header/header'
import Home from './home/home'
import Produtos from './products/page'
import Login from './auth/page'


function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/header" element={<Header />} />
        <Route path="/produtos" element={<Produtos/>} />
        <Route path="/login" element={<Login/>} />

      </Routes>
    </Router>
  )
}

export default App
