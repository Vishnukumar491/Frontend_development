import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import FeaturedProducts from "../components/FeaturedProducts";

function Home() {
    return (
        <>
            <Hero />
            <CategorySection />
            <FeaturedProducts />
        </>
    );
}

export default Home;