import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Products } from './components/Products'
import { HowItWorks } from './components/HowItWorks'
import { BrandSection } from './components/BrandSection'
import { ProductShowcase } from './components/ProductShowcase'
import { TestimonialsAndFooter } from './components/TestimonialsAndFooter'

export default function App() {
  return (
    <main className="min-h-screen bg-[#fefefe]">
      {/* Header Navigation */}
      <Header />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Products Section */}
      <Products />
      
      {/* How It Works Section */}
      <HowItWorks />
      
      {/* Brand Identity Section */}
      <BrandSection />
      
      {/* Product Showcase Sections */}
      <ProductShowcase />
      
      {/* Combined Testimonials and Footer Section */}
      <TestimonialsAndFooter />
    </main>
  )
}