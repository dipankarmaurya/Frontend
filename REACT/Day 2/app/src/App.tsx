import Header from "./component/Header"
import SearchBar from "./component/SearchBar"
import CategoryFilter from "./component/CategoryFilter"
import ProductList from "./component/ProductList"
import { useState } from "react";
import { products } from "./data";
import Registartion from "./component/Registration";
function App() {
  const [selectedCategory, setSelectedCategory] = useState('All') ; // Default selected category

  function handleCategorySelect(category: string) {
    // Handle category selection logic here
    console.log("Selected category:", category);
    setSelectedCategory(category);
  }

  const filteredProducts = selectedCategory === 'All' ? products : products.filter(product => product.category === selectedCategory);

  return (
    <>
    <Header/>
    <SearchBar/>
    <CategoryFilter category={selectedCategory} onCategorySelect={handleCategorySelect} />
    <ProductList products={filteredProducts} />
      Hi
    <Registartion />
    </>
    
  )
}

export default App
