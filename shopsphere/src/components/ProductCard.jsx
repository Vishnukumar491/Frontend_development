
import { Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";
import "../styles/ProductCard.css";

function ProductCard({ product }) {

    const originalPrice =
        product.price / (1 - product.discountPercentage / 100);

    return (

        <div className="product-card">

            <div className="product-image">

                <img
                    src={product.thumbnail}
                    alt={product.title}
                />

                <span className="discount-badge">
                    {Math.round(product.discountPercentage)}% OFF
                </span>

            </div>

            <div className="product-info">

                <span className="product-category">
                    {product.category}
                </span>

                <h3>{product.title}</h3>

                <div className="product-rating">
                    <Star
                        size={16}
                        fill="#FFC857"
                        color="#FFC857"
                    />
                    <span>{product.rating}</span>
                </div>

                <div className="product-price">

                    <strong>
                        ${product.price.toFixed(2)}
                    </strong>

                    <span>
                        ${originalPrice.toFixed(2)}
                    </span>

                </div>

                <Link
                    to={`/products/${product.id}`}
                    className="product-btn"
                >
                    <ShoppingCart size={17} />
                    View Details
                </Link>

            </div>

        </div>
    );
}

export default ProductCard;
