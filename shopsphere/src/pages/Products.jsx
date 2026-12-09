import {useEffect,useState} from "react";
import ProductCard from "../components/ProductCard";
import { useSearchParams } from "react-router";
import { getAllProducts } from "../services/productService";
import { Search,SlidersHorizontal } from "lucide-react";
import "../styles/Products.css"
function Products()
{
    const [products,setProduct]=useState([]);
    const [error,setError]=useState();
    const [loading,setLoading]=useState();
    const [searchParams,setSearchParams]=useSearchParams();

    const [search,setSearch]=useState(searchParams.get("search")||"");

    const [category,setCategory]=useState(searchParams.get("category")||"all")

    const [maxPrice,setMaxPrice]=useState(2000);
    
    const [sort,setSort]=useState("default");
    useEffect(()=>{
        const getprdo=async ()=>{
            try{
                const prod=await getAllProducts();
                setProduct(prod);
            }
            catch(error)
            {
                console.log(error);
                setError("Can't Able to fetch the products");
            }
            finally{
                setLoading(false);
            }
        }
        getprdo();
    },[])
    useEffect(()=>{
        const params={};
        if(search.trim())
        {
            params.search=search;
        }
        if(category!=="all")
        {
            params.category=category;
        }
        setSearchParams(params,{replace:true});
    },[search,category,setSearchParams])

    const categories=[
        "all",
        ...new Set(products.map((i)=>(i.category)))
    ];
    let filteredProducts=products.filter((i)=>{
        const matchesSearch=i.title.toLowerCase().includes(search.toLowerCase());
        const matchesCategory=category==="all"||i.category===category;
        const matchesPrice=i.price<=maxPrice;
        return matchesSearch&&matchesCategory&&matchesPrice;
    })
    if(sort==="low-high")
    {
        filteredProducts.sort((a,b)=>a.price-b.price);
    }
    else if(sort==="high-low")
    {
        filteredProducts.sort((a,b)=>b.price-a.price);
    }
    else if(sort==="rating")
    {
        filteredProducts.sort((a,b)=>b.rating-a.rating);
    }

    if(loading)
    {
        return <h2 className="products-message">Loading products....</h2>
    }
    if(error)
    {
         return <h2 className="products-message">{error}</h2>
    }
    return (
        <section className="products-page">
            <div className="products-header">
                <span>Our Collection</span>
                <h1>Explore Produts</h1>
                <p>Discover Amazing prdocuts at great prices</p>
                
            </div>
            <div className="products-search">
                <Search size={20}/>
                <input type="text" onChange={(e)=>(setSearch(e.target.value))} placeholder="Search products..." value={search}/>

            </div>
            <div className="product-layout">
                <aside className="filter-sidebar">
                    <h3>
                        <SlidersHorizontal size={19}/>
                        Filters
                    </h3>
                    <div className="filter-group">
                        <h4>Categories</h4>
                        {
                            categories.map((i)=>(
                                <label key={i}>
                                    <input 
                                        type="radio" 
                                        name="category" 
                                        value={i}
                                        checked={category===i}
                                        onChange={(e)=>setCategory(e.target.value)}
                                    />
                                    {i==="all"?"All Products":i.replaceAll("-"," ")

                                    }
                                </label>
                            ))
                        }
                    </div>
                    <div className="filter-group">
                        <h4>Maximum Price</h4>
                        <input
                            type="range"
                            min="0"
                            max="2000"
                            step="50"
                            value={maxPrice}
                            onChange={(e)=>(setMaxPrice(Number(e.target.value)))}   
                        />
                        <p>Up to ${maxPrice}</p>

                    </div>
                    <button className="clear-filter"
                        onClick={()=>{
                            setSearch("");
                            setCategory("all");
                            setMaxPrice(2000);
                            setSort("default");
                        }}>
                            Clear Filters

                    </button>
                </aside>
                <div className="products-content">
                    <div className="products-toolbar">
                        <p>
                            Showing <strong>{filteredProducts.length}</strong> products
                        </p>
                        <select
                            value={sort}
                            onChange={(e)=>setSort(e.target.value)}>
                                <option value="default">Default</option>
                                <option value="low-high">Price : Low to High</option>
                                <option value="high to low">Price : High to Low</option>
                                <option value="rating">Top Rated</option>
                        </select>
                    </div>
                    {
                        filteredProducts.length>0?(
                    
                        <div className='products-grid'>
                            {filteredProducts.map((i)=>(<ProductCard key={i.id} product={i}/>))}

                        </div>):(
                            <div className="no-products">
                                <h2>No Products found!</h2>
                                <p>Try to Change your Search or filter.</p>
                            </div>
                        )
                    }
                </div>
            </div>
            <div>

            </div>
        </section>
    );
}
export default Products;