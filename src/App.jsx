import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Navbar } from './components/Navbar'
import { Card } from './components/Card'
import { Route, Routes } from 'react-router-dom'
import Layout from './pages/Layout'
import { Home } from './pages/Home'
import About from './pages/About'
import { AddProduct } from './pages/AddProduct'
import { UpdateProduct } from './pages/UpdateProduct'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route element={<Layout/>}>
          <Route path='/' element={<Home />}/>
          <Route path='/about' element={<About />}/>
          <Route path='/add-product' element={<AddProduct />}/>
          <Route path='/edit-product/:id' element={<UpdateProduct />}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
