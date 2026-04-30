import MainCatalog from "../features/catalog/MainCatalog";
import Navbar from "../layouts/Navbar";
import CartSidebar from "../features/cart/CartSidebar";
export default function Catalog(){
    return (
        <div className="min-h-screen flex flex-col">
            <MainCatalog />
            <CartSidebar />
        </div>
    )
}