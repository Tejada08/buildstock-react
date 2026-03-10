
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Suppliers from "./pages/Suppliers";

function App(){
 return(
  <BrowserRouter>
   <Header/>
   <Navbar/>
   <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/productos" element={<Products/>}/>
    <Route path="/pedidos" element={<Orders/>}/>
    <Route path="/proveedores" element={<Suppliers/>}/>
   </Routes>
   <Footer/>
  </BrowserRouter>
 )
}

export default App
