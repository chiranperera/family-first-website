import imgBackground from "figma:asset/1b5f7d8a8e096a111ad7cb205b148a2b7d5cf9e0.png";
import imgImage from "figma:asset/1ff24536a01c9cc216b618d98d728a7987fb395a.png";
import imgImage1 from "figma:asset/3084348327b99a9c4ef6e19da4471d47d623dc7a.png";
import imgBackground1 from "figma:asset/95941475bb8ca401b14871a79c08851b5b1aeb5d.png";
import imgImage2 from "figma:asset/bce1640e3595740330379516af02320efb7346f8.png";
import imgImage3 from "figma:asset/44b6d26b60d768323c05f4fad1ec436844d6eea8.png";

function Groups() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[26px] h-[204px] right-[11px] w-[223px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-0 h-[202px] right-0 w-[221px]"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[15px] h-[158px] right-[41px] w-[179px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-1 h-[51px] right-[7px] rounded-bl-[23px] rounded-br-[8.25px] rounded-tl-[23px] rounded-tr-[22.5px] w-[47px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage1}')` }}
      />
      <div className="absolute bottom-[122px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[12.859px] not-italic right-[122px] text-[#727272] text-[11.5px] text-left translate-x-[100%] translate-y-[50%] w-[53px]">
        <p className="block mb-0">FAMILY</p>
        <p className="block">FIRST DX</p>
      </div>
    </div>
  );
}

function Groups1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[7px] h-[314px] right-10 w-[249px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-3.5 h-[292px] right-0.5 rounded-[32px] w-60"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground1}')` }}
      />
      <Groups />
      <div className="absolute bottom-[264px] flex flex-col font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[54px] justify-center leading-[24.844px] not-italic right-[119.5px] text-[#bababc] text-[17.8px] text-center translate-x-[50%] translate-y-[50%] w-[171px]">
        <p className="block mb-0">Family-focused</p>
        <p className="block">genetics testing Kit</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[147px] h-[75px] right-[1037px] w-[228px]"
      data-name="Button"
    >
      <div
        className="absolute bg-[#256050] bottom-1 h-[66px] right-1 rounded-[32px] w-[219px]"
        data-name="Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#417264] border-solid inset-0 pointer-events-none rounded-[32px]"
        />
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[29px] h-4 right-[34px] w-[15px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage2}')` }}
      />
      <div className="absolute bottom-[38.5px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[25px] justify-center leading-[0] not-italic right-[188px] text-[#a7beb8] text-[18.9px] text-left translate-x-[100%] translate-y-[50%] w-[124px]">
        <p className="block leading-[normal]">ORDER NOW</p>
      </div>
    </div>
  );
}

function Groups2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-11 h-[758px] right-0 w-[1440px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[-6px] h-[756px] right-0 w-[1440px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage3}')` }}
      />
      <Groups1 />
      <Button />
      <div className="absolute bottom-[275px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[82px] justify-center leading-[26.2px] not-italic right-[1263px] text-[#84848f] text-[17.1px] text-left translate-x-[100%] translate-y-[50%] w-[421px]">
        <p className="block mb-0">
          We are building a modern, family-focused genetics
        </p>
        <p className="block mb-0">
          testing company that provides at-home test kits for
        </p>
        <p className="block">carrier screening, pediatric panels ...</p>
      </div>
      <div className="absolute bottom-[363px] flex flex-col font-['Inter:Extra_Bold',_sans-serif] font-extrabold h-[68px] justify-center leading-[0] not-italic right-[1258px] text-[#1d2045] text-[76.9px] text-left translate-x-[100%] translate-y-[50%] w-[403px]">
        <p className="block leading-[normal]">ANSWERS</p>
      </div>
      <div className="absolute bottom-[434px] flex flex-col font-['Inter:Extra_Light',_sans-serif] font-extralight h-[68px] justify-center leading-[0] not-italic right-[1258px] text-[#454861] text-[76.8px] text-left translate-x-[100%] translate-y-[50%] w-[451px]">
        <p className="block leading-[normal]">WITHEARLY</p>
      </div>
      <div className="absolute bottom-[505px] flex flex-col font-['Inter:Extra_Bold',_sans-serif] font-extrabold h-[70px] justify-center leading-[0] not-italic right-[1256px] text-[#1d2044] text-[76.9px] text-left translate-x-[100%] translate-y-[50%] w-[357px]">
        <p className="block leading-[normal]">FAMILIES</p>
      </div>
      <div className="absolute bottom-[576px] flex flex-col font-['Inter:Extra_Light',_sans-serif] font-extralight h-[70px] justify-center leading-[0] not-italic right-[1253px] text-[#4c4e66] text-[76px] text-left translate-x-[100%] translate-y-[50%] w-[479px]">
        <p className="block leading-[normal]">PROTECTING</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[15px] h-[55px] right-[191px] w-[107px]"
      data-name="Button"
    >
      <div
        className="absolute bg-[#266152] bottom-[3px] h-[47px] right-1 rounded-[22.75px] w-[98px]"
        data-name="Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#21574a] border-solid inset-0 pointer-events-none rounded-[22.75px]"
        />
      </div>
      <div className="absolute bottom-[29px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-5 justify-center leading-[0] not-italic right-20 text-[#8fada5] text-[15.9px] text-left translate-x-[100%] translate-y-[50%] w-[55px]">
        <p className="block leading-[normal]">LOG IN</p>
      </div>
    </div>
  );
}

function Groups3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[796px] h-[83px] right-0 w-[1440px]"
      data-name="Groups"
    >
      <Button1 />
      <div className="absolute bottom-[43px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-5 justify-center leading-[0] not-italic right-[402px] text-[#848484] text-[15.4px] text-left translate-x-[100%] translate-y-[50%] w-[82px]">
        <p className="block leading-[normal]">ABOUT US</p>
      </div>
      <div className="absolute bottom-[43px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-5 justify-center leading-[0] not-italic right-[531px] text-[#808080] text-[15.8px] text-left translate-x-[100%] translate-y-[50%] w-[95px]">
        <p className="block leading-[normal]">ACTIVATION</p>
      </div>
      <div className="absolute bottom-[43px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-5 justify-center leading-[0] not-italic right-[638px] text-[#7e7e7e] text-[15.4px] text-left translate-x-[100%] translate-y-[50%] w-[77px]">
        <p className="block leading-[normal]">PRODUCT</p>
      </div>
      <div className="absolute bottom-[42.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic right-[714px] text-[#8b8b8b] text-[15.8px] text-left translate-x-[100%] translate-y-[50%] w-[41px]">
        <p className="block leading-[normal]">TEST</p>
      </div>
      <div className="absolute bottom-[42.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic right-[793px] text-[#838383] text-[15.4px] text-left translate-x-[100%] translate-y-[50%] w-12">
        <p className="block leading-[normal]">НОМЕ</p>
      </div>
      <div className="absolute bottom-[40.5px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[23px] justify-center leading-[0] not-italic right-[1107px] text-[#4e4e4e] text-[21.6px] text-left translate-x-[100%] translate-y-[50%] w-[102px]">
        <p className="block leading-[normal]">FIRST DX</p>
      </div>
      <div className="absolute bottom-[41px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[22px] justify-center leading-[0] not-italic right-[1200px] text-[#616161] text-[21.7px] text-left translate-x-[100%] translate-y-[50%] w-[88px]">
        <p className="block leading-[normal]">FAMILY</p>
      </div>
      <div
        className="absolute bg-[#ffffff] bottom-8 h-[18px] right-[1209px] w-[38px]"
        data-name="Image"
      />
    </div>
  );
}

function Root() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[879px] left-0 right-0 top-0"
      data-name="Root"
    >
      <div
        className="absolute bg-[#fefefe] bottom-0 h-[879px] right-0 w-[1440px]"
        data-name="Image"
      />
      <Groups2 />
      <Groups3 />
    </div>
  );
}

export default function FigmaDesignFamilyFirstDx2Png() {
  return (
    <div
      className="bg-[rgba(0,0,0,0)] relative size-full"
      data-name="Figma design - family-first-dx 2.png"
    >
      <Root />
    </div>
  );
}