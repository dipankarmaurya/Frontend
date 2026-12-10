import ProductCard from "./ProductCard"
function ProductList({products}) {
  return (
    <div className="product-container" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}    >
      {products.map((product) => (
         (
          <ProductCard key={product.id} product={product} />
        )
      ))}
    </div>
  )
}

export default ProductList