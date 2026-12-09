
import { Link, useNavigate } from "react-router-dom";

import {
    Trash2,
    Plus,
    Minus,
    ShoppingBag,
    ArrowRight,
    ArrowLeft
} from "lucide-react";

import { useCart } from "../context/CartContext";

import "../styles/Cart.css";

function Cart(){
    const {cart,
                cartCount,
                cartTotal,
                addToCart,
                increaseQuantity,
                decreaseQuantity,
                removeFromCart,
                clearCart }=useCart();
    const deliveryCharge = cartTotal >= 500 ? 0 : 10;

    // Final total
    const finalTotal = cartTotal + deliveryCharge;
    if(cart.length===0)
    {
        return (
            <section className="empty-cart">
                <ShoppingBag size={75}/>
                <h2>Your Cart is Empty!</h2>
                <p>Look Like you haven't added anything to your cart yet..</p>
                <Link to="/products" className="continue-shopping">
                    Start Shopping
                    <ArrowRight size={18} />
                </Link>
            </section>
        );
    }
    return (
        <section className="cart-page">
            <div className="cart-heading">
                <h1>Shopping Cart</h1>
                <p>You have {cartCount} items in your cart.</p>
            </div>
            <div className="cart-layout">
                <div className="cart-items">
                    {
                        cart.map((i)=>{
                            return (
                                <div className="cart-item" key={i.id}>
                                    <div className="cart-product-image">
                                        <img src={i.thumbnail} alt={i.title} />
                                    </div>
                                    <div className="cart-product-info">
                                        <h3>{i.title}</h3>
                                        <p>{i.category}</p>
                                        <span>${i.price.toFixed(2)}</span>
                                        <div className="cart-quantity">
                                            <button className="" disabled={i.quantity<=0} onClick={()=>decreaseQuantity(i.id)}>
                                                <Minus size={18}/>
                                            </button>
                                            <strong>{i.quantity}</strong>
                                            <button className="" disabled={i.quantity>=i.stock} onClick={()=>increaseQuantity(i.id)}>
                                                <Plus size={18}/>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="cart-item-actions">
                                        <strong>${Number(i.quantity*i.price).toFixed(2)}</strong>
                                        <button
                                            className="remove-item"
                                            onClick={() => removeFromCart(i.id)}
                                            aria-label={`Remove ${i.title}`}
                                        >
                                            <Trash2 size={19} />
                                        </button>
                                    </div>
                                </div>
                            );
                        })
                    }
                    <Link to="/products" className="back-shopping">
                        ← Continue Shopping
                    </Link>
                </div>
                <div className="cart-summary">
                    <h2>Order Summary</h2>

                    <div className="summary-row">

                        <span>Items ({cartCount})</span>

                        <strong>${cartTotal.toFixed(2)}</strong>

                    </div>

                    <div className="summary-row">

                        <span>Delivery Charge</span>

                        <strong>
                            {deliveryCharge === 0
                                ? "FREE"
                                : `$${deliveryCharge.toFixed(2)}`
                            }
                        </strong>

                    </div>

                    <div className="summary-row">

                        <span>Discount</span>

                        <strong>$0.00</strong>

                    </div>

                    <div className="summary-divider"></div>

                    <div className="summary-total">

                        <span>Total Amount</span>

                        <strong>${finalTotal.toFixed(2)}</strong>

                    </div>

                    <button
                        className="checkout-btn"
                        onClick={() => navigate("/checkout")}
                    >
                        Proceed to Checkout
                        <ArrowRight size={18} />
                    </button>

                    <p className="delivery-note">
                        Free delivery on orders above $500.
                    </p>

                </div>

            </div>
        </section>

    );
}
export default Cart;