import { useState } from 'react'
import { Button } from './ui/button'
import { Menu, X } from 'lucide-react'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-[#fefefe] border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-4 bg-white rounded-sm"></div>
            <div className="flex items-center">
              <span className="text-lg lg:text-xl font-normal text-[#616161]">FAMILY</span>
              <span className="text-lg lg:text-xl font-bold text-[#4e4e4e] ml-1">FIRST DX</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-12">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-[#838383] hover:text-[#4e4e4e] transition-colors text-sm font-normal"
            >
              HOME
            </button>
            <button 
              onClick={() => scrollToSection('products')}
              className="text-[#8b8b8b] hover:text-[#4e4e4e] transition-colors text-sm font-normal"
            >
              TEST
            </button>
            <button 
              onClick={() => scrollToSection('products')}
              className="text-[#7e7e7e] hover:text-[#4e4e4e] transition-colors text-sm font-normal"
            >
              PRODUCT
            </button>
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className="text-[#808080] hover:text-[#4e4e4e] transition-colors text-sm font-normal"
            >
              ACTIVATION
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-[#848484] hover:text-[#4e4e4e] transition-colors text-sm font-normal"
            >
              ABOUT US
            </button>
          </div>

          {/* Login Button */}
          <div className="hidden lg:block">
            <Button 
              variant="outline"
              className="bg-[#266152] text-[#8fada5] border-[#21574a] hover:bg-[#1d4a3d] rounded-full px-6 py-2"
            >
              LOG IN
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 space-y-4">
            <button 
              onClick={() => scrollToSection('home')}
              className="block w-full text-left text-gray-600 hover:text-gray-900 py-2"
            >
              HOME
            </button>
            <button 
              onClick={() => scrollToSection('products')}
              className="block w-full text-left text-gray-600 hover:text-gray-900 py-2"
            >
              TEST
            </button>
            <button 
              onClick={() => scrollToSection('products')}
              className="block w-full text-left text-gray-600 hover:text-gray-900 py-2"
            >
              PRODUCT
            </button>
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className="block w-full text-left text-gray-600 hover:text-gray-900 py-2"
            >
              ACTIVATION
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-gray-600 hover:text-gray-900 py-2"
            >
              ABOUT US
            </button>
            <Button 
              variant="outline"
              className="w-full bg-[#266152] text-[#8fada5] border-[#21574a] hover:bg-[#1d4a3d] rounded-full"
            >
              LOG IN
            </Button>
          </div>
        )}
      </nav>
    </header>
  )
}