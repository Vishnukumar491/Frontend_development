import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductDetails from "../src/pages/ProductDetails"
import Home from "./pages/Home";
import Products from "./pages/Products";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Cart from "../src/pages/Cart"
function App() {
    return (
            <CartProvider>
                <Navbar/>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route
                        path="/products/:id"
                        element={<ProductDetails />}/>
                    <Route path="/cart" element={<Cart/>}/>
                </Routes>
            </CartProvider>
    );
}

export default App;