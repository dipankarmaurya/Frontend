import "./CSS/categoryFilter.css";
import  { categories } from "../data";
function CategoryFilter({ category, onCategorySelect }: { category: string; onCategorySelect: (category: string) => void }) {
       return  (<>
            <div className="category-container">
                <span className="category-filter">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => onCategorySelect(cat.name)}
                            style={{
                                backgroundColor: cat.name === category ? "#007bff" : "#f8f9fa",
                                color: cat.name === category ? "#fff" : "#333",
                                border: "1px solid #ccc",
                                padding: "5px 10px",
                                margin: "2px",
                                cursor: "pointer"
                            }}
                        >
                            {cat.name}
                        </button>
                    ))}
                </span>
            </div>
        </>
    )
}

export default CategoryFilter;