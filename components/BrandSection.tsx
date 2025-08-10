import { motion } from 'motion/react'

// Import the required assets from the Figma design
import imgBackground from "figma:asset/cf77c4b9beacf19fc8c6d0cbfe260fd30686a7e1.png"
import imgArrow from "figma:asset/130ea8ff89cf64fbe4e7f442113bfb19601babc0.png"

export function BrandSection() {
  const scrollToProducts = () => {
    const element = document.getElementById('products')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative bg-[#fefefe] h-[804px] overflow-hidden">
      <div className="absolute h-[804px] w-[1440px] right-0 bottom-0 bg-[#fefefe]" />
      
      <div className="absolute bottom-0 right-0 w-[1440px] h-[804px]">
        
        {/* Background Image */}
        <div
          className="absolute bottom-[3px] h-[866px] right-[31px] w-[1386px] bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: `url('${imgBackground}')` }}
        />
        
        {/* Large FAMILY Text */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="absolute bottom-[616px] right-[1380px] flex flex-col font-bold justify-center leading-[0] not-italic text-[#141a42] text-[315.7px] text-left text-nowrap tracking-[31.57px] translate-x-[100%] translate-y-[50%]"
        >
          <p className="block leading-[normal] whitespace-pre select-none">
            FAMILY
          </p>
        </motion.div>
        
        {/* FIRST DX Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute bottom-[454.5px] right-[1379px] w-[139px] h-[29px] flex flex-col font-bold justify-center leading-[0] not-italic text-[#4b4d66] text-[22.9px] text-left translate-x-[100%] translate-y-[50%]"
        >
          <p className="block leading-[normal]">FIRST DX</p>
        </motion.div>
        
        {/* Description Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute bottom-[247px] right-[1278px] w-[263px] h-[148px] flex flex-col font-normal justify-center leading-[28.184px] not-italic text-[#7d7e8c] text-[19.1px] text-left translate-x-[100%] translate-y-[50%]"
        >
          <p className="block mb-0">Lorem ipsum dolor sit amet,</p>
          <p className="block mb-0">consectetur adipiscing elit,</p>
          <p className="block mb-0">sed do eiusmod tempor</p>
          <p className="block mb-0">incididunt ut labore et dolore</p>
          <p className="block">magna aliqua.</p>
        </motion.div>
        
        {/* START YOUR TEST Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute bottom-[221px] right-[153px] w-[250px] h-[69px]"
        >
          <button
            onClick={scrollToProducts}
            className="absolute bg-[#256050] bottom-[3px] right-1 h-[61px] w-60 rounded-[30px] border border-[#7fa399] hover:bg-[#1d4a3d] transition-all duration-300 group"
          >
            {/* Button Text */}
            <div className="absolute bottom-[35px] right-[215px] w-[163px] h-6 flex flex-col font-bold justify-center leading-[0] not-italic text-[#89a9a0] text-[16.2px] text-left translate-x-[100%] translate-y-[50%]">
              <p className="block leading-[normal]">START YOUR TEST</p>
            </div>
            
            {/* Arrow Icon */}
            <div
              className="absolute bottom-[25px] right-[29px] w-4 h-[15px] bg-center bg-cover bg-no-repeat group-hover:translate-x-1 transition-transform"
              style={{ backgroundImage: `url('${imgArrow}')` }}
            />
          </button>
        </motion.div>
      </div>
    </section>
  )
}