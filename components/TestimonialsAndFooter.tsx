import { motion } from "motion/react";

// Import all the required assets from the Figma design
import imgImage from "figma:asset/836d7a38533927d1c922b043d723e9f349d7fe0e.png";
import imgImage1 from "figma:asset/31335728e368ccc5bb2a7ef1999b36ff93306313.png";
import imgImage2 from "figma:asset/fe61040671d908cf07682147bdb2617f4d3de19b.png";
import imgImage3 from "figma:asset/6c978418441af62a644995b7dd1c1f6c632bb4ab.png";
import imgImage4 from "figma:asset/5645ae4b79eae9b56ede9293f8b13ed685e05ccc.png";
import imgBackground from "figma:asset/a3713792b20598ca805059904784c94bbcbd6191.png";
import imgImage5 from "figma:asset/81cbe8c89d2e99fbb867ba7b8598056f4a00bd36.png";
import imgImage6 from "figma:asset/1e6f93f5ae19da895f5274e64ed5121ba75ea451.png";
import imgImage7 from "figma:asset/b444cce42fbdf5ae0b2b802a23d51259d788f988.png";
import imgImage8 from "figma:asset/789bb8907df2da62ea0627f7a779c3c3d656c140.png";
import imgImage9 from "figma:asset/00a64c14fba4be458243760f378039073bd482e6.png";
import imgImage10 from "figma:asset/414cb535bb38096ceb2ef598c08f942e5419064c.png";
import imgImage11 from "figma:asset/ae115aa035bff9ccc3d1479088af491337a0c145.png";
import imgImage12 from "figma:asset/436ad2791ebe279782bae8a552256dc32eae44e9.png";
import imgImage13 from "figma:asset/04083ddf249e4f6bf0447012ec2f97eb968dc58c.png";
import imgImage14 from "figma:asset/b543c2fa351c921580d494d68c6a009cc5048cb3.png";
import imgImage15 from "figma:asset/b59919c09a22436ecb1fb9c01d77c429aaa81aa9.png";
import imgImage16 from "figma:asset/b0e94711fac530609486cbdc17221b32b14e5679.png";
import imgBackground1 from "figma:asset/dae7fed543588dc58dd3ecff5fbe1af8c63d5018.png";

export function TestimonialsAndFooter() {
  const scrollToProducts = () => {
    const element = document.getElementById("products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-[#fdfdfd] h-[1439px] overflow-hidden">
      <div className="absolute h-[1439px] w-[1440px] right-0 bottom-0 bg-[#fdfdfd]" />

      {/* Footer Background */}
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-0 h-[584px] right-0 w-[1440px]"
        style={{ backgroundImage: `url('${imgBackground1}')` }}
      />

      {/* Main Footer Content */}
      <div className="absolute bg-[rgba(0,0,0,0)] bottom-0 h-[586px] right-0 w-[1440px]">
        {/* CLIA Logo and Text */}
        <div
          className="absolute bg-center bg-cover bg-no-repeat bottom-[17px] right-[303px] size-[70px]"
          style={{ backgroundImage: `url('${imgImage1}')` }}
        />
        <div className="absolute bottom-[54px] flex flex-col font-normal h-[46px] justify-center leading-[11.25px] not-italic right-[296px] text-[#c0c2cd] text-[10px] text-left translate-x-[100%] translate-y-[50%] w-[77px]">
          <p className="block mb-0">Cinical</p>
          <p className="block mb-0">Laboratory</p>
          <p className="block mb-0">Improvement</p>
          <p className="block">Amendments</p>
        </div>

        {/* Resource Links */}
        <div className="absolute bottom-[71.5px] flex flex-col font-semibold h-[17px] justify-center leading-[0] not-italic right-[640px] text-[#a1a0a8] text-[13.1px] text-left translate-x-[100%] translate-y-[50%] w-[136px]">
          <p className="block leading-[normal]">
            Accessibility
          </p>
        </div>
        <div className="absolute bottom-[110.5px] flex flex-col font-semibold h-[17px] justify-center leading-[0] not-italic right-[640px] text-[#9b9ba3] text-[13.1px] text-left translate-x-[100%] translate-y-[50%] w-[74px]">
          <p className="block leading-[normal]">Disclaimers</p>
        </div>

        {/* Quick Links */}
        <div className="absolute bottom-[117px] flex flex-col font-semibold justify-center leading-[0] not-italic right-[833px] text-[#989898] text-[13.4px] text-left translate-x-[100%] translate-y-[50%] w-[61px]">
          <p className="block leading-[normal]">About Us</p>
        </div>

        {/* Copyright */}
        <div className="absolute bottom-[121.5px] flex flex-col font-semibold h-[21px] justify-center leading-[0] not-italic right-[1250px] text-[#9c9ba4] text-[14.5px] text-left translate-x-[100%] translate-y-[50%] w-[261px]">
          <p className="block leading-[normal]">
            2025 Family First Dx. allright reserved
          </p>
        </div>

        {/* HIPAA Badge */}
        <div
          className="absolute bg-center bg-cover bg-no-repeat bottom-[119px] h-[72px] right-[289px] w-[85px]"
          style={{ backgroundImage: `url('${imgImage2}')` }}
        />
        <div className="absolute bottom-[136.5px] flex flex-col font-normal h-[15px] justify-center leading-[0] not-italic right-[316px] text-[#adccd7] text-[13.3px] text-left translate-x-[100%] translate-y-[50%] w-20">
          <p className="block leading-[normal]">COMPLIANT</p>
        </div>
        <div className="absolute bottom-[156px] flex flex-col font-bold h-6 justify-center leading-[0] not-italic right-[315px] text-[#489dc7] text-[25.5px] text-left translate-x-[100%] translate-y-[50%] w-20">
          <p className="block leading-[normal]">HIPAA</p>
        </div>

        {/* More Resource Links */}
        <div className="absolute bottom-[148px] flex flex-col font-semibold h-[18px] justify-center leading-[0] not-italic right-[640px] text-[#a2a1a9] text-[13.1px] text-left translate-x-[100%] translate-y-[50%] w-[90px]">
          <p className="block leading-[normal]">
            Privacy notice
          </p>
        </div>
        <div className="absolute bottom-[153px] flex flex-col font-semibold justify-center leading-[0] not-italic right-[833px] text-[#989898] text-[13.4px] text-left translate-x-[100%] translate-y-[50%] w-[83px]">
          <p className="block leading-[normal]">Activation</p>
        </div>
        <div className="absolute bottom-[186.5px] flex flex-col font-semibold h-[17px] justify-center leading-[0] not-italic right-[640px] text-[#9e9da5] text-[13.1px] text-left translate-x-[100%] translate-y-[50%] w-[163px]">
          <p className="block leading-[normal]">
            Terms and conditions
          </p>
        </div>
        <div className="absolute bottom-[189px] flex flex-col font-semibold justify-center leading-[0] not-italic right-[833px] text-[#979797] text-[13.4px] text-left translate-x-[100%] translate-y-[50%] w-[52px]">
          <p className="block leading-[normal]">Product</p>
        </div>
        <div className="absolute bottom-56 flex flex-col font-semibold justify-center leading-[0] not-italic right-[640px] text-[#a0a0a7] text-[13.1px] text-left translate-x-[100%] translate-y-[50%] w-[95px]">
          <p className="block leading-[normal]">
            Cookie notices
          </p>
        </div>
        <div className="absolute bottom-[224.5px] flex flex-col font-semibold h-[15px] justify-center leading-[0] not-italic right-[833px] text-[#939393] text-[13.4px] text-left translate-x-[100%] translate-y-[50%] w-[29px]">
          <p className="block leading-[normal]">Test</p>
        </div>

        {/* Organization */}
        <div className="absolute bottom-[230px] flex flex-col font-normal h-3 justify-center leading-[0] not-italic right-[308px] text-[#c5c5c5] text-[12.2px] text-left translate-x-[100%] translate-y-[50%] w-[107px]">
          <p className="block leading-[normal]">ORGANIZATION</p>
        </div>
        <div className="absolute bottom-[246px] flex flex-col font-normal h-5 justify-center leading-[0] not-italic right-[332px] text-[#87a36f] text-[15.4px] text-left translate-x-[100%] translate-y-[50%] w-[132px]">
          <p className="block leading-[normal]">
            physicians review
          </p>
        </div>
        <div
          className="absolute bg-center bg-cover bg-no-repeat bottom-[225px] h-9 right-[338px] w-[37px]"
          style={{ backgroundImage: `url('${imgImage3}')` }}
        />

        <div className="absolute bottom-[259.5px] flex flex-col font-semibold h-[17px] justify-center leading-[0] not-italic right-[640px] text-[#9b9ba2] text-[13.1px] text-left translate-x-[100%] translate-y-[50%] w-[100px]">
          <p className="block leading-[normal]">
            Cookie consent
          </p>
        </div>
        <div className="absolute bottom-[260px] flex flex-col font-semibold justify-center leading-[0] not-italic right-[833px] text-[#9f9f9f] text-[13.4px] text-left translate-x-[100%] translate-y-[50%] w-[39px]">
          <p className="block leading-[normal]">Home</p>
        </div>

        {/* Company Description */}
        <div className="absolute bottom-[220.5px] flex flex-col font-semibold h-[95px] justify-center leading-[0] not-italic right-[1250px] text-[#9b9ba3] text-[13.3px] text-left translate-x-[100%] translate-y-[50%] w-[324px]">
          <p className="block leading-[21.464px] whitespace-pre-wrap">{`We are building a modern, family-focused genetics testing company that provides at-home test kits  for carrier screening, paediatric panels, and pharmacogenomics.`}</p>
        </div>

        {/* Column Headers */}
        <div className="absolute bottom-[317px] flex flex-col font-bold h-5 justify-center leading-[0] not-italic right-[374px] text-[#6f6f7e] text-[14.8px] text-left translate-x-[100%] translate-y-[50%] w-[122px]">
          <p className="block leading-[normal]">TRUST BADGES</p>
        </div>
        <div className="absolute bottom-[317px] flex flex-col font-bold h-5 justify-center leading-[0] not-italic right-[641px] text-[#70707f] text-[15.1px] text-left translate-x-[100%] translate-y-[50%] w-[85px]">
          <p className="block leading-[normal]">RESOURCE</p>
        </div>
        <div className="absolute bottom-[316.5px] flex flex-col font-normal h-[21px] justify-center leading-[0] not-italic right-[833px] text-[#6f6e7e] text-[15.5px] text-left translate-x-[100%] translate-y-[50%] w-[100px]">
          <p className="block leading-[normal]">QUICK LINKS</p>
        </div>

        {/* Company Logo and Name */}
        <div className="absolute bottom-[314px] flex flex-col font-extrabold h-[30px] justify-center leading-[0] not-italic right-[1066px] text-[#3a3a3a] text-[26.9px] text-left translate-x-[100%] translate-y-[50%] w-[129px]">
          <p className="block leading-[normal]">FIRST DX</p>
        </div>
        <div className="absolute bottom-[314.5px] flex flex-col font-normal h-[29px] justify-center leading-[0] not-italic right-[1185px] text-[#595959] text-[28.9px] text-left translate-x-[100%] translate-y-[50%] w-28">
          <p className="block leading-[normal]">FAMILY</p>
        </div>
        <div
          className="absolute bg-center bg-cover bg-no-repeat bottom-[302px] h-6 right-[1198px] w-[49px]"
          style={{ backgroundImage: `url('${imgImage4}')` }}
        />

        {/* Separator Line */}
        <div
          className="absolute bg-center bg-cover bg-no-repeat bottom-[382px] h-[3px] right-[190px] w-[1058px]"
          style={{ backgroundImage: `url('${imgBackground}')` }}
        />

        {/* START YOUR TEST Button */}
        <div className="absolute bg-[rgba(0,0,0,0)] bottom-[430px] h-[65px] right-[185px] w-[223px]">
          <div className="absolute bg-[#256050] bottom-[3px] h-[57px] right-1 rounded-[26px] w-[213px] border border-[#467265]" />
          <div
            className="absolute bg-center bg-cover bg-no-repeat bottom-[21px] h-4 right-[27px] w-[15px]"
            style={{ backgroundImage: `url('${imgImage}')` }}
          />
          <button
            onClick={scrollToProducts}
            className="absolute bottom-[32.5px] flex flex-col font-bold h-[23px] justify-center leading-[0] not-italic right-48 text-[#93b0a8] text-[14.8px] text-left translate-x-[100%] translate-y-[50%] w-[145px] bg-transparent border-none cursor-pointer"
          >
            <p className="block leading-[normal]">
              START YOUR TEST
            </p>
          </button>
        </div>

        {/* Footer Title */}
        <div className="absolute bottom-[443.5px] flex flex-col font-extrabold h-[53px] justify-center leading-[0] not-italic right-[875px] text-[#323555] text-[46.1px] text-left translate-x-[100%] translate-y-[50%] w-[434px]">
          <p className="block leading-[normal]">
            GLOBAL MARKETS
          </p>
        </div>
        <div className="absolute bottom-[444.5px] flex flex-col font-extralight h-[51px] justify-center leading-[0] not-italic right-[1241px] text-[#6d6f81] text-[46.1px] text-left translate-x-[100%] translate-y-[50%] w-[357px]">
          <p className="block leading-[normal]">PRODUCTS FOR</p>
        </div>
        <div className="absolute bottom-[502.5px] flex flex-col font-extralight h-[53px] justify-center leading-[0] not-italic right-[879px] text-[#686a7d] text-[45.7px] text-left translate-x-[100%] translate-y-[50%] w-[190px]">
          <p className="block leading-[normal]">REFINED</p>
        </div>
        <div className="absolute bottom-[502.5px] flex flex-col font-extrabold h-[53px] justify-center leading-[0] not-italic right-[1243px] text-[#2d3050] text-[46.2px] text-left translate-x-[100%] translate-y-[50%] w-[353px]">
          <p className="block leading-[normal]">HIGH-QUALITY</p>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="absolute bg-[rgba(0,0,0,0)] bottom-[680px] h-[759px] right-0 w-[1440px]">
        {/* Testimonial Card 4 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute bg-[rgba(0,0,0,0)] bottom-24 h-[494px] right-[27px] w-[330px]"
        >
          <div className="absolute bg-[#fefefe] bottom-[3px] h-[478px] right-[3px] rounded-[15.5px] w-[324px]" />
          <div className="absolute bottom-[40.5px] flex flex-col font-normal h-[19px] justify-center leading-[0] not-italic right-[247px] text-[#b8b8bc] text-[13.4px] text-left translate-x-[100%] translate-y-[50%] w-[129px]">
            <p className="block leading-[normal]">
              CEO THINKTURKEY
            </p>
          </div>
          <div className="absolute bottom-[61px] flex flex-col font-bold h-[18px] justify-center leading-[0] not-italic right-[246px] text-[#686878] text-[15.9px] text-left translate-x-[100%] translate-y-[50%] w-[50px]">
            <p className="block leading-[normal]">MOAZ</p>
          </div>
          <div
            className="absolute bg-center bg-cover bg-no-repeat bottom-[25px] h-[50px] right-64 rounded-[24.5px] w-[49px]"
            style={{ backgroundImage: `url('${imgImage5}')` }}
          />
          <div className="absolute bottom-[158.5px] flex flex-col font-semibold h-[135px] justify-center leading-[25.648px] not-italic right-[305px] text-[#9c9ca3] text-[16.6px] text-left translate-x-[100%] translate-y-[50%] w-[268px]">
            <p className="block mb-0">{`"Faza is the best web designer i`}</p>
            <p className="block mb-0">{` have ever cooperated. His revise`}</p>
            <p className="block mb-0">{` is very quickly, and allows`}</p>
            <p className="block mb-0">{` limtless revise if you are not`}</p>
            <p className="block">{`satisfied. highly recommend!"`}</p>
          </div>
          <div
            className="absolute bg-center bg-cover bg-no-repeat bottom-60 h-[236px] right-[17px] rounded-[22px] w-[294px]"
            style={{ backgroundImage: `url('${imgImage6}')` }}
          />
        </motion.div>

        {/* Testimonial Card 3 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute bg-[rgba(0,0,0,0)] bottom-24 h-[492px] right-[381px] w-[328px]"
        >
          <div className="absolute bg-[#fefefe] bottom-0.5 h-[478px] right-0.5 rounded-[15px] w-[324px]" />
          <div className="absolute bottom-[42px] flex flex-col font-normal h-[18px] justify-center leading-[0] not-italic right-[239px] text-[#bebec2] text-[13.4px] text-left translate-x-[100%] translate-y-[50%] w-32">
            <p className="block leading-[normal]">
              CEO THINKTURKEY
            </p>
          </div>
          <div className="absolute bottom-[62px] flex flex-col font-bold h-[18px] justify-center leading-[0] not-italic right-[239px] text-[#626272] text-[15.9px] text-left translate-x-[100%] translate-y-[50%] w-[50px]">
            <p className="block leading-[normal]">MOAZ</p>
          </div>
          <div
            className="absolute bg-center bg-cover bg-no-repeat bottom-[27px] h-[49px] right-[248px] rounded-[24.5px] w-[50px]"
            style={{ backgroundImage: `url('${imgImage7}')` }}
          />
          <div className="absolute bottom-[171.5px] flex flex-col font-semibold h-[107px] justify-center leading-[25.176px] not-italic right-[296px] text-[#9c9ba2] text-[17.2px] text-left translate-x-[100%] translate-y-[50%] w-[261px]">
            <p className="block mb-0">{`"Hatypo Studio revamped our`}</p>
            <p className="block mb-0">
              website, making it beautiful and
            </p>
            <p className="block mb-0">{`easy to use We've seen great`}</p>
            <p className="block">{` results since the launch!"`}</p>
          </div>
          <div
            className="absolute bg-center bg-cover bg-no-repeat bottom-[239px] h-[234px] right-4 rounded-[23px] w-[296px]"
            style={{ backgroundImage: `url('${imgImage8}')` }}
          />
        </motion.div>

        {/* Testimonial Card 2 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="absolute bg-[rgba(0,0,0,0)] bottom-24 h-[492px] right-[733px] w-[327px]"
        >
          <div className="absolute bg-[#fefefe] bottom-[3px] h-[482px] right-px rounded-[25px] w-[323px]" />
          <div className="absolute bottom-[42px] flex flex-col font-normal h-[18px] justify-center leading-[0] not-italic right-[237px] text-[#b8b8bc] text-[13.5px] text-left translate-x-[100%] translate-y-[50%] w-32">
            <p className="block leading-[normal]">
              CEO THINKTURKEY
            </p>
          </div>
          <div className="absolute bottom-[62px] flex flex-col font-bold h-[18px] justify-center leading-[0] not-italic right-[237px] text-[#646374] text-[15.9px] text-left translate-x-[100%] translate-y-[50%] w-[50px]">
            <p className="block leading-[normal]">MOAZ</p>
          </div>
          <div
            className="absolute bg-center bg-cover bg-no-repeat bottom-[26px] right-[246px] rounded-[24.5px] size-[50px]"
            style={{ backgroundImage: `url('${imgImage9}')` }}
          />
          <div className="absolute bottom-[185.5px] flex flex-col font-semibold h-[83px] justify-center leading-[24.947px] not-italic right-[299px] text-[#9f9fa6] text-[16.9px] text-left translate-x-[100%] translate-y-[50%] w-[276px]">
            <p className="block mb-0">{`"For our shareholders, we provide`}</p>
            <p className="block mb-0">{` long-term value creation. For`}</p>
            <p className="block">{`communities around the world."`}</p>
          </div>
          <div
            className="absolute bg-center bg-cover bg-no-repeat bottom-60 h-[236px] right-3.5 rounded-[25px] w-[296px]"
            style={{ backgroundImage: `url('${imgImage10}')` }}
          />
        </motion.div>

        {/* Testimonial Card 1 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="absolute bg-[rgba(0,0,0,0)] bottom-24 h-[493px] right-[1085px] w-[325px]"
        >
          <div className="absolute bg-[#fefefe] bottom-0.5 h-[480px] right-0 rounded-[15.5px] w-[326px]" />
          <div className="absolute bottom-10 flex flex-col font-normal h-[18px] justify-center leading-[0] not-italic right-60 text-[#bdbdc1] text-[13.4px] text-left translate-x-[100%] translate-y-[50%] w-[129px]">
            <p className="block leading-[normal]">
              CEO THINKTURKEY
            </p>
          </div>
          <div className="absolute bottom-[60px] flex flex-col font-bold h-[18px] justify-center leading-[0] not-italic right-[239px] text-[#6a6979] text-[15.9px] text-left translate-x-[100%] translate-y-[50%] w-[50px]">
            <p className="block leading-[normal]">MOAZ</p>
          </div>
          <div
            className="absolute bg-center bg-cover bg-no-repeat bottom-6 h-[50px] right-[249px] rounded-[24.5px] w-[49px]"
            style={{ backgroundImage: `url('${imgImage11}')` }}
          />
          <div className="absolute bottom-[159.5px] flex flex-col font-semibold h-[135px] justify-center leading-[25.253px] not-italic right-[299px] text-[#9c9ca3] text-[16.9px] text-left translate-x-[100%] translate-y-[50%] w-[270px]">
            <p className="block mb-0">{`"Working with Faza and his team`}</p>
            <p className="block mb-0">
              was an incredibly professional
            </p>
            <p className="block mb-0">
              experience. Their dedication to
            </p>
            <p className="block mb-0">{` excellence and customer service`}</p>
            <p className="block">{` is at another level."`}</p>
          </div>
          <div
            className="absolute bg-center bg-cover bg-no-repeat bottom-60 h-[235px] right-[15px] rounded-[25px] w-[295px]"
            style={{ backgroundImage: `url('${imgImage12}')` }}
          />
        </motion.div>

        {/* Decorative Elements */}
        <div
          className="absolute bg-center bg-cover bg-no-repeat bottom-[9px] right-[332px] rounded-[23.5px] size-[47px]"
          style={{ backgroundImage: `url('${imgImage13}')` }}
        />

        {/* Decorative Image */}
        <div
          className="absolute bg-center bg-cover bg-no-repeat bottom-[667px] h-[92px] right-1.5 w-[386px]"
          style={{ backgroundImage: `url('${imgImage16}')` }}
        />

        <div
          className="absolute bg-center bg-cover bg-no-repeat bottom-2 h-[49px] right-[388px] w-12"
          style={{ backgroundImage: `url('${imgImage14}')` }}
        />
        <div
          className="absolute bg-center bg-cover bg-no-repeat bottom-[26px] h-2.5 right-[449px] w-[662px]"
          style={{ backgroundImage: `url('${imgImage15}')` }}
        />

        {/* TESTIMONIALS Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="absolute bottom-[658.5px] flex flex-col font-extrabold h-[77px] justify-center leading-[0] not-italic right-[1013px] text-[#222548] text-[76.9px] text-left translate-x-[100%] translate-y-[50%] w-[594px]"
        >
          <p className="block leading-[normal]">TESTIMONIALS</p>
        </motion.div>
      </div>
    </section>
  );
}