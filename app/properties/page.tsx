import PropertyGrid from "@/components/properties/PropertyGrid";
import PropertySearch from "@/components/properties/PropertySearch";
import { properties } from "@/lib/dummyProperties";

export default function PropertiesPage() {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* 🔝 Navbar */}
      <div className="bg-white border-b px-6 py-4 flex justify-between">
        <h1 className="text-xl font-bold">Sonu Estates</h1>
        <button className="bg-primary text-white px-4 py-2 rounded-lg">
          Login
        </button>
      </div>

      {/* 🏆 Hero */}
      <div className="text-center py-16 px-4">
        <h2 className="text-4xl font-bold mb-3">
          Find Your Perfect Property
        </h2>
        <p className="text-gray-500">
          Buy, Rent & Invest in premium properties
        </p>
      </div>

      {/* 🔍 Search */}
      <div className="max-w-6xl mx-auto px-4">
        <PropertySearch />
      </div>

      {/* 🏡 Grid */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <PropertyGrid data={properties} />
      </div>
    </div>
  );
}