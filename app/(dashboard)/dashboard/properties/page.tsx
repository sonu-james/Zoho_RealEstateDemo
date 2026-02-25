import { dashboardProperties } from "@/lib/dummyDashboardProperties";

export default function DashboardProperties() {

//     const getProperties = async () => {
//   const res = await fetch("/api/properties");
//   const data = await res.json();
//   setProperties(data);
// };

// useEffect(() => {
//   getProperties();
// }, []);

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Properties</h1>

        <button className="bg-primary text-white px-4 py-2 rounded-lg">
          + Add Property
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Created Date</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {dashboardProperties.map((property) => (
              <tr key={property.id} className="border-t">
                <td className="p-3 font-medium">{property.title}</td>

                <td className="p-3">
                  ${property.price.toLocaleString()}
                </td>

                <td className="p-3">
                  <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">
                    {property.status}
                  </span>
                </td>

                <td className="p-3">{property.date}</td>

                <td className="p-3 space-x-2">
                  <button className="text-blue-600">Edit</button>
                  <button className="text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}