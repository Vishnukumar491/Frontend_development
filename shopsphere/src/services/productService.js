
import axios from "axios";

const API_URL = "https://dummyjson.com";
export const getFeaturedProducts = async () => {

    const response = await axios.get(
        `${API_URL}/products?limit=8&sortBy=rating&order=desc`
    );

    return response.data.products;
};

export const getAllProducts=async()=>{
    const response=await axios.get(
        `${API_URL}/products?limit=0`
    )
    return response.data.products;
}

export const getProductById=async(id)=>{
    const response=await axios.get(`${API_URL}/products/${id}`);
    return response.data;
}