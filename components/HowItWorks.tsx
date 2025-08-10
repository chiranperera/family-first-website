import { motion } from 'motion/react'

// Import all the required assets from the Figma design
import imgCentralImage from "figma:asset/fe269ff0193f0464c490d730ab225430679dca8a.png"
import imgConnectingLines from "figma:asset/1f26997578c03fcd60b66bdce60c0ba1d0f35c63.png"
import imgProcessIcon from "figma:asset/8ac5900dfa0d22c9b981939f5954a0278ebeef8c.png"
import imgViewResultsIcon from "figma:asset/77d02c1f23f8bcab70d94214797fa73a749450e4.png"
import imgOrderIcon from "figma:asset/cbf08af5379dc900c2bf003515d890b94f2f05fb.png"
import imgRegisterIcon from "figma:asset/ab9bb50cc9b4ad297eaa38f8dc1bb8e227af3355.png"

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-[#fefefe] h-[757px] overflow-hidden">
      <div className="absolute h-[757px] w-[1440px] right-0 bottom-0 bg-[#fefefe]" />
      
      <div className="absolute bottom-3 right-[157px] w-[1279px] h-[704px]">
        
        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="absolute bottom-[633.5px] right-[819px] w-[161px] h-[65px] flex flex-col font-extralight justify-center leading-[0] not-italic text-[#54566c] text-[66.6px] text-left translate-x-[100%] translate-y-[50%]"
        >
          <p className="block leading-[normal]">HOW</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="absolute bottom-[633px] right-[641px] w-[339px] h-16 flex flex-col font-bold justify-center leading-[0] not-italic text-[#202347] text-[67.5px] text-left translate-x-[100%] translate-y-[50%]"
        >
          <p className="block leading-[normal]">IT WORKS</p>
        </motion.div>
        
        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute bottom-[567px] right-[560.5px] w-[737px] h-[50px] flex flex-col font-normal justify-center leading-[23.5px] not-italic text-[#aeafb1] text-[15px] text-center translate-x-[50%] translate-y-[50%]"
        >
          <p className="block mb-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et
          </p>
          <p className="block">
            dolore magna aliqua. Quis ipsum suspendisse ultrices gravida.
          </p>
        </motion.div>
        
        {/* Central Process Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute bottom-10 right-[307px] w-[519px] h-[466px] bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: `url('${imgCentralImage}')` }}
        />
        
        {/* Connecting Lines */}
        <div
          className="absolute bottom-[93px] right-[367px] w-[399px] h-[417px] bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: `url('${imgConnectingLines}')` }}
        />
        
        {/* View Results - Top Left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* View Results Icon */}
          <div
            className="absolute bottom-[415px] right-[749px] w-[63px] h-[65px] bg-center bg-cover bg-no-repeat"
            style={{ backgroundImage: `url('${imgViewResultsIcon}')` }}
          />
          
          {/* View Results Title */}
          <div className="absolute bottom-[487.5px] right-[1012px] w-[182px] h-[29px] flex flex-col font-bold justify-center leading-[0] not-italic text-[#3b3d57] text-[28px] text-left translate-x-[100%] translate-y-[50%]">
            <p className="block leading-[normal]">View Results</p>
          </div>
          
          {/* View Results Description */}
          <div className="absolute bottom-[422px] right-[827px] w-64 h-[94px] flex flex-col font-normal justify-center leading-[22.156px] not-italic text-[#a6a8ab] text-[15.1px] text-right translate-y-[50%]">
            <p className="block mb-0">Lorem ipsum dolor sit amet,</p>
            <p className="block mb-0">consectetur adipisicing elit, sed do</p>
            <p className="block mb-0">{` eiusmod tempor incid idunt ut`}</p>
            <p className="block">{` labore et dolore.`}</p>
          </div>
        </motion.div>
        
        {/* Order - Top Right */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          {/* Order Icon */}
          <div
            className="absolute bottom-[417px] right-[324px] size-[63px] bg-center bg-cover bg-no-repeat"
            style={{ backgroundImage: `url('${imgOrderIcon}')` }}
          />
          
          {/* Order Title */}
          <div className="absolute bottom-[488px] right-[291px] w-[81px] h-7 flex flex-col font-bold justify-center leading-[0] not-italic text-[#40425c] text-[28.4px] text-left translate-x-[100%] translate-y-[50%]">
            <p className="block leading-[normal]">Order</p>
          </div>
          
          {/* Order Description */}
          <div className="absolute bottom-[422px] right-[291px] w-[254px] h-[92px] flex flex-col font-normal justify-center leading-[21.678px] not-italic text-[#a3a4a7] text-[14.8px] text-left translate-x-[100%] translate-y-[50%]">
            <p className="block mb-0">Lorem ipsum dolor sit amet,</p>
            <p className="block mb-0">{` consectetur adipisicing elit, sed do`}</p>
            <p className="block mb-0">{` eiusmod tempor incid idunt ut`}</p>
            <p className="block">{` labore et dolore.`}</p>
          </div>
        </motion.div>
        
        {/* Process - Bottom Left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {/* Process Icon */}
          <div
            className="absolute bottom-[122px] right-[324px] w-[63px] h-16 bg-center bg-cover bg-no-repeat"
            style={{ backgroundImage: `url('${imgProcessIcon}')` }}
          />
          
          {/* Process Title */}
          <div className="absolute bottom-[223px] right-[942px] w-28 h-7 flex flex-col font-bold justify-center leading-[0] not-italic text-[#3e405a] text-[28px] text-left translate-x-[100%] translate-y-[50%]">
            <p className="block leading-[normal]">Process</p>
          </div>
          
          {/* Process Description */}
          <div className="absolute bottom-[152.5px] right-[827px] w-64 h-[95px] flex flex-col font-normal justify-center leading-[22.207px] not-italic text-[#a7a9ac] text-[15.2px] text-right translate-y-[50%]">
            <p className="block mb-0">Lorem ipsum dolor sit amet,</p>
            <p className="block mb-0">{` consectetur adipisicing elit, sed do`}</p>
            <p className="block mb-0">{` eiusmod tempor incid idunt ut`}</p>
            <p className="block">{` labore et dolore.`}</p>
          </div>
        </motion.div>
        
        {/* Register - Bottom Right */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {/* Register Icon */}
          <div
            className="absolute bottom-[118px] right-[749px] w-[63px] h-[68px] bg-center bg-cover bg-no-repeat"
            style={{ backgroundImage: `url('${imgRegisterIcon}')` }}
          />
          
          {/* Register Title */}
          <div className="absolute bottom-[136.5px] right-[285px] w-[120px] h-[39px] flex flex-col font-bold justify-center text-[#4b4d66] text-[28.3px] translate-x-[100%] translate-y-[50%]">
            <p className="block leading-[normal]">Register</p>
          </div>
          
          {/* Register Description */}
          <div className="absolute bottom-[68px] right-[285px] w-[254px] h-[94px] flex flex-col font-normal justify-center leading-[22.4px] text-[#a7a8ab] text-[14.8px] translate-x-[100%] translate-y-[50%]">
            <p className="block mb-0">Lorem ipsum dolor sit amet,</p>
            <p className="block mb-0">{` consectetur adipisicing elit, sed do`}</p>
            <p className="block mb-0">{` eiusmod tempor incid idunt ut`}</p>
            <p className="block">labore et dolore.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}