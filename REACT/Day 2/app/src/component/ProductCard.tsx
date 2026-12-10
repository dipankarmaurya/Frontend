import type { Product } from "../types";

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="product-card" style={{display:"flex", flexDirection:"column", alignItems:"center", border:"1px solid #ccc", padding:"10px", borderRadius:"5px"}}>
      <img height="200" src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>Price: ${product.price / 100}</p>
      <p>Category: {product.category}</p>
      <p>Rating: {product.rating}</p>
      <p>{product.inStock ? "In Stock" : "Out of Stock"}</p>
    </div>
  );
}

export default ProductCard;