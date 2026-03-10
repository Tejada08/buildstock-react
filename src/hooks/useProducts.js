
import { useState, useEffect } from "react"
import { products } from "../data/products"

export const useProducts = () => {

 const [items,setItems] = useState([])
 const [search,setSearch] = useState("")

 useEffect(()=>{
  setItems(products)
 },[])

 const filtered = items.filter(p=>
  p.name.toLowerCase().includes(search.toLowerCase())
 )

 return { items:filtered, setSearch }
}
