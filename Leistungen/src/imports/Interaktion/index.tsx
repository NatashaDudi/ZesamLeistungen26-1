import svgPaths from "./svg-vasnn5uocl";

function HoursAndDayNumber() {
  return (
    <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[14px] w-full" data-name="Hours and Day Number">
      <div className="flex flex-[1_0_0] flex-col font-['Coop:Bold',sans-serif] justify-center min-w-px relative">
        <p className="leading-[normal]">29.06.</p>
      </div>
      <div className="flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-center min-w-px relative text-right">
        <p className="leading-[normal]">-0.25h</p>
      </div>
    </div>
  );
}

function Bars() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Bars">
      <div className="bg-[#c4c5ff] h-[56px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[80px]" data-name="Bar">
        <div aria-hidden className="absolute border border-[#3d3fff] border-solid inset-[-0.5px] pointer-events-none rounded-tl-[4.5px] rounded-tr-[4.5px]" />
      </div>
      <div className="bg-[#afe9e8] h-[24px] relative shrink-0 w-[80px]" data-name="Bar">
        <div aria-hidden className="absolute border border-[#077] border-solid inset-[-0.5px] pointer-events-none" />
      </div>
      <div className="bg-[#004278] h-[24px] relative rounded-bl-[4px] rounded-br-[4px] shrink-0 w-[80px]" data-name="Bar">
        <div aria-hidden className="absolute border border-[#004278] border-solid inset-[-0.5px] pointer-events-none rounded-bl-[4.5px] rounded-br-[4.5px]" />
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute bg-white content-stretch flex h-[48px] items-center justify-between left-[8px] pr-[8px] top-[164px] w-[230px]">
      <div className="bg-[#e5f1ee] content-stretch cursor-pointer flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[12px] relative rounded-[8px] shrink-0" data-name="Toolbar Button">
        <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #004C39)" fillRule="evenodd" id="Union" />
          </svg>
        </div>
        <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#004c39] text-[14px] whitespace-nowrap">Leistung</p>
      </div>
      <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[24px]" data-name="Icon Button">
        <div className="relative shrink-0 size-[16px]" data-name="Alignment=Vertical">
          <div className="absolute inset-[0_37.5%]" data-name="More">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 16">
              <path clipRule="evenodd" d={svgPaths.p30573b00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="More" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Grafik() {
  return (
    <div className="bg-white h-[216px] relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between pb-[40px] pt-[16px] px-[16px] relative size-full">
          <HoursAndDayNumber />
          <Bars />
          <Frame />
        </div>
      </div>
    </div>
  );
}

function Weekday() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Weekday">
      <div className="content-stretch flex flex-col gap-[8px] items-start px-[4px] py-[12px] relative size-full">
        <div className="content-stretch flex gap-[12px] h-[18px] items-center px-[16px] relative shrink-0 w-[246.857px]" data-name="Weekday Element">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[16px] whitespace-nowrap">
            <p className="leading-[normal]">Montag</p>
          </div>
        </div>
        <Grafik />
        <div className="content-stretch flex items-center justify-center px-[16px] relative shrink-0" data-name="Weekday Element">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[12px] whitespace-nowrap">
            <p className="leading-[normal]">7.75 von 8h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Cards() {
  return (
    <div className="content-stretch drop-shadow-[0px_10px_16px_rgba(82,82,82,0.15)] flex items-center relative shrink-0 w-[254px]" data-name="Cards">
      <Weekday />
    </div>
  );
}

export default function Interaktion() {
  return (
    <div className="content-stretch flex items-start pb-[40px] pl-[28px] relative size-full" data-name="Interaktion">
      <Cards />
      <div className="absolute left-[134px] size-[24px] top-[219px]" data-name="cursor">
        <div className="absolute inset-[0_20.83%_0.04%_20.83%]" data-name="arrow">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 23.9916">
            <path d={svgPaths.p3f0dd00} fill="var(--fill-0, #100C08)" id="arrow" stroke="var(--stroke-0, #100C08)" />
          </svg>
        </div>
      </div>
    </div>
  );
}