export default function PropertyCard({ property }) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
      <div className="h-48 bg-gray-200 relative">
        {/* Placeholder for property image */}
        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-lg font-semibold">
          {property.name}
        </div>
        <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-lg font-semibold text-sm">
          ₱{property.price.toLocaleString()}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1">{property.name}</h3>
        <p className="text-gray-600 text-sm mb-2">{property.location}</p>
        <p className="text-gray-700 text-sm mb-3">{property.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="bg-blue-600 text-white px-2 py-1 rounded text-sm font-semibold mr-2">
              {property.rating}
            </span>
            <span className="text-sm text-gray-600">({property.reviews} reviews)</span>
          </div>
          <a 
            href={`/property/${property.id}`}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700"
          >
            See availability
          </a>
        </div>
      </div>
    </div>
  )
}