import axios from "axios"
import type { product } from "./productsInterfaces";



const API_URL = import.meta.env.VITE_API_URL

const token = localStorage.getItem("token")
export const getProducts = async () => {
    
    const response = await axios.get(`${API_URL}/api/products/get`,{
       headers : {
        Authorization : `Bearer ${token}`
       }
    })
    console.log(response.data);
    return response.data.data
}

export const getProductById = async (productId : string) => {
    const response = await axios.get(`${API_URL}/api/products/getById/${productId}`,{
        headers : {
        Authorization : `Bearer ${token}`
       }
    })
    console.log(response.data)
    return response.data.data
}

export const getProductsByKeyword = async (keyword : string) =>  {
    const response = await axios.get(`${API_URL}/api/products/search?keyword=${keyword}`,{
        headers :  {
        Authorization : `Bearer ${token}`
       }
    })
    console.log(response.data);
    return response.data.data
}