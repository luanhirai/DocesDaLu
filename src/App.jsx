import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'

import Header from './header/header'
import Home from './home/home'
import Produtos from './products/page'
import Login from './auth/page'
import NewProdutos from './newProducts/page'


function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/header" element={<Header />} />
        <Route path="/produtos" element={<Produtos/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/NovoProduto" element={<NewProdutos/>} />

      </Routes>
    </Router>
  )
}

export default App
