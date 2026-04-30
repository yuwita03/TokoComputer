import './style.css'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Home from './components/pages/Home'
import { CartProvider } from './components/features/cart/CartContext'
import Catalog from './components/pages/Catalog'
import Layout from './components/Layoout'
import Contacts from './components/pages/Contacts'
function App() {
  return (
    <CartProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog/>} />
          <Route path="/contact" element={<Contacts/>} />
        </Route>
      </Routes>
    </CartProvider>
  )
}

export default App