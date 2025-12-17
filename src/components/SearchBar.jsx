export default function SearchBar({ setSearch }) {
  return (
    <input
      className="search"
      placeholder="Search by title or category"
      onChange={e => setSearch(e.target.value)}
    />
  );
}
