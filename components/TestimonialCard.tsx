interface Testimonial {
  id: number
  name: string
  role: string
  content: string
  image: string
  avatar: string
  productImage: string
}

interface TestimonialCardProps {
  testimonial: Testimonial
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-[#fefefe] rounded-2xl overflow-hidden shadow-sm h-full">
      
      {/* Product/Background Image */}
      <div 
        className="w-full h-60 bg-cover bg-center bg-no-repeat rounded-t-2xl"
        style={{ backgroundImage: `url('${testimonial.productImage}')` }}
      />
      
      {/* Content Section */}
      <div className="p-6 space-y-4">
        
        {/* Testimonial Text */}
        <blockquote className="text-[#9c9ca3] leading-relaxed text-center">
          {testimonial.content}
        </blockquote>
        
        {/* Author Section */}
        <div className="flex items-center justify-center space-x-3 pt-4">
          {/* Avatar */}
          <div 
            className="w-12 h-12 bg-cover bg-center bg-no-repeat rounded-full"
            style={{ backgroundImage: `url('${testimonial.avatar}')` }}
          />
          
          {/* Author Info */}
          <div className="text-center">
            <div className="font-bold text-[#686878]">
              {testimonial.name}
            </div>
            <div className="text-sm text-[#b8b8bc]">
              {testimonial.role}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}