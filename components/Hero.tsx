import { Button } from './ui/button'
import { ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'

// Import the exact images from the Figma design
import imgBackground from "figma:asset/1b5f7d8a8e096a111ad7cb205b148a2b7d5cf9e0.png"
import imgImage from "figma:asset/1ff24536a01c9cc216b618d98d728a7987fb395a.png"
import imgImage1 from "figma:asset/3084348327b99a9c4ef6e19da4471d47d623dc7a.png"
import imgBackground1 from "figma:asset/95941475bb8ca401b14871a79c08851b5b1aeb5d.png"
import imgImage2 from "figma:asset/bce1640e3595740330379516af02320efb7346f8.png"
import imgImage3 from "figma:asset/44b6d26b60d768323c05f4fad1ec436844d6eea8.png"

export function Hero() {
  const scrollToProducts = () => {
    const element = document.getElementById('products')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#fefefe]"
    >
      {/* Background Image - Family Photo */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${imgImage3}')` }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[600px]">
          
          {/* Left Column - Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left flex flex-col justify-center"
          >
            {/* Main Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8"
            >
              {/* PROTECTING */}
              <div className="text-5xl sm:text-6xl lg:text-[76px] font-extralight text-[#4c4e66] leading-none mb-1">
                PROTECTING
              </div>
              {/* FAMILIES */}
              <div className="text-5xl sm:text-6xl lg:text-[76.9px] font-extrabold text-[#1d2044] leading-none mb-1">
                FAMILIES
              </div>
              {/* WITH EARLY */}
              <div className="text-5xl sm:text-6xl lg:text-[76.8px] font-extralight text-[#454861] leading-none mb-1">
                WITH EARLY
              </div>
              {/* ANSWERS */}
              <div className="text-5xl sm:text-6xl lg:text-[76.9px] font-extrabold text-[#1d2045] leading-none">
                ANSWERS
              </div>
            </motion.h1>
            
            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-[17.1px] text-[#84848f] mb-8 max-w-[421px] leading-[26.2px]"
            >
              We are building a modern, family-focused genetics
              testing company that provides at-home test kits for
              carrier screening, pediatric panels ...
            </motion.p>
            
            {/* Order Now Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="relative">
                <button
                  onClick={scrollToProducts}
                  className="relative bg-[#256050] text-[#a7beb8] border border-[#417264] hover:bg-[#1d4a3d] rounded-[32px] px-8 py-4 text-[18.9px] font-bold group transition-all duration-300 min-w-[219px] h-[66px] flex items-center justify-center"
                >
                  ORDER NOW
                  <div 
                    className="ml-3 w-[15px] h-4 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url('${imgImage2}')` }}
                  />
                </button>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right Column - Empty space for product card */}
          <div className="hidden lg:block"></div>
        </div>
        
        {/* Product Card - Absolutely positioned in bottom-right corner */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute bottom-[40px] right-[40px] z-20"
        >
          <div className="relative w-[249px] h-[314px]">
            {/* Main Card Background */}
            <div 
              className="absolute bottom-3.5 right-0.5 w-60 h-[292px] bg-cover bg-center bg-no-repeat rounded-[32px]"
              style={{ backgroundImage: `url('${imgBackground1}')` }}
            />
            
            {/* Product Title */}
            <div className="absolute bottom-[264px] right-[119.5px] translate-x-[50%] translate-y-[50%] w-[171px] h-[54px] flex flex-col justify-center text-center">
              <p className="text-[17.8px] font-semibold text-[#bababc] leading-[24.844px] mb-0">
                Family-focused
              </p>
              <p className="text-[17.8px] font-semibold text-[#bababc] leading-[24.844px]">
                genetics testing Kit
              </p>
            </div>
            
            {/* Product Inner Card */}
            <div className="absolute bottom-[26px] right-[11px] w-[223px] h-[204px]">
              {/* Inner Background */}
              <div 
                className="absolute bottom-0 right-0 w-[221px] h-[202px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${imgBackground}')` }}
              />
              
              {/* Product Image */}
              <div 
                className="absolute bottom-[15px] right-[41px] w-[179px] h-[158px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${imgImage}')` }}
              />
              
              {/* Product Box */}
              <div 
                className="absolute bottom-1 right-[7px] w-[47px] h-[51px] bg-cover bg-center bg-no-repeat rounded-bl-[23px] rounded-br-[8.25px] rounded-tl-[23px] rounded-tr-[22.5px]"
                style={{ backgroundImage: `url('${imgImage1}')` }}
              />
              
              {/* Brand Logo Text */}
              <div className="absolute bottom-[122px] right-[122px] translate-x-[100%] translate-y-[50%] w-[53px] flex flex-col justify-center text-left">
                <p className="text-[11.5px] font-normal text-[#727272] leading-[12.859px] mb-0">
                  FAMILY
                </p>
                <p className="text-[11.5px] font-normal text-[#727272] leading-[12.859px]">
                  FIRST DX
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}