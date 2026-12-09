import { useParams,useNavigate,Link } from "react-router";
import { useState,useEffect } from "react";
import {ShoppingCart,Heart,Star,Minus,Plus,ArrowLeft} from 'lucide-react'
import { getProductById,getAllProducts} from "../services/productService";
import ProductCard from "../components/ProductCard";
import "../styles/ProductDetails.css"
import {useCart} from "../context/CartContext";

function ProductDetails()
{
    const {addToCart}=useCart();
    const {id}=useParams();
    const navigate=useNavigate();
    const [product,setProduct]=useState(null);
    const [allProducts,setAllProducts]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const [quantity,setQuantity]=useState(1);
    const [selectedImage,setSelectedImage]=useState("");
    useEffect(()=>{
        const getprod=(async(id)=>{
            try{
                setLoading(true);
                setError("");
                setProduct(null);
                setQuantity(1);
                const data=await getProductById(id);
                console.log(data);
                setProduct(data);
                setSelectedImage(data.thumbnail);
                console.log(product);
            }
            catch(error)
            {
                console.log(error);
                setError("Can't able to fetch the product");
            }
            finally{
                setLoading(false);
            }
        })
        getprod(id);
    },[id]);
    useEffect(()=>{
        const fetchAll=async()=>{
            try{
                const data=await getAllProducts();
                setAllProducts(data);
            }
            catch(error)
            {
                console.log("unable to load related products",err);

            }
        }
        fetchAll();
    },[])
    const increaseQuantity = () => {

        if (quantity < product.stock) {
            setQuantity(quantity + 1);
        }

    };

    const decreaseQuantity = () => {

        if (quantity > 1) {
            setQuantity(quantity - 1);
        }

    };

    const handleAddToCart=()=>{
        addToCart(product,quantity);
        alert("prodcut Added to the Cart");
    }
    const handleBuyNow=()=>{
        addToCart(product, quantity);
        navigate("/cart");
    }
    if(loading)
    {
        return <div className="details-message">Loading Products...</div>
    }
    if(error)
    {
        return <div className="details-message">Can't able to fetch the product</div>
    }
    const relatedProducts=allProducts.filter((i)=>(
        i.category===product.category&&i.id!==product.id
    )).slice(0,4);
    return (
        <section className="details-page">
            <div className="details-breadcrumb">
                <Link>Home</Link>
                <span>/</span>
                <Link>Products</Link>
                <span>/</span>
                <span>{product.title}</span>
            </div>
            <div className="details-container">
                <div className="details-images">
                    <div className="main-image">
                        <span className="details-discount">{Math.round(product.discountPercentage)}% OFF</span>
                        <img src={selectedImage} alt={product.title} />
                    </div>
                    <div className="thumbnail-list">
                        {
                            product.images.map((i,index)=>(
                                <button key={index} className={
                                    selectedImage===i?"thumbnail active-thumbnail":"thumbnail"
                                }
                                onClick={()=>setSelectedImage(i)}>
                                    <img src={i} alt={`${product.title}${index+1}`} />
                                </button>
                            ))
                        }
                    </div>
                </div>
                <div className="details-info">
                    <span className="details-category">{product.category}</span>
                    <h2>{product.title}</h2>
                    <div className="details-rating">
                        <Star size={19} fill="#ffc857" color="#ffc857"/>
                        <strong>{product.rating}</strong><span>Customer rating</span>
                    </div>
                    <div className="details-price">
                        <strong>${product.price.toFixed(2)}</strong>
                        <span>${(product.price*100/(100-product.discountPercentage)).toFixed(2)}</span>
                    </div>
                    <p className="details-description">{product.description}</p>
                    <p className="details-stock">{
                        product.stock===0?"out of stock":`✓ ${product.stock} items available`}
                    </p>
                    <p className="details-brand">
                        Brand: <strong>{product.brand||"Generic"}</strong>
                    </p>
                    <div className="quantity-section">
                        <h4>Quantity</h4>
                        <div className="quantity-control">
                            <button onClick={decreaseQuantity}
                                disabled={quantity <= 1}
                                aria-label="Decrease quantity">
                                    <Minus size={16}/>
                            </button>
                            <span>{quantity}</span>
                            <button onClick={increaseQuantity}
                                disabled={quantity >=product.stock}
                                aria-label="Increase quantity">
                                    <Plus size={16}/>
                            </button>
                            
                        </div>

                    </div>
                    <div className="details-button">
                        <button className="add-cart-btn"
                        onClick={handleAddToCart}
                        disabled={product.stock<=0}>
                            <ShoppingCart size={19}/>
                            Add to Cart
                        </button>
                        <button
                            className="buy-now-btn"
                            onClick={handleBuyNow}
                            disabled={product.stock <= 0}
                        >
                            Buy Now
                        </button>
                    </div>
                     <button className="details-wishlist">
                        <Heart size={19} />
                        Add to Wishlist
                    </button>
                </div>
            </div>
            <div className="related-section">
                <h2>Related <span>Products</span></h2>
                <div className="related-grid"> 
                    {
                        relatedProducts.map((i)=>(
                            <ProductCard key={i.id} product={i}/>
                        ))
                    }
                </div>

            </div>
        </section>
    );
}
export default ProductDetails;