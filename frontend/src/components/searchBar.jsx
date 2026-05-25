function SearchBar({ searchValue, onSearchChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products..."
        value={searchValue}
        onChange={(event) => onSearchChange(event.target.value)}
        className="search-bar__input"
      />
    </div>
  );
}

export default SearchBar;