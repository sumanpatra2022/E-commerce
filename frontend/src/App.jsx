import React from "react";
import { Routes,Route } from "react-router-dom";
import Home from "./Pages/home";
import Collection from "./Pages/collection";
import About from "./Pages/about";
import Cart from "./Pages/cart";
import Contact from "./Pages/contact";
import Login from "./Pages/login";
import Orders from "./Pages/orders";
import Placeorder from "./Pages/placeorder";
import Product from "./Pages/product";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
////components
import Navber from "./components/navber";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import Verify from "./Pages/Verify";
const App=()=>{
  return (
    <div className="px-4 sm;px-[5w] md:px-[7vw] 1g:px-[9vw]">
      <ToastContainer/>
      <Navber/>
      <SearchBar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/collection' element={<Collection/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/cart' element={<Cart/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/orders' element={<Orders/>} />
        <Route path='/placeorder' element={<Placeorder/>} />
        <Route path='/product/:productId' element={<Product/>} />
        <Route path='/verify' element={<Verify/>} />

      </Routes>
      <Footer/>

    </div>
  )
}

export default App
