import Head from 'next/head'
import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import PropertyCard from '../components/PropertyCard'
import Footer from '../components/Footer'

const properties = [
  {
    id: 1,
    name: "Coco Grove Beach Resort",
    location: "San Juan, Siquijor",
    price: 4500,
    rating: 4.5,
    reviews: 287,
    image: "/images/coco-grove.jpg",
    description: "Beachfront resort with spa and restaurant"
  },
  {
    id: 2,
    name: "Villa Marmarine",
    location: "Siquijor Town",
    price: 3200,
    rating: 4.3,
    reviews: 156,
    image: "/images/villa-marmarine.jpg",
    description: "Seaside accommodation with garden view"
  },
  {
    id: 3,
    name: "Kiwi Dive Resort",
    location: "San Juan, Siquijor",
    price: 2800,
    rating: 4.2,
    reviews: 198,
    image: "/images/kiwi-dive.jpg",
    description: "Dive resort with PADI certification"
  },
  {
    id: 4,
    name: "Infinity Heights Resort",
    location: "Lazi, Siquijor",
    price: 3800,
    rating: 4.6,
    reviews: 134,
    image: "/images/infinity-heights.jpg",
    description: "Mountain view resort with infinity pool"
  }
]

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Booking Siquijor - Find Your Perfect Stay</title>
        <meta name="description" content="Book your stay in Siquijor Island" />
      </Head>

      <Header />
      
      <main className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="bg-blue-600 text-white rounded-2xl p-8 mt-6 mb-8">
          <h1 className="text-4xl font-bold mb-4">Find your next stay in Siquijor Island</h1>
          <p className="text-xl">Search low prices on hotels, resorts, and more...</p>
        </div>

        {/* Search Bar */}
        <SearchBar />

        {/* Featured Properties */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Featured Properties in Siquijor</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {properties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </section>

        {/* Why Book With Us */}
        <section className="mt-16 bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Why book with us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2">🏷️</div>
              <h3 className="font-semibold mb-2">Best Price Guarantee</h3>
              <p className="text-gray-600">Found a lower price? We'll match it.</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🔒</div>
              <h3 className="font-semibold mb-2">Free Cancellation</h3>
              <p className="text-gray-600">Flexible booking options available</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">⭐</div>
              <h3 className="font-semibold mb-2">Verified Reviews</h3>
              <p className="text-gray-600">Real reviews from real guests</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}