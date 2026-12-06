import axios from "axios"
import type { product } from "./productsInterfaces";



const API_URL = import.meta.env.VITE_API_URL

const username = localStorage.getItem("username") as string
const password = localStorage.getItem("password") as string
export const getProducts = async () => {
    
    const response = await axios.get(`${API_URL}/api/products/get`,{
       auth : {
         username,
         password
       }
    })
    console.log(response.data);
    return response.data.data
}

export const getProductById = async (productId : string) => {
    const response = await axios.get(`${API_URL}/api/products/getById/${productId}`,{
        auth : {
         username,
         password
       }
    })
    console.log(response.data)
    return response.data.data
}

export const getProductsByKeyword = async (keyword : string) =>  {
    const response = await axios.get(`${API_URL}/api/products/search?keyword=${keyword}`,{
        auth :  {
         username,
         password
       }
    })
    console.log(response.data);
    return response.data.data
}