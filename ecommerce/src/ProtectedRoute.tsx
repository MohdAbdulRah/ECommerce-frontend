import React from "react"
import { Navigate, Outlet } from "react-router-dom"
const ProtectedRoute = () => {
   const username = localStorage.getItem("username")
   const password = localStorage.getItem("password")

   if(username && password){
      return <Outlet />
   }

   return <Navigate to={"/login"} replace/>

}

export default ProtectedRoute