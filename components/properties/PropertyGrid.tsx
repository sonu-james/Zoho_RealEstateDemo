import PropertyCard from "./PropertyCard";

export default function PropertyGrid({ data }: any) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {data.map((item: any) => (
        <PropertyCard key={item.id} property={item} />
      ))}
    </div>
  );
}