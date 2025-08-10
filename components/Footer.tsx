import { Button } from './ui/button'
import { ChevronRight } from 'lucide-react'

export function Footer() {
  const scrollToProducts = () => {
    const element = document.getElementById('products')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-[#fefefe] relative">
      
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('figma:asset/dae7fed543588dc58dd3ecff5fbe1af8c63d5018.png')" }}
      />
      
      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Top Section with CTA */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <div className="text-4xl lg:text-5xl font-extralight text-[#6d6f81] mb-2">
              PRODUCTS FOR
            </div>
            <div className="text-4xl lg:text-5xl font-extrabold text-[#2d3050] mb-2">
              HIGH-QUALITY
            </div>
            <div className="text-4xl lg:text-5xl font-extralight text-[#686a7d] mb-2">
              REFINED
            </div>
            <div className="text-4xl lg:text-5xl font-extrabold text-[#323555]">
              GLOBAL MARKETS
            </div>
          </div>
          
          <Button
            onClick={scrollToProducts}
            className="bg-[#256050] text-[#93b0a8] border border-[#467265] hover:bg-[#1d4a3d] rounded-full px-8 py-4 text-lg font-bold group transition-all duration-300"
          >
            START YOUR TEST
            <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
        
        {/* Separator Line */}
        <div 
          className="w-full h-1 bg-cover bg-center bg-no-repeat mb-16"
          style={{ backgroundImage: "url('figma:asset/a3713792b20598ca805059904784c94bbcbd6191.png')" }}
        />

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          
          {/* Company Info */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center space-x-2 mb-6">
              <div 
                className="w-12 h-6 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('figma:asset/5645ae4b79eae9b56ede9293f8b13ed685e05ccc.png')" }}
              />
              <div className="flex items-center">
                <span className="text-xl font-normal text-[#595959]">FAMILY</span>
                <span className="text-xl font-extrabold text-[#3a3a3a] ml-2">FIRST DX</span>
              </div>
            </div>
            
            <p className="text-[#9b9ba3] leading-relaxed mb-6 max-w-md">
              We are building a modern, family-focused genetics testing company that provides at-home test kits for carrier screening, paediatric panels, and pharmacogenomics.
            </p>
            
            <p className="text-[#9c9ba4] text-sm">
              2025 Family First Dx. allright reserved
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-[#6f6e7e] font-normal mb-6">QUICK LINKS</h4>
            <ul className="space-y-4">
              <li><button className="text-[#9f9f9f] hover:text-[#4e4e4e] transition-colors text-left">Home</button></li>
              <li><button className="text-[#939393] hover:text-[#4e4e4e] transition-colors text-left">Test</button></li>
              <li><button className="text-[#979797] hover:text-[#4e4e4e] transition-colors text-left">Product</button></li>
              <li><button className="text-[#989898] hover:text-[#4e4e4e] transition-colors text-left">Activation</button></li>
              <li><button className="text-[#989898] hover:text-[#4e4e4e] transition-colors text-left">About Us</button></li>
            </ul>
          </div>
          
          {/* Resources */}
          <div>
            <h4 className="text-[#70707f] font-bold mb-6">RESOURCE</h4>
            <ul className="space-y-4">
              <li><button className="text-[#a0a0a7] hover:text-[#4e4e4e] transition-colors text-left">Cookie notices</button></li>
              <li><button className="text-[#9e9da5] hover:text-[#4e4e4e] transition-colors text-left">Terms and conditions</button></li>
              <li><button className="text-[#a2a1a9] hover:text-[#4e4e4e] transition-colors text-left">Privacy notice</button></li>
              <li><button className="text-[#9b9ba2] hover:text-[#4e4e4e] transition-colors text-left">Cookie consent</button></li>
              <li><button className="text-[#a1a0a8] hover:text-[#4e4e4e] transition-colors text-left">Accessibility</button></li>
              <li><button className="text-[#9b9ba3] hover:text-[#4e4e4e] transition-colors text-left">Disclaimers</button></li>
            </ul>
          </div>
          
          {/* Trust Badges */}
          <div>
            <h4 className="text-[#6f6f7e] font-bold mb-6">TRUST BADGES</h4>
            
            {/* HIPAA Compliance */}
            <div className="mb-6">
              <div className="text-2xl font-bold text-[#489dc7] mb-1">HIPAA</div>
              <div className="text-xs text-[#adccd7]">COMPLIANT</div>
            </div>
            
            {/* HIPAA Badge */}
            <div 
              className="w-20 h-16 bg-cover bg-center bg-no-repeat mb-6"
              style={{ backgroundImage: "url('figma:asset/fe61040671d908cf07682147bdb2617f4d3de19b.png')" }}
            />
            
            {/* Clinical Organization */}
            <div className="mb-4">
              <div className="text-xs text-[#c5c5c5] mb-2">ORGANIZATION</div>
              <div className="flex items-center space-x-2">
                <div 
                  className="w-8 h-8 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: "url('figma:asset/6c978418441af62a644995b7dd1c1f6c632bb4ab.png')" }}
                />
                <div className="text-sm text-[#87a36f]">physicians review</div>
              </div>
            </div>
            
            {/* Laboratory Organization */}
            <div 
              className="w-16 h-16 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: "url('figma:asset/31335728e368ccc5bb2a7ef1999b36ff93306313.png')" }}
            />
            <div className="text-xs text-[#c0c2cd] mt-2 leading-tight">
              <div>Cinical</div>
              <div>Laboratory</div> 
              <div>Improvement</div>
              <div>Amendments</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}