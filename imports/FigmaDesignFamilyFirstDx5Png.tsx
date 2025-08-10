import imgImage from "figma:asset/d266face93aaa902caab8d861ce7e4982ec88fa8.png";
import imgImage1 from "figma:asset/e5a6dcc05266779d41871935ac8a52e1f1277894.png";
import imgImage2 from "figma:asset/cddb1fad21a43f8fdd5144ae5b8ac09f713f3f91.png";
import imgImage3 from "figma:asset/52cd7d17ea8783abdc160e9446ad496fa76e41d7.png";
import imgImage4 from "figma:asset/41076cff46b7d56f0e2fb4233ac48ac19aa51e4a.png";
import imgImage5 from "figma:asset/130ea8ff89cf64fbe4e7f442113bfb19601babc0.png";
import imgImage6 from "figma:asset/cf77c4b9beacf19fc8c6d0cbfe260fd30686a7e1.png";

function Button() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[242px] h-[66px] right-[232px] w-[223px]"
      data-name="Button"
    >
      <div
        className="absolute bg-[#256050] bottom-1 h-[57px] right-1 rounded-[26px] w-[213px]"
        data-name="Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#447165] border-solid inset-0 pointer-events-none rounded-[26px]"
        />
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[25px] right-[30px] size-[15px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage}')` }}
      />
      <div className="absolute bottom-[34px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-6 justify-center leading-[0] not-italic right-[195px] text-[#94b0a9] text-[15.5px] text-left translate-x-[100%] translate-y-[50%] w-[145px]">
        <p className="block leading-[normal]">START YOUR TEST</p>
      </div>
    </div>
  );
}

function Groups() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-0 h-[490px] right-[25px] w-[685px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-[#ebebed] bottom-0 h-[489px] right-[7px] rounded-tl-[48px] rounded-tr-[46px] w-[673px]"
        data-name="Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#efeff0] border-solid inset-0 pointer-events-none rounded-tl-[48px] rounded-tr-[46px]"
        />
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-0 h-[225px] right-[7px] w-[673px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage1}')` }}
      />
      <div
        className="absolute bg-[#857d76] bottom-0 h-0.5 right-2 w-[672px]"
        data-name="Background"
      />
      <Button />
      <div className="absolute bottom-[378px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[116px] justify-center leading-[54.449px] not-italic right-[340.5px] text-[#303031] text-[42.5px] text-center translate-x-[50%] translate-y-[50%] w-[417px]">
        <p className="block mb-0">Family-focused</p>
        <p className="block">on genetics testing.</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[243px] h-[63px] right-[231px] w-[223px]"
      data-name="Button"
    >
      <div
        className="absolute bg-[#256050] bottom-[3px] h-[57px] right-[5px] rounded-[28px] w-[213px]"
        data-name="Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#3b695c] border-solid inset-0 pointer-events-none rounded-[28px]"
        />
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-6 right-[26px] size-[15px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage2}')` }}
      />
      <div className="absolute bottom-[33px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-6 justify-center leading-[0] not-italic right-48 text-[#94b0a9] text-[15.5px] text-left translate-x-[100%] translate-y-[50%] w-[146px]">
        <p className="block leading-[normal]">START YOUR TEST</p>
      </div>
    </div>
  );
}

function Groups1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-0 h-[491px] right-[731px] w-[685px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-0 h-[489px] right-px w-[684px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage3}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-0 h-[202px] right-1.5 rounded-tr-[16px] w-[674px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage4}')` }}
      />
      <div
        className="absolute bg-[#948783] bottom-0 h-0.5 right-[7px] w-[671px]"
        data-name="Background"
      />
      <Button1 />
      <div className="absolute bottom-[378.5px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[113px] justify-center leading-[53.249px] not-italic right-[339.5px] text-[#3f3e44] text-[42.7px] text-center translate-x-[50%] translate-y-[50%] w-[515px]">
        <p className="block mb-0">Protecting Families With</p>
        <p className="block">Early Answers.</p>
      </div>
    </div>
  );
}

function Groups2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-0 h-[511px] right-0 w-[1440px]"
      data-name="Groups"
    >
      <Groups />
      <Groups1 />
    </div>
  );
}

function Button2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[221px] h-[69px] right-[153px] w-[250px]"
      data-name="Button"
    >
      <div
        className="absolute bg-[#256050] bottom-[3px] h-[61px] right-1 rounded-[30px] w-60"
        data-name="Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#7fa399] border-solid inset-0 pointer-events-none rounded-[30px]"
        />
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[25px] h-[15px] right-[29px] w-4"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage5}')` }}
      />
      <div className="absolute bottom-[35px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-6 justify-center leading-[0] not-italic right-[215px] text-[#89a9a0] text-[16.2px] text-left translate-x-[100%] translate-y-[50%] w-[163px]">
        <p className="block leading-[normal]">START YOUR TEST</p>
      </div>
    </div>
  );
}

function Groups3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[518px] h-[804px] right-0 w-[1440px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[3px] h-[866px] right-[31px] w-[1386px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage6}')` }}
      />
      <Button2 />
      <div className="absolute bottom-[247px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[148px] justify-center leading-[28.184px] not-italic right-[1278px] text-[#7d7e8c] text-[19.1px] text-left translate-x-[100%] translate-y-[50%] w-[263px]">
        <p className="block mb-0">Lorem ipsum dolor sit amet,</p>
        <p className="block mb-0">consectetur adipiscing elit,</p>
        <p className="block mb-0">sed do eiusmod tempor</p>
        <p className="block mb-0">incididunt ut labore et dolore</p>
        <p className="block">magna aliqua.</p>
      </div>
      <div className="absolute bottom-[454.5px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[29px] justify-center leading-[0] not-italic right-[1379px] text-[#4b4d66] text-[22.9px] text-left translate-x-[100%] translate-y-[50%] w-[139px]">
        <p className="block leading-[normal]">FIRST DX</p>
      </div>
      <div className="absolute bottom-[616px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold justify-center leading-[0] not-italic right-[1380px] text-[#141a42] text-[315.7px] text-left text-nowrap tracking-[31.57px] translate-x-[100%] translate-y-[50%]">
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          FAMILY
        </p>
      </div>
    </div>
  );
}

function Root() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[1439px] left-0 right-0 top-0"
      data-name="Root"
    >
      <div
        className="absolute bg-[#fefefe] bottom-0 h-[1439px] right-0 w-[1440px]"
        data-name="Background"
      />
      <Groups2 />
      <Groups3 />
    </div>
  );
}

export default function FigmaDesignFamilyFirstDx5Png() {
  return (
    <div
      className="bg-[rgba(0,0,0,0)] relative size-full"
      data-name="Figma design - family-first-dx 5.png"
    >
      <Root />
    </div>
  );
}