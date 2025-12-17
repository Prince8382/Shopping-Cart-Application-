export default function Filters({ setSort, setCategory, setRating }) {
  return (
    <div className="filters">
      <select onChange={e => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="low">Price Low → High</option>
        <option value="high">Price High → Low</option>
      </select>

      <select onChange={e => setCategory(e.target.value)}>
        <option value="">Category</option>
        <option value="Mobile">Mobile</option>
        <option value="Laptop">Laptop</option>
        <option value="Accessories">Accessories</option>
      </select>

      <select onChange={e => setRating(e.target.value)}>
        <option value="">Rating</option>
        <option value="4">4+</option>
        <option value="4.5">4.5+</option>
      </select>
    </div>
  );
}
