import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">BookingSiquijor</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Stays</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Experiences</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Car Rentals</a>
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <button className="hidden md:block text-gray-700 hover:text-blue-600">
              Help
            </button>
            <button className="hidden md:block text-gray-700 hover:text-blue-600">
              List Your Property
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Sign in
            </button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-gray-700 hover:text-blue-600">Stays</a>
              <a href="#" className="text-gray-700 hover:text-blue-600">Experiences</a>
              <a href="#" className="text-gray-700 hover:text-blue-600">Car Rentals</a>
              <a href="#" className="text-gray-700 hover:text-blue-600">Help</a>
              <a href="#" className="text-gray-700 hover:text-blue-600">List Your Property</a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}