import svgPaths from "./svg-lvcy8nwvfm";

function Content() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px relative rounded-[4px] w-full" data-name="Content">
      <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[8px] pr-[12px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Coop:Regular',sans-serif] leading-[normal] min-w-px not-italic relative text-[#100c08] text-[14px]">06.07.2026</p>
          <div className="relative shrink-0 size-[16px]" data-name="calendar">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path d={svgPaths.p29b7ce00} fill="var(--fill-0, white)" id="BG" />
            </svg>
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.p2614f640} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="FG" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Date() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-name="Date">
      <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-right whitespace-nowrap">
        <p className="leading-[normal]">KW 18</p>
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-[183px]" data-name="Date Input">
        <div className="relative shrink-0 size-[16px]" data-name="chevron-left">
          <div className="absolute inset-[0_22.92%]" data-name="Vector 12 (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.66667 16">
              <path clipRule="evenodd" d={svgPaths.p2fda0e00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Vector 12 (Stroke)" />
            </svg>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col h-[32px] items-start justify-center min-w-px relative rounded-[4px]" data-name=".Text Input Component">
          <Content />
        </div>
        <div className="relative shrink-0 size-[16px]" data-name="chevron-right">
          <div className="absolute flex inset-[0_22.92%] items-center justify-center" style={{ containerType: "size" }}>
            <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
              <div className="relative size-full" data-name="Vector 12 (Stroke)">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.66667 16">
                  <path clipRule="evenodd" d={svgPaths.p2fda0e00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Vector 12 (Stroke)" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TitleToday() {
  return (
    <div className="relative shrink-0 w-full z-[3]" data-name="Title Today">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[72px] items-center p-[32px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[28px] whitespace-nowrap">
            <p className="leading-[normal]">Juni/Juli 2026</p>
          </div>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
            <div className="bg-white flex-[1_0_0] h-full min-w-px relative" data-name="Whitespace" />
          </div>
          <Date />
        </div>
      </div>
    </div>
  );
}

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
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[80px]" data-name="Bars">
      <div className="bg-[#c4c5ff] h-[56px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-full" data-name="Bar">
        <div aria-hidden className="absolute border border-[#3d3fff] border-solid inset-[-0.5px] pointer-events-none rounded-tl-[4.5px] rounded-tr-[4.5px]" />
      </div>
      <div className="bg-[#afe9e8] h-[24px] relative shrink-0 w-full" data-name="Bar">
        <div aria-hidden className="absolute border border-[#077] border-solid inset-[-0.5px] pointer-events-none" />
      </div>
      <div className="bg-[#004278] h-[24px] relative rounded-bl-[4px] rounded-br-[4px] shrink-0 w-full" data-name="Bar">
        <div aria-hidden className="absolute border border-[#004278] border-solid inset-[-0.5px] pointer-events-none rounded-bl-[4.5px] rounded-br-[4.5px]" />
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

function Content1() {
  return (
    <div className="content-stretch flex h-full items-center px-[8px] relative shrink-0" data-name="Content">
      <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Pikett</p>
    </div>
  );
}

function HoursAndDayNumber1() {
  return (
    <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[14px] w-full" data-name="Hours and Day Number">
      <div className="flex flex-[1_0_0] flex-col font-['Coop:Bold',sans-serif] justify-center min-w-px relative">
        <p className="leading-[normal]">{` 30.06.`}</p>
      </div>
      <div className="flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-center min-w-px relative text-right">
        <p className="leading-[normal]">+0h</p>
      </div>
    </div>
  );
}

function Bars1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px relative w-[80px]" data-name="Bars">
      <div className="bg-[#c4c5ff] h-[56px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-full" data-name="Bar">
        <div aria-hidden className="absolute border border-[#3d3fff] border-solid inset-[-0.5px] pointer-events-none rounded-tl-[4.5px] rounded-tr-[4.5px]" />
      </div>
      <div className="bg-[#004278] flex-[1_0_0] min-h-px relative rounded-bl-[4px] rounded-br-[4px] w-full" data-name="Bar">
        <div aria-hidden className="absolute border border-[#004278] border-solid inset-[-0.5px] pointer-events-none rounded-bl-[4.5px] rounded-br-[4.5px]" />
      </div>
    </div>
  );
}

function Grafik1() {
  return (
    <div className="bg-white h-[216px] relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center pb-[40px] pt-[16px] px-[16px] relative size-full">
          <HoursAndDayNumber1 />
          <Bars1 />
        </div>
      </div>
    </div>
  );
}

function Weekday1() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Weekday">
      <div className="content-stretch flex flex-col gap-[8px] items-start px-[4px] py-[12px] relative size-full">
        <div className="content-stretch flex gap-[12px] h-[18px] items-center px-[16px] relative shrink-0 w-[246.857px]" data-name="Weekday Element">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[16px] whitespace-nowrap">
            <p className="leading-[normal]">Dienstag</p>
          </div>
          <div className="bg-[#750092] content-stretch flex h-[24px] items-center overflow-clip relative rounded-[12px] shrink-0" data-name="Tag">
            <Content1 />
          </div>
        </div>
        <Grafik1 />
        <div className="[word-break:break-word] content-stretch flex font-['Coop:Regular',sans-serif] items-center justify-center leading-[0] not-italic px-[16px] relative shrink-0 text-[#100c08] text-[12px] whitespace-nowrap" data-name="Weekday Element">
          <div className="flex flex-col justify-center relative shrink-0">
            <p className="leading-[normal]">8 von 8h</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0">
            <p className="leading-[normal]">, Bereitschaft 24h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HoursAndDayNumber2() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Coop:Bold',sans-serif] gap-[8px] items-center justify-center leading-[0] not-italic relative shrink-0 text-[14px] w-full" data-name="Hours and Day Number">
      <div className="flex flex-[1_0_0] flex-col justify-center min-w-px relative text-[#100c08]">
        <p className="leading-[normal]">01.07.</p>
      </div>
      <div className="flex flex-[1_0_0] flex-col justify-center min-w-px relative text-[#c82118] text-right">
        <p className="leading-[normal]">-4.75h</p>
      </div>
    </div>
  );
}

function Bars2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[80px]" data-name="Bars">
      <div className="bg-[#c4c5ff] h-[32px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-full" data-name="Bar">
        <div aria-hidden className="absolute border border-[#3d3fff] border-solid inset-[-0.5px] pointer-events-none rounded-tl-[4.5px] rounded-tr-[4.5px]" />
      </div>
      <div className="bg-[#f0f5c4] h-[32px] relative rounded-bl-[4px] rounded-br-[4px] shrink-0 w-full" data-name="Bar">
        <div aria-hidden className="absolute border border-[#363b00] border-solid inset-[-0.5px] pointer-events-none rounded-bl-[4.5px] rounded-br-[4.5px]" />
      </div>
    </div>
  );
}

function Grafik2() {
  return (
    <div className="bg-white h-[216px] relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between pb-[40px] pt-[16px] px-[16px] relative size-full">
          <HoursAndDayNumber2 />
          <Bars2 />
        </div>
      </div>
    </div>
  );
}

function Weekday2() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Weekday">
      <div className="content-stretch flex flex-col gap-[8px] items-start px-[4px] py-[12px] relative size-full">
        <div className="content-stretch flex gap-[12px] h-[18px] items-center px-[16px] relative shrink-0 w-[246.857px]" data-name="Weekday Element">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[16px] whitespace-nowrap">
            <p className="leading-[normal]">Mittwoch</p>
          </div>
        </div>
        <Grafik2 />
        <div className="content-stretch flex items-center justify-center px-[16px] relative shrink-0" data-name="Weekday Element">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[12px] whitespace-nowrap">
            <p className="leading-[normal]">3.25 von 8h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HoursAndDayNumber3() {
  return (
    <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] w-full" data-name="Hours and Day Number">
      <div className="flex flex-[1_0_0] flex-col font-['Coop:Bold',sans-serif] justify-center min-w-px relative text-[14px]">
        <p className="leading-[normal]">02.07.</p>
      </div>
      <div className="flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-center min-w-px relative text-[12px] text-right">
        <p className="leading-[normal]">-2h</p>
      </div>
    </div>
  );
}

function Bars3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-end min-h-px relative w-[80px]" data-name="Bars">
      <div className="bg-[#004278] h-[24px] relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-full" data-name="Bar">
        <div aria-hidden className="absolute border border-[#004278] border-solid inset-[-0.5px] pointer-events-none rounded-tl-[4.5px] rounded-tr-[4.5px]" />
      </div>
      <div className="bg-[#006d9f] h-[49.905px] relative shrink-0 w-full" data-name="Bar">
        <div aria-hidden className="absolute border border-[#006d9f] border-solid inset-[-0.5px] pointer-events-none" />
      </div>
      <div className="bg-[#f0f5c4] h-[32px] relative rounded-bl-[4px] rounded-br-[4px] shrink-0 w-full" data-name="Bar">
        <div aria-hidden className="absolute border border-[#363b00] border-solid inset-[-0.5px] pointer-events-none rounded-bl-[4.5px] rounded-br-[4.5px]" />
      </div>
    </div>
  );
}

function Grafik3() {
  return (
    <div className="bg-white h-[216px] relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div aria-hidden className="absolute border border-[#04775b] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center pb-[40px] pt-[16px] px-[16px] relative size-full">
          <HoursAndDayNumber3 />
          <Bars3 />
        </div>
      </div>
    </div>
  );
}

function Weekday3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start px-[4px] py-[12px] relative shrink-0 w-[258px]" data-name="Weekday">
      <div className="content-stretch flex gap-[12px] h-[18px] items-center px-[16px] relative shrink-0 w-[246.857px]" data-name="Weekday Element">
        <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[16px] whitespace-nowrap">
          <p className="leading-[normal]">Donnerstag</p>
        </div>
      </div>
      <Grafik3 />
      <div className="content-stretch flex items-center justify-center px-[16px] relative shrink-0" data-name="Weekday Element">
        <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[12px] whitespace-nowrap">
          <p className="leading-[normal]">6 von 8h</p>
        </div>
      </div>
    </div>
  );
}

function HoursAndDayNumber4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center leading-[0] relative shrink-0 w-full" data-name="Hours and Day Number">
      <div className="flex flex-[1_0_0] flex-col font-['Coop:Bold',sans-serif] justify-center min-w-px relative text-[#100c08]">
        <p className="leading-[normal]">03.07.</p>
      </div>
      <div className="flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-center min-w-px relative text-[transparent] text-right">
        <p className="leading-[normal]">-0.25 Std</p>
      </div>
    </div>
  );
}

function Grafik4() {
  return (
    <div className="bg-white h-[216px] relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div className="flex flex-col items-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center not-italic pb-[40px] pt-[16px] px-[16px] relative size-full text-[14px]">
          <HoursAndDayNumber4 />
          <p className="font-['Coop:Regular',sans-serif] leading-[normal] min-w-full relative shrink-0 text-[#1a1a1a] w-[min-content]">Frei</p>
        </div>
      </div>
    </div>
  );
}

function Weekday4() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Weekday">
      <div className="content-stretch flex flex-col gap-[8px] items-start px-[4px] py-[12px] relative size-full">
        <div className="content-stretch flex gap-[12px] h-[18px] items-center px-[16px] relative shrink-0 w-[246.857px]" data-name="Weekday Element">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[16px] whitespace-nowrap">
            <p className="leading-[normal]">Freitag</p>
          </div>
        </div>
        <Grafik4 />
        <div className="content-stretch flex items-center justify-center px-[16px] relative shrink-0" data-name="Weekday Element">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[12px] whitespace-nowrap">
            <p className="leading-[normal]">0h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex h-full items-center px-[8px] relative shrink-0" data-name="Content">
      <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Pikett</p>
    </div>
  );
}

function HoursAndDayNumber5() {
  return (
    <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center justify-center leading-[0] not-italic relative shrink-0 text-[14px] w-full" data-name="Hours and Day Number">
      <div className="flex flex-[1_0_0] flex-col font-['Coop:Bold',sans-serif] justify-center min-w-px relative text-[#100c08]">
        <p className="leading-[normal]">04.07.</p>
      </div>
      <div className="flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-center min-w-px relative text-[transparent] text-right">
        <p className="leading-[normal]">-0.25 Std</p>
      </div>
    </div>
  );
}

function Bars4() {
  return (
    <div className="content-stretch flex flex-col items-center opacity-0 overflow-clip relative rounded-[4px] shrink-0" data-name="Bars">
      <div className="bg-[#0069ba] h-[56px] relative shrink-0 w-[80px]" data-name="Bar" />
      <div className="bg-[#afe9e8] h-[24px] relative shrink-0 w-[80px]" data-name="Bar">
        <div aria-hidden className="absolute border border-[#077] border-solid inset-0 pointer-events-none" />
      </div>
      <div className="bg-[#004278] h-[24px] relative shrink-0 w-[80px]" data-name="Bar" />
    </div>
  );
}

function Grafik5() {
  return (
    <div className="bg-white h-[216px] relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between pb-[40px] pt-[16px] px-[16px] relative size-full">
          <HoursAndDayNumber5 />
          <Bars4 />
        </div>
      </div>
    </div>
  );
}

function Weekday5() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Weekday">
      <div className="content-stretch flex flex-col gap-[8px] items-start px-[4px] py-[12px] relative size-full">
        <div className="content-stretch flex gap-[12px] h-[18px] items-center px-[16px] relative shrink-0 w-[246.857px]" data-name="Weekday Element">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[16px] whitespace-nowrap">
            <p className="leading-[normal]">Samstag</p>
          </div>
          <div className="bg-[#750092] content-stretch flex h-[24px] items-center overflow-clip relative rounded-[12px] shrink-0" data-name="Tag">
            <Content2 />
          </div>
        </div>
        <Grafik5 />
        <div className="content-stretch flex items-center justify-center px-[16px] relative shrink-0" data-name="Weekday Element">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[12px] whitespace-nowrap">
            <p className="leading-[normal]">Bereitschaft 24h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HoursAndDayNumber6() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center leading-[0] relative shrink-0 w-full" data-name="Hours and Day Number">
      <div className="flex flex-[1_0_0] flex-col font-['Coop:Bold',sans-serif] justify-center min-w-px relative text-[#100c08]">
        <p className="leading-[normal]">05.07.</p>
      </div>
      <div className="flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-center min-w-px relative text-[transparent] text-right">
        <p className="leading-[normal]">-0.25 Std</p>
      </div>
    </div>
  );
}

function Grafik6() {
  return (
    <div className="bg-white h-[216px] relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div className="flex flex-col items-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center not-italic pb-[40px] pt-[16px] px-[16px] relative size-full text-[14px]">
          <HoursAndDayNumber6 />
          <p className="font-['Coop:Regular',sans-serif] leading-[normal] min-w-full relative shrink-0 text-[#1a1a1a] w-[min-content]">Frei</p>
        </div>
      </div>
    </div>
  );
}

function Weekday6() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Weekday">
      <div className="content-stretch flex flex-col gap-[8px] items-start px-[4px] py-[12px] relative size-full">
        <div className="content-stretch flex gap-[12px] h-[18px] items-center px-[16px] relative shrink-0 w-[246.857px]" data-name="Weekday Element">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[16px] whitespace-nowrap">
            <p className="leading-[normal]">Sonntag</p>
          </div>
        </div>
        <Grafik6 />
        <div className="content-stretch flex items-center justify-center px-[16px] relative shrink-0" data-name="Weekday Element">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[12px] whitespace-nowrap">
            <p className="leading-[normal]">0h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Cards() {
  return (
    <div className="content-stretch drop-shadow-[0px_10px_16px_rgba(82,82,82,0.15)] flex flex-[1_0_0] items-center min-w-px relative" data-name="Cards">
      <Weekday />
      <Weekday1 />
      <Weekday2 />
      <Weekday3 />
      <Weekday4 />
      <Weekday5 />
      <Weekday6 />
    </div>
  );
}

function Kw2Hours() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[112px]" data-name="KW 2 Hours">
      <div className="flex flex-col justify-center relative shrink-0 text-[#696561] w-full">
        <p className="leading-[normal]">40.00h</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#100c08] w-full">
        <p className="leading-[normal]">+0.00h</p>
      </div>
    </div>
  );
}

function Uberzeit() {
  return (
    <div className="content-stretch flex flex-col h-[30px] items-end justify-end relative shrink-0 w-[157px]" data-name="Überzeit">
      <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#696561] w-[min-content]">
        <p className="leading-[normal]">Aktuell</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#100c08] whitespace-nowrap">
        <p className="leading-[normal]">+10.67h</p>
      </div>
    </div>
  );
}

function Kw2Hours1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[112px]" data-name="KW 2 Hours">
      <div className="flex flex-col justify-center relative shrink-0 text-[#696561] w-full">
        <p className="leading-[normal]">Ende 26</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#100c08] w-full">
        <p className="leading-[normal]">-7.05h</p>
      </div>
    </div>
  );
}

function RightHours() {
  return (
    <div className="relative self-stretch shrink-0 w-[112px]" data-name="Right Hours">
      <div className="flex flex-col items-end justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Coop:Regular',sans-serif] gap-[24px] items-end justify-center leading-[0] not-italic pr-[32px] py-[40px] relative size-full text-[12px] text-right">
          <Kw2Hours />
          <Uberzeit />
          <Kw2Hours1 />
        </div>
      </div>
    </div>
  );
}

function Week() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Week">
      <div className="content-stretch flex items-start pb-[40px] pl-[28px] relative size-full">
        <div className="absolute h-[291px] left-[791px] rounded-[8px] top-0 w-[256px]" data-name="Background">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#04775b] inset-0 rounded-[8px]" />
            <div className="absolute bg-[#f2f2f2] inset-0 mix-blend-hard-light rounded-[8px]" />
          </div>
        </div>
        <Cards />
        <RightHours />
      </div>
    </div>
  );
}

function Legende() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Legende">
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-[16px] items-center pb-[16px] px-[32px] relative size-full">
          <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Legende</p>
          <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Legende / Element">
            <div className="bg-[#c4c5ff] relative shrink-0 size-[16px]" data-name="Color">
              <div aria-hidden className="absolute border border-[#3d3fff] border-solid inset-0 pointer-events-none" />
            </div>
            <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">OPS</p>
          </div>
          <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Legende / Element">
            <div className="bg-[#afe9e8] relative shrink-0 size-[16px]" data-name="Color">
              <div aria-hidden className="absolute border border-[#077] border-solid inset-0 pointer-events-none" />
            </div>
            <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Incident</p>
          </div>
          <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Legende / Element">
            <div className="bg-[#004278] relative shrink-0 size-[16px]" data-name="Color" />
            <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Change</p>
          </div>
          <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Legende / Element">
            <div className="bg-[#006d9f] relative shrink-0 size-[16px]" data-name="Color">
              <div aria-hidden className="absolute border border-[#006d9f] border-solid inset-0 pointer-events-none" />
            </div>
            <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Projekt</p>
          </div>
          <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Legende / Element">
            <div className="bg-[#f0f5c4] relative shrink-0 size-[16px]" data-name="Color">
              <div aria-hidden className="absolute border border-[#565f00] border-solid inset-0 pointer-events-none" />
            </div>
            <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Admin</p>
          </div>
          <div className="bg-white flex-[1_0_0] h-[16px] min-w-px relative" data-name="Whitespace" />
          <div className="content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[12px] relative rounded-[8px] shrink-0" data-name="Toolbar Button">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Type=Visible">
              <div className="absolute inset-[24.45%_8.97%_24.27%_8.97%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.1282 8.20513">
                  <path d={svgPaths.p37582780} fill="var(--fill-0, white)" id="Vector" />
                </svg>
              </div>
              <div className="absolute inset-[15.1%_0_14.97%_0]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 11.1888">
                  <path d={svgPaths.p3c080b00} fill="var(--fill-0, #100C08)" id="Vector" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Ansicht</p>
          </div>
          <div className="bg-white content-stretch flex h-[32px] isolate items-center relative rounded-[8px] shrink-0 w-[200px]" data-name="Segmented Control">
            <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
            <div className="bg-[#04775b] flex-[1_0_0] h-full min-w-px relative rounded-[8px] z-[2]" data-name="Segmented Control Atoms">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center px-[12px] py-[4px] relative size-full">
                  <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#fafafa] text-[14px] whitespace-nowrap">Liste</p>
                </div>
              </div>
            </div>
            <div className="flex-[1_0_0] h-full min-w-px relative rounded-br-[8px] rounded-tr-[8px] z-[1]" data-name="Segmented Control Atoms">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center px-[12px] py-[4px] relative size-full">
                  <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Kategorien</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Diagram() {
  return (
    <div className="bg-white content-stretch flex flex-col isolate items-start relative size-full" data-name="Diagram">
      <TitleToday />
      <Week />
      <Legende />
    </div>
  );
}