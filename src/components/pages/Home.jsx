import Navbar from '../layouts/Navbar'
import Hero from '../layouts/Hero'
import Carousel from '../utils/Carousel'
import Desc from '../utils/Desc'
import ProductList from '../features/products/ProductList'
import Footer from '../layouts/Footer'
import CartSidebar from '../features/cart/CartSidebar'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      
      <Navbar />

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4">
          
          <Hero />

          <div className="mt-6">
            <div className="h-[500px]">
              <div className="grid grid-cols-4 grid-rows-2 gap-4 h-full">
                <Carousel className="col-span-3 row-span-2" />
                <Carousel />
                <Carousel />
              </div>
            </div>
          </div>

          <Desc />
          <ProductList />

        </div>
      </main>

      {/* ✅ INI YANG KURANG */}
      <CartSidebar />

      <Footer />
    </div>
  )
}