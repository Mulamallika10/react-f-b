import React from "react";

// import {BrowserRouter, Routes, Route} from 'react-router-dom'
// import Login from "./components/Login";
// import Admin from "./components/Admin";
// import ViewProduct from "./components/ViewProduct";
// import AddProduct from "./components/AddProduct";
// import Cart from "./components/Cart";
// import User from "./components/User";
// import Checkout from "./components/Checkout";
// // import UserComponent from "./components/User";
// // import PrivateRoute from "./components/PrivateRoute";

// import Register from "./components/Register"
// function App(){
//   return(
//     <BrowserRouter>
//     <Routes>
//       <Route path="/" element={<Login/>}/>
//       <Route path="/register" element={<Register/>} />
//       <Route path="/admin" element={<Admin/>} />
//       <Route path="/view-products" element={<ViewProduct/>} />
//       <Route path="/add-product" element={<AddProduct/>} />
//       <Route path="/user" element={<User/>} />
//       <Route path="/cart" element={<Cart/>} />
//       <Route path="/checkout" element={<Checkout/>} />

//     </Routes>
//     </BrowserRouter>
//   )
// }
// export default App;

import React from 'react';
import Sidebar from './components/Sidebar';

function App() {
  return (
    <div>
     <Home/>
    </div>
  );
}

export default App;
