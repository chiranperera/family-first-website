import { motion } from 'motion/react'
import { ProductCard } from './ProductCard'

// Import all the required assets from the Figma design
import imgBackground from "figma:asset/fdf650c3cfd26ea5eb55ee709f8146584cbe11ab.png"
import imgBackground1 from "figma:asset/57a3cdceef18b4d27c346368577f1fe99ffa80a5.png"
import imgBackground2 from "figma:asset/5ac517190b734d36b618efb6d442c89bf33ea833.png"
import imgImage from "figma:asset/74a06d01a962d83278b9dc492235b3680bdffd1b.png"
import imgImage1 from "figma:asset/ea8373addb0ee9a48c0b500d3f1c633b46b0eba6.png"
import imgImage2 from "figma:asset/6d1206cd4d47393bde109e9401b3d9527929c727.png"
import imgImage3 from "figma:asset/3fd78e545765256868f1ea376e34f0a0bb561324.png"
import imgBackground3 from "figma:asset/4c3d00c05a45e08c23e470abe6c3dc75b5f9b336.png"
import imgBackground4 from "figma:asset/a69d3113cd3ee3649a0491e9e48cfd2027bc0c3c.png"
import imgBackground5 from "figma:asset/ad9c3a06693805c157446976a9cf63e9a7101b57.png"
import imgImage4 from "figma:asset/16f22fef8a896bfaa244f9951f25440dc51a985c.png"
import imgImage5 from "figma:asset/3a79aef186f0aea9c16b86299c2ce74eaaebae71.png"
import imgImage6 from "figma:asset/976ae8ed63a49a2de281e70dc019de97f6af733a.png"
import imgImage7 from "figma:asset/00ce5850eb396d1ed936089d459ba2af20c59aab.png"
import imgImage8 from "figma:asset/6382464cd98bbf69ab6291476aa919a48dc6ce17.png"
import imgBackground6 from "figma:asset/78133a696a2292641e6d3cae57c55f00ad392611.png"
import imgBackground7 from "figma:asset/3798226cd1e7e07d43e3693a077963519e6aca22.png"
import imgBackground8 from "figma:asset/144d7170fbf4f2412fd97de190ce024dec1dda5b.png"
import imgBackground9 from "figma:asset/5dea9fbd64081bb2d3251d25367409a96816ab26.png"
import imgImage9 from "figma:asset/12bf7576cf69ae390c05761c0653a0b9ef00f06d.png"
import imgImage10 from "figma:asset/d51a14ceb3e17c9eabba6da8050a3c40aa46421d.png"
import imgImage11 from "figma:asset/bd4ba2153c00941b72f33bfd031cc7af6dd5f22a.png"
import imgImage12 from "figma:asset/75ed6b2a7b1fa1e88de8fae61a13060b176d39a0.png"
import imgBackground10 from "figma:asset/f7a80ba39aaba6b9d4a1744ce0944c4aabccbe7e.png"
import imgBackground11 from "figma:asset/5ec8b1c4b9e89867afee3df8fae12dec11d558b0.png"
import imgBackground12 from "figma:asset/5b51c53c4723f908d83d9418687a4e4eb304ed22.png"
import imgImage13 from "figma:asset/34e39ff4bcf4865fed56e42afeffcdbbed05d193.png"
import imgImage14 from "figma:asset/63b10547396eb3d4641eb3306adcfd40ebdb3bb5.png"
import imgImage15 from "figma:asset/554b72ce0564eef8fbfc0360deeb037209321365.png"
import imgImage16 from "figma:asset/fdc2f9628e4236885c748723d13b18f4f3f351d9.png"
import imgBackground13 from "figma:asset/6424134b1eaf70cfbd4a4998ae3411c2213f80c8.png"
import imgImage17 from "figma:asset/af9defb7c0bef9c08998a399ce91e356513543e1.png"
import imgImage18 from "figma:asset/c904f496d81d43fe1c389161e4e3a4faeffba812.png"
import imgImage19 from "figma:asset/e0ffa462ca6bfde2c1e476aa1b52d75b8249f50a.png"

export function Products() {
  const products = [
    {
      id: 1,
      title: "Family-focused\ngenetics testing Kit",
      price: "$234.00",
      duration: "2-4weeks",
      description: "Lorem ipsum dolor sit amet con\nsectetur adipiscing elit.",
      backgroundImage: imgBackground3,
      productBackground: imgBackground2,
      productImage: imgImage,
      productIcon: imgImage1,
      decorativeImages: [imgImage2, imgImage3],
      featureBackgrounds: [imgBackground, imgBackground1],
      buttonBorder: "#4e796d",
      textColor: "#848594",
      rightOffset: 59,
      bottomOffset: 0
    },
    {
      id: 2,
      title: "Family-focused\ngenetics testing Kit", 
      price: "$234.00",
      duration: "2-4weeks",
      description: "Lorem ipsum dolor sit amet con\nsectetur adipiscing elit.",
      backgroundImage: imgBackground6,
      productBackground: "#fefefe",
      productImage: imgImage4,
      productIcon: imgImage5,
      decorativeImages: [imgImage6, imgImage7, imgImage8],
      featureBackgrounds: [imgBackground4, imgBackground5],
      buttonBorder: "#517c70",
      textColor: "#141416",
      rightOffset: 394,
      bottomOffset: 0,
      featured: true
    },
    {
      id: 3,
      title: "Family-focused\ngenetics testing Kit",
      price: "$234.00", 
      duration: "2-4weeks",
      description: "Lorem ipsum dolor sit amet con\nsectetur adipiscing elit.",
      backgroundImage: "#f8f9f9",
      productBackground: imgBackground9,
      productImage: imgImage9,
      productIcon: imgImage10,
      decorativeImages: [imgImage11, imgImage12],
      featureBackgrounds: [imgBackground7, imgBackground8],
      buttonBorder: "#5a8377",
      textColor: "#141416",
      rightOffset: 727,
      bottomOffset: 0
    },
    {
      id: 4,
      title: "Family-focused\ngenetics testing Kit",
      price: "$234.00",
      duration: "2-4weeks", 
      description: "Lorem ipsum dolor sit amet con\nsectetur adipiscing elit.",
      backgroundImage: imgBackground13,
      productBackground: imgBackground12,
      productImage: imgImage13,
      productIcon: imgImage14,
      decorativeImages: [imgImage15, imgImage16],
      featureBackgrounds: [imgBackground10, imgBackground11],
      buttonBorder: "#4f7a6e",
      textColor: "#0f0f14",
      rightOffset: 1067,
      bottomOffset: 0
    }
  ]

  return (
    <section id="products" className="py-20 bg-[#fefefe] relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-[22.9px] font-bold text-[#4c4f66] tracking-[3.893px] mb-8">
            OUR PRODUCT
          </h2>
        </motion.div>

        {/* Products Container - Exact positioning from Figma */}
        <div className="relative h-[667px] max-w-[1440px] mx-auto">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="absolute"
              style={{
                bottom: `${product.bottomOffset}px`,
                right: `${product.rightOffset}px`,
                width: product.id === 2 ? '321px' : product.id === 3 ? '318px' : '314px',
                height: '569px'
              }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        {/* Decorative Bottom Elements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex justify-center items-center mt-12 space-x-4"
        >
         
          
          {/* Decorative line */}
          <div 
            className="w-[664px] h-[11px] bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${imgImage19}')` }}
          />
           {/* Left circular icon */}
          <div 
            className="w-[47px] h-[47px] bg-cover bg-center bg-no-repeat rounded-[23.25px]"
            style={{ backgroundImage: `url('${imgImage17}')` }}
          />
          
          {/* Right circular icon */}
          <div 
            className="w-[47px] h-[46px] bg-cover bg-center bg-no-repeat rounded-[23.25px]"
            style={{ backgroundImage: `url('${imgImage18}')` }}
          />
        </motion.div>
      </div>
    </section>
  )
}