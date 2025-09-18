import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute =({chiildren, role}) =>{
    const token = localStorage.getItem('token')
    const userRole = localStorage.getItem('role')

    if(!token || userRole !== role){
        return<Navigate to='/'/>
    }

    return chiildren
}

export default PrivateRoute;