
import { useProducts } from "../hooks/useProducts"
import ProductList from "../components/ProductList"
import SearchBar from "../components/SearchBar"

const Products = () => {

const {items,setSearch} = useProducts()

return(
<div>
<h2>Productos</h2>
<SearchBar setSearch={setSearch}/>
<ProductList products={items}/>
</div>
)
}
export default Products
