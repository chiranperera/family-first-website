import { motion } from 'motion/react'
import { TestimonialCard } from './TestimonialCard'

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "MOAZ",
      role: "CEO THINKTURKEY", 
      content: "\"Working with Faza and his team was an incredibly professional experience. Their dedication to excellence and customer service is at another level.\"",
      image: "figma:asset/ae115aa035bff9ccc3d1479088af491337a0c145.png",
      avatar: "figma:asset/81cbe8c89d2e99fbb867ba7b8598056f4a00bd36.png",
      productImage: "figma:asset/1e6f93f5ae19da895f5274e64ed5121ba75ea451.png"
    },
    {
      id: 2,
      name: "MOAZ", 
      role: "CEO THINKTURKEY",
      content: "\"For our shareholders, we provide long-term value creation. For communities around the world.\"",
      image: "figma:asset/b444cce42fbdf5ae0b2b802a23d51259d788f988.png",
      avatar: "figma:asset/789bb8907df2da62ea0627f7a779c3c3d656c140.png", 
      productImage: "figma:asset/00a64c14fba4be458243760f378039073bd482e6.png"
    },
    {
      id: 3,
      name: "MOAZ",
      role: "CEO THINKTURKEY",
      content: "\"Hatypo Studio revamped our website, making it beautiful and easy to use We've seen great results since the launch!\"",
      image: "figma:asset/414cb535bb38096ceb2ef598c08f942e5419064c.png",
      avatar: "figma:asset/b444cce42fbdf5ae0b2b802a23d51259d788f988.png",
      productImage: "figma:asset/789bb8907df2da62ea0627f7a779c3c3d656c140.png"
    },
    {
      id: 4,
      name: "MOAZ",
      role: "CEO THINKTURKEY", 
      content: "\"Faza is the best web designer i have ever cooperated. His revise is very quickly, and allows limtless revise if you are not satisfied. highly recommend!\"",
      image: "figma:asset/436ad2791ebe279782bae8a552256dc32eae44e9.png",
      avatar: "figma:asset/04083ddf249e4f6bf0447012ec2f97eb968dc58c.png",
      productImage: "figma:asset/b543c2fa351c921580d494d68c6a009cc5048cb3.png"
    }
  ]

  return (
    <section className="py-20 bg-[#fefefe] relative">
      
      {/* Background decorative image */}
      <div 
        className="absolute top-0 right-0 w-96 h-24 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('figma:asset/b59919c09a22436ecb1fb9c01d77c429aaa81aa9.png')" }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl lg:text-7xl font-extrabold text-[#222548] mb-8">
            TESTIMONIALS
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <TestimonialCard testimonial={testimonial} />
            </motion.div>
          ))}
        </div>

        {/* Decorative bottom elements */}
        <div className="flex justify-center items-center mt-16 space-x-4">
          <div 
            className="w-12 h-12 bg-cover bg-center bg-no-repeat rounded-full"
            style={{ backgroundImage: "url('figma:asset/b0e94711fac530609486cbdc17221b32b14e5679.png')" }}
          />
          <div 
            className="w-12 h-12 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('figma:asset/b543c2fa351c921580d494d68c6a009cc5048cb3.png')" }}
          />
          <div 
            className="w-full max-w-2xl h-3 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('figma:asset/b59919c09a22436ecb1fb9c01d77c429aaa81aa9.png')" }}
          />
        </div>
      </div>
    </section>
  )
}