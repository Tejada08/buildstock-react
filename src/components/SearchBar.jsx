
const SearchBar = ({setSearch}) => (
<input
placeholder="Buscar material"
onChange={(e)=>setSearch(e.target.value)}
/>
)
export default SearchBar
