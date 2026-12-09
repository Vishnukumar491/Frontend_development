
import "../styles/Navbar.css";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
    ShoppingBag,
    Search,
    Heart,
    ShoppingCart,
    User,
    Menu,
    X,
    Gift
} from "lucide-react";

function Navbar() {
    const {cartCount}=useCart();
    const [search, setSearch] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);

    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        if (search.trim()) {
            navigate(`/products?search=${encodeURIComponent(search)}`);
            setSearch("");
        }
    };

    const handleCategory = (e) => {
        const category = e.target.value;

        if (category) {
            navigate(`/products?category=${category}`);
        }
    };

    return (
        <>
            {/* Announcement Bar */}
            <div className="announcement">
                <p>
                    <Gift size={18} />
                    <span>
                        Mega Sale! Get up to <strong>50% OFF</strong> on selected items.
                    </span>
                </p>

                <NavLink to="/deals">
                    Shop Now →
                </NavLink>
            </div>

            {/* Main Navbar */}
            <nav className="navbar">

                {/* Logo */}
                <NavLink to="/" className="Nav-logo">
                    <ShoppingBag size={35} />
                    <h2>Shop<span>Sphere</span></h2>
                </NavLink>

                {/* Hamburger */}
                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                >
                    {menuOpen ? <X /> : <Menu />}
                </button>

                {/* Navigation Links */}
                <div className={`Nav-link ${menuOpen ? "show-menu" : ""}`}>

                    <NavLink to="/" end onClick={() => setMenuOpen(false)}>
                        Home
                    </NavLink>

                    <NavLink to="/products" onClick={() => setMenuOpen(false)}>
                        Shop
                    </NavLink>

                    <select
                        defaultValue=""
                        onChange={handleCategory}
                    >
                        <option value="" disabled>Categories</option>
                        <option value="beauty">Beauty</option>
                        <option value="fragrances">Fragrances</option>
                        <option value="furniture">Furniture</option>
                        <option value="groceries">Groceries</option>
                        <option value="smartphones">Smartphones</option>
                        <option value="laptops">Laptops</option>
                    </select>

                    <NavLink to="/deals" onClick={() => setMenuOpen(false)}>
                        Deals
                    </NavLink>

                    <NavLink to="/about" onClick={() => setMenuOpen(false)}>
                        About
                    </NavLink>

                </div>

                {/* Utilities */}
                <div className="Nav-utilities">

                    <form className="search-box" onSubmit={handleSearch}>
                        <Search size={20} />

                        <input
                            type="text"
                            placeholder="Search for products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </form>

                    <NavLink to="/wishlist" className="utility-icon" aria-label="Wishlist">
                        <Heart size={23} />
                    </NavLink>

                    <NavLink to="/cart" className="utility-icon cart-icon" aria-label={`cart with ${cartCount} items`}>
                        <ShoppingCart size={24} />
                        <span className="cart-count">{cartCount}</span>
                    </NavLink>

                    <NavLink to="/login" className="login-btn">
                        <User size={19} />
                        Login
                    </NavLink>

                    <NavLink to="/signup" className="signup-btn">
                        Sign Up
                    </NavLink>

                </div>

            </nav>
        </>
    );
}

export default Navbar;
