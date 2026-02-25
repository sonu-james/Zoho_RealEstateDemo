const dummyLeads = [
  {
    id: "1",
    Last_Name: "Rahul",
    Email: "rahul@gmail.com",
    Phone: "9876543210",
  },
  {
    id: "2",
    Last_Name: "Anjali",
    Email: "anjali@gmail.com",
    Phone: "9123456780",
  },
  {
    id: "3",
    Last_Name: "Arjun",
    Email: "arjun@gmail.com",
    Phone: "9988776655",
  },
];

export default function Leads() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Zoho Leads</h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Phone</th>
            </tr>
          </thead>

          <tbody>
            {dummyLeads.map((lead) => (
              <tr key={lead.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{lead.Last_Name}</td>
                <td className="p-3">{lead.Email}</td>
                <td className="p-3">{lead.Phone}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}