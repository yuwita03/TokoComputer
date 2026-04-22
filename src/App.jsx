import './style.css'
import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import { CartProvider } from './components/context/CartContext'
import Purchase from './components/Purchase'

function App() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/purchase" element={<Purchase/>} />
      </Routes>
    </CartProvider>
  )
}

export default App