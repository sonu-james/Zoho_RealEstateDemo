export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white p-5 rounded-xl shadow">
          Total Leads
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          Total Properties
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          Closed Deals
        </div>

      </div>
    </div>
  );
}