import "./CSS/searchBar.css";

function SearchBar() {

    return (
        <>
            <div className="search-bar">
                <input className="input-field" type="text" placeholder="Search..." />
               <button className="search-button">Search</button>
            </div>
        </>
    )
}

export default SearchBar;