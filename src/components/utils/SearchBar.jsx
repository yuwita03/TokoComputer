export default function SearchBar ({ value, onChange })  {
  return (
    <div>
      <input
        type="text"
        placeholder="Search product..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className=" border px-4 py-2"
      />
    </div>
  );
};
