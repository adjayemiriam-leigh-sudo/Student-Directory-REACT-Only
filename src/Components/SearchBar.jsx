//search bar component that takes in the search state and setSearch function as props
function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search by name..."
      value={search} // it shows what is stored in state
      // Every time the user types, updates the state with the new text.
      onChange={(e) => setSearch(e.target.value)}
      className="search"
    />
  );
}

export default SearchBar;