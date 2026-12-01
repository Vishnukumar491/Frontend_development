
import "../styles/Hero.css";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

function Hero()
{
    return (
        <section className="hero">
            <div className="hero-content">
                <div className="hero-tag">
                    <Sparkles size={16}/>
                    <span>New Collection 2026</span>
                </div>
                <h1>
                    Discover Your Style.
                    <br/>
                    <span>Shop Your Favourites.</span>
                </h1>
                <p>
                    Explore the latest trends and discover amazing products.
                    Shop your favorites at unbeatable prices.
                </p>
                <div className="hero-buttons">
                    <Link to='/products' className='hero-shop-btn'>
                        Shop Now
                        <ArrowRight size={18}/> 
                    </Link>
                    <Link to="/products" className="hero-explore-btn">
                        Explore Collection
                    </Link>
                </div>         
                <div className="hero-offer">
                    <div>
                        <h2>50%</h2>
                        <span>OFF</span>
                    </div>

                    <p>
                        Special discounts
                        <br />
                        on selected products
                    </p>
                </div>           
            </div>
             <div className="hero-image">

                <div className="hero-discount">
                    <span>UP TO</span>
                    <h2>50%</h2>
                    <p>OFF</p>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85"
                    alt="Latest fashion collection"
                />

                <div className="hero-image-label">
                    <span>✨</span>
                    <div>
                        <h4>Latest Collection</h4>
                        <p>Explore what's new</p>
                    </div>
                </div>

            </div>
        </section>
    );
}
export default Hero;
