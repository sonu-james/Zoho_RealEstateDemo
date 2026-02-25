export default function PropertyCard({ property }: any) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition">

      <img
        src={property.image}
        className="h-52 w-full object-cover"
      />

      <div className="p-4 space-y-2">
        <h2 className="font-semibold text-lg">{property.title}</h2>

        <p className="text-gray-500 text-sm">{property.location}</p>

        <p className="text-primary font-bold text-xl">
          ${property.price.toLocaleString()}
        </p>

        <div className="flex justify-between text-sm text-gray-600">
          <span>{property.beds} Beds</span>
          <span>{property.baths} Baths</span>
          <span>{property.area} sqft</span>
        </div>
      </div>
    </div>
  );
}