import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import FeaturedProducts from "../components/FeaturedProducts";

function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <CategorySection />
            <FeaturedProducts />
        </>
    );
}

export default Home;