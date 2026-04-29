import './style.css'
import { Routes, Route } from 'react-router-dom'
import Home from './components/pages/Home'
import { CartProvider } from './components/features/cart/CartContext'
import Purchase from './components/pages/Purchase'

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