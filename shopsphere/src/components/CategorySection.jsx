
import "../styles/CategorySection.css";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const categories = [
    {
        id: 1,
        name: "Electronics",
        description: "Explore the latest gadgets",
        slug: "smartphones",
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=600&q=80",
        color: "#EAE4FF"
    },
    {
        id: 2,
        name: "Fashion",
        description: "Discover your new style",
        slug: "mens-shirts",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80",
        color: "#FFE5DE"
    },
    {
        id: 3,
        name: "Beauty",
        description: "Feel beautiful every day",
        slug: "beauty",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80",
        color: "#FFE8F1"
    },
    {
        id: 4,
        name: "Home & Living",
        description: "Make your home beautiful",
        slug: "furniture",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80",
        color: "#E0F4EE"
    }
];

function CategorySection() {

    return (
        <section className="category-section">

            {/* Section Heading */}
            <div className="category-heading">
                <div className="category-sideheading">
                    <span className="category-subtitle">Explore Collections</span>
                    <h2>
                        Shop by <span >Category</span>
                    </h2>
                    <p>Find Everything you need in one place</p>

                </div>
                <Link to='/products'className="category-view-all">
                    View All Products
                    <ArrowUpRight size={18}/>
                </Link>

            </div>
            <div className="category-grid">
                {categories.map((i)=>(
                    <Link
                        to={`/products?category=${i.slug}`}
                        className="category-card"
                        key={i.id}
                        style={{ backgroundColor: i.color }}
                    >
                            <div className="category-info">
                                <h3>{i.name}</h3>
                                <p>{i.description}</p>
                                <span className="category-explore">
                                        Explore <ArrowUpRight size={16} />
                                </span>
                            </div>
                            <img
                                    src={i.image}
                                    alt={i.name}
                                    className="category-image"
                            />
                    </Link>
                ))}
            </div>

        </section>
    );
}

export default CategorySection;