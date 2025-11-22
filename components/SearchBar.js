import { useState } from 'react'

export default function SearchBar() {
  const [searchData, setSearchData] = useState({
    destination: 'Siquijor Island, NIR, Philippines',
    checkIn: '',
    checkOut: '',
    guests: 2,
    rooms: 1
  })

  const handleSearch = (e) => {
    e.preventDefault()
    // Redirect to search page with parameters
    window.location.href = `/search?destination=${encodeURIComponent(searchData.destination)}&checkIn=${searchData.checkIn}&checkOut=${searchData.checkOut}&guests=${searchData.guests}&rooms=${searchData.rooms}`
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 -mt-8 relative z-10">
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Destination */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Destination
          </label>
          <input
            type="text"
            value={searchData.destination}
            readOnly
            className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
          />
        </div>

        {/* Check-in */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Check-in
          </label>
          <input
            type="date"
            value={searchData.checkIn}
            onChange={(e) => setSearchData({...searchData, checkIn: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-lg"
            required
          />
        </div>

        {/* Check-out */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Check-out
          </label>
          <input
            type="date"
            value={searchData.checkOut}
            onChange={(e) => setSearchData({...searchData, checkOut: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-lg"
            required
          />
        </div>

        {/* Search Button */}
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 font-semibold"
          >
            Search
          </button>
        </div>
      </form>

      {/* Additional Options */}
      <div className="mt-4 flex flex-wrap gap-4">
        <div>
          <label className="text-sm text-gray-700 mr-2">Guests:</label>
          <select
            value={searchData.guests}
            onChange={(e) => setSearchData({...searchData, guests: parseInt(e.target.value)})}
            className="border border-gray-300 rounded p-1"
          >
            {[1,2,3,4,5,6].map(num => (
              <option key={num} value={num}>{num} {num === 1 ? 'guest' : 'guests'}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm text-gray-700 mr-2">Rooms:</label>
          <select
            value={searchData.rooms}
            onChange={(e) => setSearchData({...searchData, rooms: parseInt(e.target.value)})}
            className="border border-gray-300 rounded p-1"
          >
            {[1,2,3,4].map(num => (
              <option key={num} value={num}>{num} {num === 1 ? 'room' : 'rooms'}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}