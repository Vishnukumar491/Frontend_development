import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductDetails from "../src/pages/ProductDetails"
import Home from "./pages/Home";
import Products from "./pages/Products";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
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
                </Routes>
            </CartProvider>
    );
}

export default App;