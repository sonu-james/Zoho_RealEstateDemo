export default function PropertySearch() {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 grid md:grid-cols-4 gap-4">
      <input className="border p-2 rounded" placeholder="Location" />

      <select className="border p-2 rounded">
        <option>Property Type</option>
        <option>Apartment</option>
        <option>Villa</option>
      </select>

      <select className="border p-2 rounded">
        <option>Price Range</option>
        <option>500k - 1M</option>
        <option>1M - 2M</option>
      </select>

      <button className="bg-primary text-white rounded-lg">
        Search
      </button>
    </div>
  );
}