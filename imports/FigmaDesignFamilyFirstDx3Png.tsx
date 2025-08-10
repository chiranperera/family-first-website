import imgBackground from "figma:asset/fdf650c3cfd26ea5eb55ee709f8146584cbe11ab.png";
import imgBackground1 from "figma:asset/57a3cdceef18b4d27c346368577f1fe99ffa80a5.png";
import imgBackground2 from "figma:asset/5ac517190b734d36b618efb6d442c89bf33ea833.png";
import imgImage from "figma:asset/74a06d01a962d83278b9dc492235b3680bdffd1b.png";
import imgImage1 from "figma:asset/ea8373addb0ee9a48c0b500d3f1c633b46b0eba6.png";
import imgImage2 from "figma:asset/6d1206cd4d47393bde109e9401b3d9527929c727.png";
import imgImage3 from "figma:asset/3fd78e545765256868f1ea376e34f0a0bb561324.png";
import imgBackground3 from "figma:asset/4c3d00c05a45e08c23e470abe6c3dc75b5f9b336.png";
import imgBackground4 from "figma:asset/a69d3113cd3ee3649a0491e9e48cfd2027bc0c3c.png";
import imgBackground5 from "figma:asset/ad9c3a06693805c157446976a9cf63e9a7101b57.png";
import imgImage4 from "figma:asset/16f22fef8a896bfaa244f9951f25440dc51a985c.png";
import imgImage5 from "figma:asset/3a79aef186f0aea9c16b86299c2ce74eaaebae71.png";
import imgImage6 from "figma:asset/976ae8ed63a49a2de281e70dc019de97f6af733a.png";
import imgImage7 from "figma:asset/00ce5850eb396d1ed936089d459ba2af20c59aab.png";
import imgImage8 from "figma:asset/6382464cd98bbf69ab6291476aa919a48dc6ce17.png";
import imgBackground6 from "figma:asset/78133a696a2292641e6d3cae57c55f00ad392611.png";
import imgBackground7 from "figma:asset/3798226cd1e7e07d43e3693a077963519e6aca22.png";
import imgBackground8 from "figma:asset/144d7170fbf4f2412fd97de190ce024dec1dda5b.png";
import imgBackground9 from "figma:asset/5dea9fbd64081bb2d3251d25367409a96816ab26.png";
import imgImage9 from "figma:asset/12bf7576cf69ae390c05761c0653a0b9ef00f06d.png";
import imgImage10 from "figma:asset/d51a14ceb3e17c9eabba6da8050a3c40aa46421d.png";
import imgImage11 from "figma:asset/bd4ba2153c00941b72f33bfd031cc7af6dd5f22a.png";
import imgImage12 from "figma:asset/75ed6b2a7b1fa1e88de8fae61a13060b176d39a0.png";
import imgBackground10 from "figma:asset/f7a80ba39aaba6b9d4a1744ce0944c4aabccbe7e.png";
import imgBackground11 from "figma:asset/5ec8b1c4b9e89867afee3df8fae12dec11d558b0.png";
import imgBackground12 from "figma:asset/5b51c53c4723f908d83d9418687a4e4eb304ed22.png";
import imgImage13 from "figma:asset/34e39ff4bcf4865fed56e42afeffcdbbed05d193.png";
import imgImage14 from "figma:asset/63b10547396eb3d4641eb3306adcfd40ebdb3bb5.png";
import imgImage15 from "figma:asset/554b72ce0564eef8fbfc0360deeb037209321365.png";
import imgImage16 from "figma:asset/fdc2f9628e4236885c748723d13b18f4f3f351d9.png";
import imgBackground13 from "figma:asset/6424134b1eaf70cfbd4a4998ae3411c2213f80c8.png";
import imgImage17 from "figma:asset/af9defb7c0bef9c08998a399ce91e356513543e1.png";
import imgImage18 from "figma:asset/c904f496d81d43fe1c389161e4e3a4faeffba812.png";
import imgImage19 from "figma:asset/e0ffa462ca6bfde2c1e476aa1b52d75b8249f50a.png";

function Groups() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[5px] h-[50px] right-[5px] w-[308px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-[#f4f4f4] bottom-0 h-[49px] right-0.5 rounded-br-[35px] rounded-tl-[22px] rounded-tr-[3px] w-[304px]"
        data-name="Background"
      />
      <div className="absolute bottom-[26.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[17px] justify-center leading-[0] not-italic right-[125px] text-[#a7a8b1] text-[12.3px] text-left translate-x-[100%] translate-y-[50%] w-[104px]">
        <p className="block leading-[normal]">Ships in 2-3 days</p>
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[21px] right-[126px] size-2.5"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground}')` }}
      />
      <div className="absolute bottom-[26.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[17px] justify-center leading-[0] not-italic right-[270px] text-[#abacb4] text-[12.3px] text-left translate-x-[100%] translate-y-[50%] w-[123px]">
        <p className="block leading-[normal]">Eligible for insurance</p>
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[21px] right-[273px] size-2.5"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground1}')` }}
      />
    </div>
  );
}

function Button() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[65px] h-[49px] right-5 w-[134px]"
      data-name="Button"
    >
      <div
        className="absolute bg-[#256050] bottom-[3px] h-[41px] right-[3px] rounded-[18px] w-[126px]"
        data-name="Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#4e796d] border-solid inset-0 pointer-events-none rounded-[18px]"
        />
      </div>
      <div className="absolute bottom-6 flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[18px] justify-center leading-[0] not-italic right-[104px] text-[#ffffff] text-[14px] text-left translate-x-[100%] translate-y-[50%] w-[76px]">
        <p className="block leading-[normal]">Order Now</p>
      </div>
    </div>
  );
}

function Groups1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[219px] h-[263px] right-[17px] w-[283px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-0 h-[263px] right-px w-[282px]"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground2}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[30px] h-[198px] right-[38px] rounded-bl-[10px] rounded-br-[13px] rounded-tl-[6px] rounded-tr-[7px] w-[211px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-12 right-[220px] size-[18px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage1}')` }}
      />
      <div className="absolute bottom-[149px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-11 justify-center leading-[19.85px] not-italic right-[172px] text-[#5a5a5a] text-[19.2px] text-left translate-x-[100%] translate-y-[50%] w-[88px]">
        <p className="block mb-0">FAMILY</p>
        <p className="block">FIRST DX</p>
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[179px] h-[29px] right-[49px] w-[35px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage2}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[189px] h-6 right-[209px] w-[27px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage3}')` }}
      />
    </div>
  );
}

function Groups2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-0 h-[569px] right-[59px] w-[314px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[37px] h-[523px] right-1 w-[309px]"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground3}')` }}
      />
      <Groups />
      <Button />
      <div className="absolute bottom-[86px] flex flex-col font-['Inter:Extra_Light',_sans-serif] font-extralight justify-center leading-[0] not-italic right-[212px] text-[#b4b4bb] text-[13.5px] text-left translate-x-[100%] translate-y-[50%] w-[27px]">
        <p className="block leading-[normal]">pics</p>
      </div>
      <div className="absolute bottom-[88.5px] flex flex-col font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[21px] justify-center leading-[0] not-italic right-[297px] text-[#636579] text-[18.4px] text-left translate-x-[100%] translate-y-[50%] w-[130px]">
        <p className="block leading-[normal]">$234.00</p>
      </div>
      <div className="absolute bottom-[142px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic right-[113px] text-[#89a39c] text-[14.8px] text-left translate-x-[100%] translate-y-[50%] w-[75px]">
        <p className="block leading-[normal]">2-4weeks</p>
      </div>
      <div className="absolute bottom-[141.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[19px] justify-center leading-[0] not-italic right-[279px] text-[#8b8b8b] text-[13.9px] text-left translate-x-[100%] translate-y-[50%] w-[163px]">
        <p className="block leading-[normal]">Rapid test. Get Result in</p>
      </div>
      <div className="absolute bottom-[183.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[47px] justify-center leading-[19.68px] not-italic right-[156px] text-[#a9a9ae] text-[14.5px] text-center translate-x-[50%] translate-y-[50%] w-[218px]">
        <p className="block mb-0">Lorem ipsum dolor sit amet con</p>
        <p className="block">sectetur adipiscing elit.</p>
      </div>
      <Groups1 />
      <div className="absolute bottom-[517.5px] flex flex-col font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[53px] justify-center leading-[22.519px] not-italic right-[157.5px] text-[#848594] text-[17.1px] text-center translate-x-[50%] translate-y-[50%] w-[203px]">
        <p className="block mb-0">Family-focused</p>
        <p className="block">genetics testing Kit</p>
      </div>
    </div>
  );
}

function Groups3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[5px] h-[51px] right-1.5 w-[308px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-[#f4f4f4] bottom-0 h-[49px] right-0 rounded-br-[36px] rounded-tl-[10px] w-[308px]"
        data-name="Background"
      />
      <div className="absolute bottom-[26.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[17px] justify-center leading-[0] not-italic right-[126px] text-[#a7a7b0] text-[12.3px] text-left translate-x-[100%] translate-y-[50%] w-[104px]">
        <p className="block leading-[normal]">Ships in 2-3 days</p>
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[21px] right-[127px] size-2.5"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground4}')` }}
      />
      <div className="absolute bottom-[26.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[17px] justify-center leading-[0] not-italic right-[271px] text-[#a9a9b2] text-[12.3px] text-left translate-x-[100%] translate-y-[50%] w-[123px]">
        <p className="block leading-[normal]">Eligible for insurance</p>
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[21px] right-[274px] size-2.5"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground5}')` }}
      />
    </div>
  );
}

function Button1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-16 h-[50px] right-[22px] w-[134px]"
      data-name="Button"
    >
      <div
        className="absolute bg-[#256050] bottom-1 h-[41px] right-0.5 rounded-[19px] w-[127px]"
        data-name="Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#517c70] border-solid inset-0 pointer-events-none rounded-[19px]"
        />
      </div>
      <div className="absolute bottom-[25px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[18px] justify-center leading-[0] not-italic right-[104px] text-[#ffffff] text-[14.4px] text-left translate-x-[100%] translate-y-[50%] w-[76px]">
        <p className="block leading-[normal]">Order Now</p>
      </div>
    </div>
  );
}

function Groups4() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[219px] h-[263px] right-[19px] w-[283px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-[#fefefe] bottom-0 h-[263px] right-0 rounded-[42px] w-[282px]"
        data-name="Background"
      >
        <div
          aria-hidden="true"
          className="absolute border-2 border-neutral-50 border-solid inset-0 pointer-events-none rounded-[42px]"
        />
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-8 h-[196px] right-[38px] rounded-br-[6px] rounded-tl-[9px] w-[209px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage4}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[46px] right-[219px] size-[17px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage5}')` }}
      />
      <div className="absolute bottom-[146.5px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[43px] justify-center leading-[20.705px] not-italic right-[170px] text-[#636363] text-[18.9px] text-left translate-x-[100%] translate-y-[50%] w-[87px]">
        <p className="block mb-0">FAMILY</p>
        <p className="block">FIRST DX</p>
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[107px] h-8 right-[213px] w-4"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage6}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-44 h-[29px] right-12 w-[35px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage7}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[187px] h-6 right-[207px] w-7"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage8}')` }}
      />
    </div>
  );
}

function Groups5() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-0 h-[569px] right-[394px] w-[321px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[50px] h-[510px] right-[5px] w-[311px]"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground6}')` }}
      />
      <Groups3 />
      <Button1 />
      <div className="absolute bottom-[86px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-4 justify-center leading-[0] not-italic right-[213px] text-[#b7b7be] text-[12.7px] text-left translate-x-[100%] translate-y-[50%] w-[26px]">
        <p className="block leading-[normal]">pics</p>
      </div>
      <div className="absolute bottom-[89px] flex flex-col font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[22px] justify-center leading-[0] not-italic right-[299px] text-[#64667b] text-[19.3px] text-left translate-x-[100%] translate-y-[50%] w-[131px]">
        <p className="block leading-[normal]">$234.00</p>
      </div>
      <div className="absolute bottom-[142px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic right-[114px] text-[#89a39b] text-[14.8px] text-left translate-x-[100%] translate-y-[50%] w-[75px]">
        <p className="block leading-[normal]">2-4weeks</p>
      </div>
      <div className="absolute bottom-[141.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[19px] justify-center leading-[0] not-italic right-[280px] text-[#8c8c8c] text-[13.9px] text-left translate-x-[100%] translate-y-[50%] w-[163px]">
        <p className="block leading-[normal]">Rapid test. Get Result in</p>
      </div>
      <div className="absolute bottom-[183.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[47px] justify-center leading-[19.844px] not-italic right-[157.5px] text-[#afafb4] text-[14.2px] text-center translate-x-[50%] translate-y-[50%] w-[217px]">
        <p className="block mb-0">Lorem ipsum dolor sit amet con</p>
        <p className="block">sectetur adipiscing elit.</p>
      </div>
      <Groups4 />
      <div className="absolute bottom-[517px] flex flex-col font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[52px] justify-center leading-[23.616px] not-italic right-[158.5px] text-[#141416] text-[17.4px] text-center translate-x-[50%] translate-y-[50%] w-[203px]">
        <p className="block mb-0">Family-focused</p>
        <p className="block">genetics testing Kit</p>
      </div>
    </div>
  );
}

function Groups6() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[5px] h-[51px] right-[9px] w-[308px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-[#f4f4f4] bottom-0 h-[49px] right-0 rounded-tl-[7px] w-[306px]"
        data-name="Background"
      />
      <div className="absolute bottom-[26.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[17px] justify-center leading-[0] not-italic right-[125px] text-[#a7a8b0] text-[12.3px] text-left translate-x-[100%] translate-y-[50%] w-[104px]">
        <p className="block leading-[normal]">Ships in 2-3 days</p>
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[21px] right-[126px] size-2.5"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground7}')` }}
      />
      <div className="absolute bottom-[26.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[17px] justify-center leading-[0] not-italic right-[270px] text-[#a9a9b2] text-[12.3px] text-left translate-x-[100%] translate-y-[50%] w-[123px]">
        <p className="block leading-[normal]">Eligible for insurance</p>
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[21px] right-[273px] size-2.5"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground8}')` }}
      />
    </div>
  );
}

function Button2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[65px] h-[49px] right-6 w-[134px]"
      data-name="Button"
    >
      <div
        className="absolute bg-[#256050] bottom-[3px] h-[41px] right-0.5 rounded-[19px] w-32"
        data-name="Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#5a8377] border-solid inset-0 pointer-events-none rounded-[19px]"
        />
      </div>
      <div className="absolute bottom-6 flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[18px] justify-center leading-[0] not-italic right-[104px] text-[#ffffff] text-[14.4px] text-left translate-x-[100%] translate-y-[50%] w-[76px]">
        <p className="block leading-[normal]">Order Now</p>
      </div>
    </div>
  );
}

function Groups7() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[219px] h-[263px] right-[22px] w-[282px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-0 h-[263px] right-0 w-[280px]"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground9}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[34px] h-48 right-9 rounded-bl-[12px] rounded-br-[13px] rounded-tl-[6px] rounded-tr-[9px] w-[204px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage9}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[52px] right-[213px] size-4"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage10}')` }}
      />
      <div className="absolute bottom-[149px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[42px] justify-center leading-[19.5px] not-italic right-[165px] text-[#5d5d5d] text-[18.2px] text-left translate-x-[100%] translate-y-[50%] w-[84px]">
        <p className="block mb-0">FAMILY</p>
        <p className="block">FIRST DX</p>
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[178px] h-7 right-[47px] w-[33px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage11}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[188px] h-6 right-[201px] w-[27px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage12}')` }}
      />
    </div>
  );
}

function Groups8() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-0 h-[569px] right-[727px] w-[318px]"
      data-name="Groups"
    >
      <Groups6 />
      <div
        className="absolute bg-[#f8f9f9] bottom-[54px] h-[506px] right-[7px] rounded-tl-[39px] rounded-tr-[35px] w-[310px]"
        data-name="Background"
      />
      <Button2 />
      <div className="absolute bottom-[86px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic right-[216px] text-[#b4b4bb] text-[13.1px] text-left translate-x-[100%] translate-y-[50%] w-[27px]">
        <p className="block leading-[normal]">pics</p>
      </div>
      <div className="absolute bottom-[89px] flex flex-col font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[22px] justify-center leading-[0] not-italic right-[301px] text-[#63657a] text-[19.3px] text-left translate-x-[100%] translate-y-[50%] w-[130px]">
        <p className="block leading-[normal]">$234.00</p>
      </div>
      <div className="absolute bottom-[139px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic right-[117px] text-[#87a29a] text-[14.8px] text-left translate-x-[100%] translate-y-[50%] w-[75px]">
        <p className="block leading-[normal]">2-4weeks</p>
      </div>
      <div className="absolute bottom-[139px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-5 justify-center leading-[0] not-italic right-[283px] text-[#8e8e8e] text-[14.1px] text-left translate-x-[100%] translate-y-[50%] w-[163px]">
        <p className="block leading-[normal]">Rapid test. Get Result in</p>
      </div>
      <div className="absolute bottom-[183.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[47px] justify-center leading-[19.844px] not-italic right-[160.5px] text-[#afb0b4] text-[14.2px] text-center translate-x-[50%] translate-y-[50%] w-[217px]">
        <p className="block mb-0">Lorem ipsum dolor sit amet con</p>
        <p className="block">sectetur adipiscing elit.</p>
      </div>
      <Groups7 />
      <div className="absolute bottom-[517.5px] flex flex-col font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[53px] justify-center leading-[22.519px] not-italic right-[160.5px] text-[#141416] text-[17.1px] text-center translate-x-[50%] translate-y-[50%] w-[203px]">
        <p className="block mb-0">Family-focused</p>
        <p className="block">genetics testing Kit</p>
      </div>
    </div>
  );
}

function Groups9() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[7px] h-[49px] right-[5px] w-[308px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-[#f4f4f4] bottom-0 h-[47px] right-0.5 rounded-br-[32px] rounded-tl-[7px] w-[304px]"
        data-name="Background"
      />
      <div className="absolute bottom-6 flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[18px] justify-center leading-[0] not-italic right-[126px] text-[#a8a9b2] text-[12.3px] text-left translate-x-[100%] translate-y-[50%] w-[104px]">
        <p className="block leading-[normal]">Ships in 2-3 days</p>
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[19px] right-[127px] size-2.5"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground10}')` }}
      />
      <div className="absolute bottom-[24.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[17px] justify-center leading-[0] not-italic right-[271px] text-[#ababb4] text-[12.3px] text-left translate-x-[100%] translate-y-[50%] w-[123px]">
        <p className="block leading-[normal]">Eligible for insurance</p>
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[19px] right-[274px] size-2.5"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground11}')` }}
      />
    </div>
  );
}

function Button3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[65px] h-[49px] right-[21px] w-[134px]"
      data-name="Button"
    >
      <div
        className="absolute bg-[#266050] bottom-[3px] h-[41px] right-[3px] rounded-[18px] w-[126px]"
        data-name="Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#4f7a6e] border-solid inset-0 pointer-events-none rounded-[18px]"
        />
      </div>
      <div className="absolute bottom-6 flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[18px] justify-center leading-[0] not-italic right-[104px] text-[#ffffff] text-[14.4px] text-left translate-x-[100%] translate-y-[50%] w-[76px]">
        <p className="block leading-[normal]">Order Now</p>
      </div>
    </div>
  );
}

function Groups10() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[219px] h-[263px] right-[18px] w-[282px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-0 h-[263px] right-0 w-[281px]"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground12}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[34px] h-[190px] right-[37px] rounded-bl-[12px] rounded-tl-[6px] rounded-tr-[7px] w-[202px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage13}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[52px] h-4 right-[212px] w-[15px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage14}')` }}
      />
      <div className="absolute bottom-[148.5px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[43px] justify-center leading-[18.722px] not-italic right-[165px] text-[#5a5a5a] text-[18.1px] text-left translate-x-[100%] translate-y-[50%] w-[84px]">
        <p className="block mb-0">FAMILY</p>
        <p className="block">FIRST DX</p>
      </div>
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[177px] h-7 right-[47px] w-[33px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage15}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[187px] h-6 right-[200px] w-[27px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage16}')` }}
      />
    </div>
  );
}

function Groups11() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-0 h-[569px] right-[1067px] w-[314px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[42px] h-[518px] right-[3px] w-[309px]"
        data-name="Background"
        style={{ backgroundImage: `url('${imgBackground13}')` }}
      />
      <Groups9 />
      <Button3 />
      <div className="absolute bottom-[86px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic right-[213px] text-[#b9bac1] text-[13.1px] text-left translate-x-[100%] translate-y-[50%] w-[27px]">
        <p className="block leading-[normal]">pics</p>
      </div>
      <div className="absolute bottom-[88.5px] flex flex-col font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[21px] justify-center leading-[0] not-italic right-[298px] text-[#64667a] text-[19.3px] text-left translate-x-[100%] translate-y-[50%] w-[130px]">
        <p className="block leading-[normal]">$234.00</p>
      </div>
      <div className="absolute bottom-[138px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[18px] justify-center leading-[0] not-italic right-[113px] text-[#8ba59d] text-[13.5px] text-left translate-x-[100%] translate-y-[50%] w-[75px]">
        <p className="block leading-[normal]">2-4weeks</p>
      </div>
      <div className="absolute bottom-[138px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-5 justify-center leading-[0] not-italic right-[279px] text-[#909090] text-[14.1px] text-left translate-x-[100%] translate-y-[50%] w-[163px]">
        <p className="block leading-[normal]">Rapid test. Get Result in</p>
      </div>
      <div className="absolute bottom-[183.5px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[47px] justify-center leading-[20.639px] not-italic right-[156px] text-[#b0b0b4] text-[14.1px] text-center translate-x-[50%] translate-y-[50%] w-[216px]">
        <p className="block mb-0">Lorem ipsum dolor sit amet con</p>
        <p className="block">sectetur adipiscing elit.</p>
      </div>
      <Groups10 />
      <div className="absolute bottom-[517.5px] flex flex-col font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[53px] justify-center leading-[24.5px] not-italic right-[157px] text-[#0f0f14] text-[17px] text-center translate-x-[50%] translate-y-[50%] w-[202px]">
        <p className="block mb-0">Family-focused</p>
        <p className="block">genetics testing Kit</p>
      </div>
    </div>
  );
}

function Groups12() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[115px] h-[667px] right-[-14px] w-[1440px]"
      data-name="Groups"
    >
      <Groups2 />
      <Groups5 />
      <Groups8 />
      <Groups11 />
      <div className="absolute bottom-[613.5px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[27px] justify-center leading-[0] not-italic right-[719px] text-[#4c4f66] text-[22.9px] text-center tracking-[3.893px] translate-x-[50%] translate-y-[50%] w-[218px]">
        <p className="adjustLetterSpacing block leading-[normal]">
          OUR PRODUCT
        </p>
      </div>
    </div>
  );
}

function Groups13() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[81px] h-[774px] right-3.5 w-[1399px]"
      data-name="Groups"
    >
      <div
        className="absolute bg-[#fefefe] bottom-0 h-[774px] right-0 w-[1399px]"
        data-name="Background"
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-3 right-[318px] rounded-[23.25px] size-[47px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage17}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[13px] h-[46px] right-[375px] rounded-[23.25px] w-[47px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage18}')` }}
      />
      <div
        className="absolute bg-center bg-cover bg-no-repeat bottom-[29px] h-[11px] right-[434px] w-[664px]"
        data-name="Image"
        style={{ backgroundImage: `url('${imgImage19}')` }}
      />
      <Groups12 />
    </div>
  );
}

function Root() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[881px] left-0 right-0 top-0"
      data-name="Root"
    >
      <Groups13 />
    </div>
  );
}

export default function FigmaDesignFamilyFirstDx3Png() {
  return (
    <div
      className="bg-[rgba(0,0,0,0)] relative size-full"
      data-name="Figma design - family-first-dx 3.png"
    >
      <Root />
    </div>
  );
}