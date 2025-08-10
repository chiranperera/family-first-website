interface Product {
  id: number
  title: string
  price: string
  duration: string
  description: string
  backgroundImage: string
  productBackground: string
  productImage: string
  productIcon: string
  decorativeImages: string[]
  featureBackgrounds: string[]
  buttonBorder: string
  textColor: string
  rightOffset: number
  bottomOffset: number
  featured?: boolean
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  // Define specific styling based on product ID
  const getCardBackground = () => {
    if (product.id === 3) {
      return { backgroundColor: '#f8f9f9' }
    }
    return { backgroundImage: `url('${product.backgroundImage}')` }
  }

  const getProductBackground = () => {
    if (product.productBackground === '#fefefe') {
      return { backgroundColor: '#fefefe' }
    }
    return { backgroundImage: `url('${product.productBackground}')` }
  }

  return (
    <div className="relative w-full h-full">
      
      {/* Main Card Background */}
      <div 
        className={`absolute bg-cover bg-center bg-no-repeat ${
          product.id === 1 ? 'bottom-[37px] right-1 w-[309px] h-[523px]' :
          product.id === 2 ? 'bottom-[50px] right-[5px] w-[311px] h-[510px]' :
          product.id === 3 ? 'bottom-[54px] right-[7px] w-[310px] h-[506px] rounded-tl-[39px] rounded-tr-[35px]' :
          'bottom-[42px] right-[3px] w-[309px] h-[518px]'
        }`}
        style={getCardBackground()}
      />
      
      {/* Product Title */}
      <div className={`absolute flex flex-col font-semibold justify-center text-center translate-x-[50%] translate-y-[50%] ${
        product.id === 1 ? 'bottom-[517.5px] right-[157.5px] h-[53px] text-[17.1px] leading-[22.519px] w-[203px]' :
        product.id === 2 ? 'bottom-[517px] right-[158.5px] h-[52px] text-[17.4px] leading-[23.616px] w-[203px]' :
        product.id === 3 ? 'bottom-[517.5px] right-[160.5px] h-[53px] text-[17.1px] leading-[22.519px] w-[203px]' :
        'bottom-[517.5px] right-[157px] h-[53px] text-[17px] leading-[24.5px] w-[202px]'
      }`} style={{ color: product.textColor }}>
        {product.title.split('\n').map((line, index) => (
          <p key={index} className={index === 0 ? "block mb-0" : "block"}>
            {line}
          </p>
        ))}
      </div>
      
      {/* Product Image Container */}
      <div className={`absolute ${
        product.id === 1 ? 'bottom-[219px] right-[17px] w-[283px] h-[263px]' :
        product.id === 2 ? 'bottom-[219px] right-[19px] w-[283px] h-[263px]' :
        product.id === 3 ? 'bottom-[219px] right-[22px] w-[282px] h-[263px]' :
        'bottom-[219px] right-[18px] w-[282px] h-[263px]'
      }`}>
        
        {/* Product Background */}
        <div 
          className={`absolute bg-cover bg-center bg-no-repeat ${
            product.id === 1 ? 'bottom-0 right-px w-[282px] h-[263px]' :
            product.id === 2 ? 'bottom-0 right-0 w-[282px] h-[263px] rounded-[42px] border-2 border-neutral-50' :
            product.id === 3 ? 'bottom-0 right-0 w-[280px] h-[263px]' :
            'bottom-0 right-0 w-[281px] h-[263px]'
          }`}
          style={getProductBackground()}
        />
        
        {/* Main Product Image */}
        <div 
          className={`absolute bg-cover bg-center bg-no-repeat ${
            product.id === 1 ? 'bottom-[30px] h-[198px] right-[38px] w-[211px] rounded-bl-[10px] rounded-br-[13px] rounded-tl-[6px] rounded-tr-[7px]' :
            product.id === 2 ? 'bottom-8 h-[196px] right-[38px] w-[209px] rounded-br-[6px] rounded-tl-[9px]' :
            product.id === 3 ? 'bottom-[34px] h-48 right-9 w-[204px] rounded-bl-[12px] rounded-br-[13px] rounded-tl-[6px] rounded-tr-[9px]' :
            'bottom-[34px] h-[190px] right-[37px] w-[202px] rounded-bl-[12px] rounded-tl-[6px] rounded-tr-[7px]'
          }`}
          style={{ backgroundImage: `url('${product.productImage}')` }}
        />
        
        {/* Product Icon */}
        <div 
          className={`absolute bg-cover bg-center bg-no-repeat ${
            product.id === 1 ? 'bottom-12 right-[220px] size-[18px]' :
            product.id === 2 ? 'bottom-[46px] right-[219px] size-[17px]' :
            product.id === 3 ? 'bottom-[52px] right-[213px] size-4' :
            'bottom-[52px] h-4 right-[212px] w-[15px]'
          }`}
          style={{ backgroundImage: `url('${product.productIcon}')` }}
        />
        
        {/* Brand Logo Text */}
        <div className={`absolute flex flex-col font-bold justify-center text-left translate-x-[100%] translate-y-[50%] ${
          product.id === 1 ? 'bottom-[149px] right-[172px] h-11 leading-[19.85px] text-[19.2px] text-[#5a5a5a] w-[88px]' :
          product.id === 2 ? 'bottom-[146.5px] right-[170px] h-[43px] leading-[20.705px] text-[18.9px] text-[#636363] w-[87px]' :
          product.id === 3 ? 'bottom-[149px] right-[165px] h-[42px] leading-[19.5px] text-[18.2px] text-[#5d5d5d] w-[84px]' :
          'bottom-[148.5px] right-[165px] h-[43px] leading-[18.722px] text-[18.1px] text-[#5a5a5a] w-[84px]'
        }`}>
          <p className="block mb-0">FAMILY</p>
          <p className="block">FIRST DX</p>
        </div>
        
        {/* Decorative Images */}
        {product.decorativeImages.map((img, index) => (
          <div 
            key={index}
            className={`absolute bg-cover bg-center bg-no-repeat ${
              index === 0 ? (
                product.id === 1 ? 'bottom-[179px] h-[29px] right-[49px] w-[35px]' :
                product.id === 2 ? 'bottom-[107px] h-8 right-[213px] w-4' :
                product.id === 3 ? 'bottom-[178px] h-7 right-[47px] w-[33px]' :
                'bottom-[177px] h-7 right-[47px] w-[33px]'
              ) : index === 1 ? (
                product.id === 1 ? 'bottom-[189px] h-6 right-[209px] w-[27px]' :
                product.id === 2 ? 'bottom-44 h-[29px] right-12 w-[35px]' :
                product.id === 3 ? 'bottom-[188px] h-6 right-[201px] w-[27px]' :
                'bottom-[187px] h-6 right-[200px] w-[27px]'
              ) : (
                product.id === 2 ? 'bottom-[187px] h-6 right-[207px] w-7' : ''
              )
            }`}
            style={{ backgroundImage: `url('${img}')` }}
          />
        ))}
      </div>
      
      {/* Product Description */}
      <div className={`absolute flex flex-col font-normal justify-center text-center translate-x-[50%] translate-y-[50%] ${
        product.id === 1 ? 'bottom-[183.5px] right-[156px] h-[47px] leading-[19.68px] text-[14.5px] text-[#a9a9ae] w-[218px]' :
        product.id === 2 ? 'bottom-[183.5px] right-[157.5px] h-[47px] leading-[19.844px] text-[14.2px] text-[#afafb4] w-[217px]' :
        product.id === 3 ? 'bottom-[183.5px] right-[160.5px] h-[47px] leading-[19.844px] text-[14.2px] text-[#afb0b4] w-[217px]' :
        'bottom-[183.5px] right-[156px] h-[47px] leading-[20.639px] text-[14.1px] text-[#b0b0b4] w-[216px]'
      }`}>
        {product.description.split('\n').map((line, index) => (
          <p key={index} className={index === 0 ? "block mb-0" : "block"}>
            {line}
          </p>
        ))}
      </div>
      
      {/* Test Result Info */}
      <div className={`absolute flex flex-col font-normal justify-center leading-[0] text-left translate-x-[100%] translate-y-[50%] ${
        product.id === 1 ? 'bottom-[141.5px] right-[279px] h-[19px] text-[13.9px] text-[#8b8b8b] w-[163px]' :
        product.id === 2 ? 'bottom-[141.5px] right-[280px] h-[19px] text-[13.9px] text-[#8c8c8c] w-[163px]' :
        product.id === 3 ? 'bottom-[139px] right-[283px] h-5 text-[14.1px] text-[#8e8e8e] w-[163px]' :
        'bottom-[138px] right-[279px] h-5 text-[14.1px] text-[#909090] w-[163px]'
      }`}>
        <p className="block leading-[normal]">Rapid test. Get Result in</p>
      </div>
      
      {/* Duration */}
      <div className={`absolute flex flex-col font-normal justify-center leading-[0] text-left translate-x-[100%] translate-y-[50%] ${
        product.id === 1 ? 'bottom-[142px] right-[113px] text-[14.8px] text-[#89a39c] w-[75px]' :
        product.id === 2 ? 'bottom-[142px] right-[114px] text-[14.8px] text-[#89a39b] w-[75px]' :
        product.id === 3 ? 'bottom-[139px] right-[117px] text-[14.8px] text-[#87a29a] w-[75px]' :
        'bottom-[138px] right-[113px] h-[18px] text-[13.5px] text-[#8ba59d] w-[75px]'
      }`}>
        <p className="block leading-[normal]">{product.duration}</p>
      </div>
      
      {/* Price */}
      <div className={`absolute flex flex-col font-semibold justify-center leading-[0] text-left translate-x-[100%] translate-y-[50%] ${
        product.id === 1 ? 'bottom-[88.5px] right-[297px] h-[21px] text-[18.4px] text-[#636579] w-[130px]' :
        product.id === 2 ? 'bottom-[89px] right-[299px] h-[22px] text-[19.3px] text-[#64667b] w-[131px]' :
        product.id === 3 ? 'bottom-[89px] right-[301px] h-[22px] text-[19.3px] text-[#63657a] w-[130px]' :
        'bottom-[88.5px] right-[298px] h-[21px] text-[19.3px] text-[#64667a] w-[130px]'
      }`}>
        <p className="block leading-[normal]">{product.price}</p>
      </div>
      
      {/* Pics Label */}
      <div className={`absolute flex flex-col font-normal justify-center leading-[0] text-left translate-x-[100%] translate-y-[50%] ${
        product.id === 1 ? 'bottom-[86px] right-[212px] text-[13.5px] text-[#b4b4bb] w-[27px]' :
        product.id === 2 ? 'bottom-[86px] right-[213px] h-4 text-[12.7px] text-[#b7b7be] w-[26px]' :
        product.id === 3 ? 'bottom-[86px] right-[216px] text-[13.1px] text-[#b4b4bb] w-[27px]' :
        'bottom-[86px] right-[213px] text-[13.1px] text-[#b9bac1] w-[27px]'
      }`}>
        <p className="block leading-[normal]">pics</p>
      </div>
      
      {/* Order Button */}
      <div className={`absolute ${
        product.id === 1 ? 'bottom-[65px] h-[49px] right-5 w-[134px]' :
        product.id === 2 ? 'bottom-16 h-[50px] right-[22px] w-[134px]' :
        product.id === 3 ? 'bottom-[65px] h-[49px] right-6 w-[134px]' :
        'bottom-[65px] h-[49px] right-[21px] w-[134px]'
      }`}>
        <div 
          className={`absolute bg-[#256050] ${
            product.id === 1 ? 'bottom-[3px] h-[41px] right-[3px] rounded-[18px] w-[126px]' :
            product.id === 2 ? 'bottom-1 h-[41px] right-0.5 rounded-[19px] w-[127px]' :
            product.id === 3 ? 'bottom-[3px] h-[41px] right-0.5 rounded-[19px] w-32' :
            'bottom-[3px] h-[41px] right-[3px] rounded-[18px] w-[126px]'
          } border border-solid`}
          style={{ borderColor: product.buttonBorder }}
        />
        <div className={`absolute flex flex-col font-bold justify-center leading-[0] text-white text-left translate-x-[100%] translate-y-[50%] ${
          product.id === 1 ? 'bottom-6 h-[18px] right-[104px] text-[14px] w-[76px]' :
          product.id === 2 ? 'bottom-[25px] h-[18px] right-[104px] text-[14.4px] w-[76px]' :
          product.id === 3 ? 'bottom-6 h-[18px] right-[104px] text-[14.4px] w-[76px]' :
          'bottom-6 h-[18px] right-[104px] text-[14.4px] w-[76px]'
        }`}>
          <p className="block leading-[normal]">Order Now</p>
        </div>
      </div>
      
      {/* Features */}
      <div className={`absolute ${
        product.id === 1 ? 'bottom-[5px] h-[50px] right-[5px] w-[308px]' :
        product.id === 2 ? 'bottom-[5px] h-[51px] right-1.5 w-[308px]' :
        product.id === 3 ? 'bottom-[5px] h-[51px] right-[9px] w-[308px]' :
        'bottom-[7px] h-[49px] right-[5px] w-[308px]'
      }`}>
        
        {/* Feature Background */}
        <div 
          className={`absolute bg-[#f4f4f4] ${
            product.id === 1 ? 'bottom-0 h-[49px] right-0.5 rounded-br-[35px] rounded-tl-[22px] rounded-tr-[3px] w-[304px]' :
            product.id === 2 ? 'bottom-0 h-[49px] right-0 rounded-br-[36px] rounded-tl-[10px] w-[308px]' :
            product.id === 3 ? 'bottom-0 h-[49px] right-0 rounded-tl-[7px] w-[306px]' :
            'bottom-0 h-[47px] right-0.5 rounded-br-[32px] rounded-tl-[7px] w-[304px]'
          }`}
        />
        
        {/* Ships in 2-3 days */}
        <div className={`absolute flex flex-col font-normal justify-center leading-[0] text-left translate-x-[100%] translate-y-[50%] ${
          product.id === 1 ? 'bottom-[26.5px] h-[17px] right-[125px] text-[12.3px] text-[#a9a9b2] w-[104px]' :
          product.id === 2 ? 'bottom-[26.5px] h-[17px] right-[126px] text-[12.3px] text-[#a7a7b0] w-[104px]' :
          product.id === 3 ? 'bottom-[26.5px] h-[17px] right-[125px] text-[12.3px] text-[#a7a8b0] w-[104px]' :
          'bottom-6 h-[18px] right-[126px] text-[12.3px] text-[#a8a9b2] w-[104px]'
        }`}>
          <p className="block leading-[normal]">Ships in 2-3 days</p>
        </div>
        
        {/* Ships icon */}
        <div 
          className={`absolute bg-cover bg-center bg-no-repeat size-2.5 ${
            product.id === 1 ? 'bottom-[21px] right-[126px]' :
            product.id === 2 ? 'bottom-[21px] right-[127px]' :
            product.id === 3 ? 'bottom-[21px] right-[126px]' :
            'bottom-[19px] right-[127px]'
          }`}
          style={{ backgroundImage: `url('${product.featureBackgrounds[1]}')` }}
        />
        
        {/* Eligible for insurance */}
        <div className={`absolute flex flex-col font-normal justify-center leading-[0] text-left translate-x-[100%] translate-y-[50%] ${
          product.id === 1 ? 'bottom-[26.5px] h-[17px] right-[270px] text-[12.3px] text-[#abacb4] w-[123px]' :
          product.id === 2 ? 'bottom-[26.5px] h-[17px] right-[271px] text-[12.3px] text-[#a9a9b2] w-[123px]' :
          product.id === 3 ? 'bottom-[26.5px] h-[17px] right-[270px] text-[12.3px] text-[#a9a9b2] w-[123px]' :
          'bottom-[24.5px] h-[17px] right-[271px] text-[12.3px] text-[#ababb4] w-[123px]'
        }`}>
          <p className="block leading-[normal]">Eligible for insurance</p>
        </div>
        
        {/* Insurance icon */}
        <div 
          className={`absolute bg-cover bg-center bg-no-repeat size-2.5 ${
            product.id === 1 ? 'bottom-[21px] right-[273px]' :
            product.id === 2 ? 'bottom-[21px] right-[274px]' :
            product.id === 3 ? 'bottom-[21px] right-[273px]' :
            'bottom-[19px] right-[274px]'
          }`}
          style={{ backgroundImage: `url('${product.featureBackgrounds[0]}')` }}
        />
      </div>
    </div>
  )
}