// components/CategorySidebar.jsx
export default function CategorySidebar({ categories, selected, setSelected }) {
  return (
    <div className="w-64 bg-white p-4 rounded-xl shadow">
      <h2 className="font-semibold mb-3">Category</h2>

      {categories.map((cat) => (
        <label key={cat} className="flex items-center gap-2 mb-2 cursor-pointer">
          <input
            type="radio"
            name="category"
            checked={selected === cat}
            onChange={() => setSelected(cat)}
          />
          <span>{cat}</span>
        </label>
      ))}

      <button
        onClick={() => setSelected("All")}
        className="mt-3 text-sm text-red-500"
      >
        Clear Filter
      </button>
    </div>
  );
}