import { motion } from 'motion/react'

// Import all the required assets from the Figma design
import imgLeftBackground from "figma:asset/52cd7d17ea8783abdc160e9446ad496fa76e41d7.png"
import imgLeftContentBg from "figma:asset/41076cff46b7d56f0e2fb4233ac48ac19aa51e4a.png"
import imgLeftArrow from "figma:asset/cf77c4b9beacf19fc8c6d0cbfe260fd30686a7e1.png"
import imgRightContentBg from "figma:asset/e5a6dcc05266779d41871935ac8a52e1f1277894.png"
import imgRightBackground from "figma:asset/cddb1fad21a43f8fdd5144ae5b8ac09f713f3f91.png"
import imgRightArrow from "figma:asset/d266face93aaa902caab8d861ce7e4982ec88fa8.png"

export function ProductShowcase() {
  const scrollToProducts = () => {
    const element = document.getElementById('products')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative bg-[#fefefe] h-[511px] overflow-hidden">
      <div className="absolute h-[511px] w-[1440px] right-0 bottom-0 bg-[#fefefe]" />
      
      <div className="absolute bottom-0 right-0 w-[1440px] h-[511px]">
        
        {/* Left Section - Protecting Families With Early Answers */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="absolute bottom-0 right-[731px] w-[685px] h-[491px]"
        >
          {/* Background Image */}
          <div
            className="absolute bottom-0 right-px w-[684px] h-[489px] bg-center bg-cover bg-no-repeat"
            style={{ backgroundImage: `url('${imgLeftBackground}')` }}
          />
          
          {/* Content Background */}
          <div
            className="absolute bottom-0 right-1.5 w-[674px] h-[202px] rounded-tr-[16px] bg-center bg-cover bg-no-repeat"
            style={{ backgroundImage: `url('${imgLeftContentBg}')` }}
          />
          
          {/* Separator Line */}
          <div className="absolute bottom-0 right-[7px] w-[671px] h-0.5 bg-[#948783]" />
          
          {/* Title */}
          <div className="absolute bottom-[378.5px] right-[339.5px] w-[515px] h-[113px] flex flex-col font-bold justify-center leading-[53.249px] not-italic text-[#3f3e44] text-[42.7px] text-center translate-x-[50%] translate-y-[50%]">
            <p className="block mb-0">Protecting Families With</p>
            <p className="block">Early Answers.</p>
          </div>
          
          {/* Button */}
          <div className="absolute bottom-[243px] right-[231px] w-[223px] h-[63px]">
            <button
              onClick={scrollToProducts}
              className="absolute bg-[#256050] bottom-[3px] right-[5px] h-[57px] w-[213px] rounded-[28px] border border-[#3b695c] hover:bg-[#1d4a3d] transition-all duration-300 group"
            >
              {/* Button Text */}
              <div className="absolute bottom-[33px] right-48 w-[146px] h-6 flex flex-col font-bold justify-center leading-[0] not-italic text-[#94b0a9] text-[15.5px] text-left translate-x-[100%] translate-y-[50%]">
                <p className="block leading-[normal]">START YOUR TEST</p>
              </div>
              
              {/* Arrow Icon */}
              <div
                className="absolute bottom-6 right-[26px] size-[15px] bg-center bg-cover bg-no-repeat group-hover:translate-x-1 transition-transform"
                style={{ backgroundImage: `url('${imgLeftArrow}')` }}
              />
            </button>
          </div>
        </motion.div>
        
        {/* Right Section - Family-focused on genetics testing */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute bottom-0 right-[25px] w-[685px] h-[490px]"
        >
          {/* Background */}
          <div className="absolute bottom-0 right-[7px] w-[673px] h-[489px] bg-[#ebebed] rounded-tl-[48px] rounded-tr-[46px] border border-[#efeff0]" />
          
          {/* Content Image */}
          <div
            className="absolute bottom-0 right-[7px] w-[673px] h-[225px] bg-center bg-cover bg-no-repeat"
            style={{ backgroundImage: `url('${imgRightContentBg}')` }}
          />
          
          {/* Separator Line */}
          <div className="absolute bottom-0 right-2 w-[672px] h-0.5 bg-[#857d76]" />
          
          {/* Title */}
          <div className="absolute bottom-[378px] right-[340.5px] w-[417px] h-[116px] flex flex-col font-bold justify-center leading-[54.449px] not-italic text-[#303031] text-[42.5px] text-center translate-x-[50%] translate-y-[50%]">
            <p className="block mb-0">Family-focused</p>
            <p className="block">on genetics testing.</p>
          </div>
          
          {/* Button */}
          <div className="absolute bottom-[242px] right-[232px] w-[223px] h-[66px]">
            <button
              onClick={scrollToProducts}
              className="absolute bg-[#256050] bottom-1 right-1 h-[57px] w-[213px] rounded-[26px] border border-[#447165] hover:bg-[#1d4a3d] transition-all duration-300 group"
            >
              {/* Button Text */}
              <div className="absolute bottom-[34px] right-[195px] w-[145px] h-6 flex flex-col font-bold justify-center leading-[0] not-italic text-[#94b0a9] text-[15.5px] text-left translate-x-[100%] translate-y-[50%]">
                <p className="block leading-[normal]">START YOUR TEST</p>
              </div>
              
              {/* Arrow Icon */}
              <div
                className="absolute bottom-[25px] right-[30px] size-[15px] bg-center bg-cover bg-no-repeat group-hover:translate-x-1 transition-transform"
                style={{ backgroundImage: `url('${imgRightArrow}')` }}
              />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}