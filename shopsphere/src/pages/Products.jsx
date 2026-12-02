import {useEffect,useState} from "react";
import ProductCard from "../components/ProductCard";
import { useSearchParams } from "react-router";
import { getAllProducts } from "../services/productService";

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
                setError("Can Able to fetch the products");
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
    if(loading)
    {
        return (
           <div className="">
                <span>Our Products</span>
                <h1>Explore Produts</h1>
                <p>Discover Amazing prdocuts at great prices</p>
                <p>Loading products....</p>
            </div>
            
        );
    }
    if(error)
    {
         <div className="">
                <span>Our Products</span>
                <h1>Explore Produts</h1>
                <p>Discover Amazing prdocuts at great prices</p>
                <p>{error}</p>
            </div>
    }
    return (
        <div className="">
            <div className="">
                <span>Our Products</span>
                <h1>Explore Produts</h1>
                <p>Discover Amazing prdocuts at great prices</p>
            </div>
            <div className="">

            </div>
        </div>
    );
}
export default Products;