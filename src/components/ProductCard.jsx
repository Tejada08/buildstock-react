
const ProductCard = ({product}) => (
<div className="product-card">
<h3 className="product-card__title">{product.name}</h3>
<p>{product.category}</p>
<p>S/ {product.price}</p>
<p>Stock: {product.stock}</p>
</div>
)
export default ProductCard
