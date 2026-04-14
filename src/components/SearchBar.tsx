interface SearchBarProps {
  query: string;
  onSearch: (value: string) => void;
  isSearching?: boolean;
}

function SearchBar({ query, onSearch, isSearching }: SearchBarProps) {
  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          value={query}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="İstifadəçi axtar (ad, email)..."
          className="search-input"
        />
        {query && (
          <button className="clear-btn" onClick={() => onSearch('')}>
            ✕
          </button>
        )}
      </div>
      {isSearching && <span className="searching-indicator">Axtarılır...</span>}
    </div>
  );
}

export default SearchBar;
