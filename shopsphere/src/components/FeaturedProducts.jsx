import {useEffect,useState} from "react";
import {Link} from "react-router-dom";
import {Star,ArrowRight,ShoppingCart} from "lucide-react";

import { getFeaturedProducts } from "../services/productService";
import "../styles/FeaturedProducts.css"

function FeaturedProducts()
{
    const [products,setProducts]=useState([]);
    const [loading,setLoading]=useState();
    const [error,setError]=useState("");
    useEffect(()=>{
        const fetchProducts=async()=>{
            try{
                const data=await getFeaturedProducts();
                setProducts(data);
            }
            catch(error)
            {
                console.log(error);
                setError("Unable to load products, please try again.");
            }
            finally{
                setLoading(false);
            }
        }
        fetchProducts();

    },[])
    if(loading)
    {
        return (
            <section className="featured-section">
                <h2>Trending Products</h2>
                <p>Loading Products</p>
            </section>
        );

    }
    if(error)
    {
        return (
            <section className="featured-section">
                <h2>Trending Products</h2>
                <p>{error}</p>
                <button onClick={()=>window.location.reload()}>Try again</button>
            </section>
        );

    }
    return (
        <section className='featured-section'>
            <div className="featured-heading">
                <div>
                    <span className="featured-subtitle">our Top picks</span>
                    <h2>Trending <span>Products</span></h2>
                    <p>Discover products that everyone loves.</p>
                </div>
                <Link to='/products' className="featured-view-all">
                    View All
                    <ArrowRight size={18}/>
                </Link>
            </div>
            <div className="featured-grid">
                {products.map((i)=>(
                    <div className="product-card" key={i.id}>
                        <div className="product-image">
                            <img src={i.thumbnail}
                            alt={i.title}/>
                            <span className="discount-badge">{Math.round(i.discountPercentage)}% OFF</span>
                        </div>
                        <div className="product-info">
                            <span className='product-category'>{i.category}</span>
                            <h3>{i.title}</h3>
                            <div className="product-rating">
                                <Star size={16} fill="#ffc857" color="#ffc857"/>
                                <span>{i.rating}</span>

                            </div>
                            <div className="product-price">
                                    <strong>
                                        ${i.price.toFixed(2)}
                                    </strong>

                                    <span>
                                        ${(i.price / (1 - i.discountPercentage / 100)).toFixed(2)}
                                    </span>
                            </div>
                            <Link to={`/products/${i.id}`} className="product-btn"><ShoppingCart size={17}/> View Details</Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
export default FeaturedProducts;