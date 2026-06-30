import svgPaths from "./svg-t3k9oyspmx";

function Name() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="name">
      <p className="[word-break:break-word] font-['Coop:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[16px] whitespace-nowrap">Neue Leistung erfassen</p>
    </div>
  );
}

function NameAndVertrag() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="name and vertrag">
      <Name />
    </div>
  );
}

function Icons() {
  return (
    <div className="flex flex-row items-center self-stretch">
      <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Icons">
        <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0 size-[40px]" data-name="Icon Button Container">
          <div className="content-stretch flex items-center justify-center py-[4px] relative shrink-0 size-[24px]" data-name="Icon Button">
            <div className="relative shrink-0 size-[16px]" data-name="Size=24px">
              <div className="-translate-y-1/2 absolute aspect-[23.999969482421875/24] left-[4.17%] right-[4.17%] top-1/2" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6667 14.6667">
                  <path clipRule="evenodd" d={svgPaths.p10dd1a00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="relative shrink-0 w-full" data-name="header">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[24px] pr-[12px] relative size-full">
          <NameAndVertrag />
          <Icons />
        </div>
      </div>
    </div>
  );
}

function ModalElements() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="Modal Elements">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Coop:Regular',sans-serif] leading-[normal] min-w-px not-italic relative text-[#100c08] text-[14px]">{`CHM-1234 Ausfall Service XYZ `}</p>
        </div>
      </div>
    </div>
  );
}

function DialogHeader() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[8px] pt-[12px] relative shrink-0 w-full" data-name="Dialog Header">
      <div aria-hidden className="absolute border-[#e7e6e5] border-b border-solid inset-0 pointer-events-none" />
      <Header />
      <ModalElements />
    </div>
  );
}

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
    <div className="relative shrink-0 w-full" data-name="Date">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[32px] items-center p-[24px] relative size-full">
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
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[14px] text-black text-right">
            <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[normal] underline">Heute</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HoursAndDayNumber() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Hours and Day Number">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Bold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#100c08] text-[14px] text-center">
        <p className="leading-[normal]">29.06.</p>
      </div>
    </div>
  );
}

function WeekdayElement() {
  return (
    <div className="relative shrink-0 w-full" data-name="Weekday Element">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">-0.25h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Grafik() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div aria-hidden className="absolute border border-[#cfcbc7] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center pb-[20px] pt-[16px] px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#100c08] text-[16px] text-center w-[min-content]">
            <p className="leading-[normal]">MO</p>
          </div>
          <HoursAndDayNumber />
          <WeekdayElement />
        </div>
      </div>
    </div>
  );
}

function Weekday() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Weekday">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center px-[4px] py-[12px] relative size-full">
          <Grafik />
          <div className="content-stretch flex h-[32px] items-center relative shrink-0" data-name="Radio Button">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="radio-button-empty">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.p26f6c1b0} fill="var(--fill-0, white)" id="Ellipse 8" />
              </svg>
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path clipRule="evenodd" d={svgPaths.p2e53de00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Ellipse 8 (Stroke)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HoursAndDayNumber1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Hours and Day Number">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Bold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#100c08] text-[14px] text-center">
        <p className="leading-[normal]">{` 30.06.`}</p>
      </div>
    </div>
  );
}

function WeekdayElement1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Weekday Element">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">+0h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Grafik1() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div aria-hidden className="absolute border border-[#cfcbc7] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center pb-[20px] pt-[16px] px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#100c08] text-[16px] text-center w-[min-content]">
            <p className="leading-[normal]">DI</p>
          </div>
          <HoursAndDayNumber1 />
          <WeekdayElement1 />
        </div>
      </div>
    </div>
  );
}

function Weekday1() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Weekday">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center px-[4px] py-[12px] relative size-full">
          <Grafik1 />
          <div className="content-stretch flex h-[32px] items-center relative shrink-0" data-name="Radio Button">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="radio-button-empty">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.p26f6c1b0} fill="var(--fill-0, white)" id="Ellipse 8" />
              </svg>
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path clipRule="evenodd" d={svgPaths.p2e53de00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Ellipse 8 (Stroke)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HoursAndDayNumber2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Hours and Day Number">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Bold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#100c08] text-[14px] text-center">
        <p className="leading-[normal]">01.07.</p>
      </div>
    </div>
  );
}

function WeekdayElement2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Weekday Element">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#c82118] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">-4.75h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Grafik2() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div aria-hidden className="absolute border border-[#cfcbc7] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center pb-[20px] pt-[16px] px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#100c08] text-[16px] text-center w-[min-content]">
            <p className="leading-[normal]">MI</p>
          </div>
          <HoursAndDayNumber2 />
          <WeekdayElement2 />
        </div>
      </div>
    </div>
  );
}

function Weekday2() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Weekday">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center px-[4px] py-[12px] relative size-full">
          <Grafik2 />
          <div className="content-stretch flex h-[32px] items-center relative shrink-0" data-name="Radio Button">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="radio-button-selected">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.p26f6c1b0} fill="var(--fill-0, white)" id="Ellipse 8" />
              </svg>
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path clipRule="evenodd" d={svgPaths.p2e53de00} fill="var(--fill-0, #04775B)" fillRule="evenodd" id="Ellipse 8 (Stroke)" />
              </svg>
              <div className="absolute inset-[18.75%]">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                  <circle cx="5" cy="5" fill="var(--fill-0, #04775B)" id="Ellipse 6" r="5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HoursAndDayNumber3() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Hours and Day Number">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Bold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#100c08] text-[14px] text-center">
        <p className="leading-[normal]">02.07.</p>
      </div>
    </div>
  );
}

function WeekdayElement3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Weekday Element">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">-2h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Grafik3() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div aria-hidden className="absolute border border-[#04775b] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center pb-[20px] pt-[16px] px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#100c08] text-[16px] text-center w-[min-content]">
            <p className="leading-[normal]">DO</p>
          </div>
          <HoursAndDayNumber3 />
          <WeekdayElement3 />
        </div>
      </div>
    </div>
  );
}

function Weekday3() {
  return (
    <div className="flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Weekday">
      <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8px]">
        <div className="absolute bg-[#04775b] inset-0 rounded-[8px]" />
        <div className="absolute bg-[#f2f2f2] inset-0 mix-blend-hard-light rounded-[8px]" />
      </div>
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center px-[4px] py-[12px] relative size-full">
          <Grafik3 />
          <div className="content-stretch flex h-[32px] items-center relative shrink-0" data-name="Radio Button">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="radio-button-empty">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.p26f6c1b0} fill="var(--fill-0, white)" id="Ellipse 8" />
              </svg>
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path clipRule="evenodd" d={svgPaths.p2e53de00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Ellipse 8 (Stroke)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HoursAndDayNumber4() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Hours and Day Number">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Bold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#100c08] text-[14px] text-center">
        <p className="leading-[normal]">03.07.</p>
      </div>
    </div>
  );
}

function WeekdayElement4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Weekday Element">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">+0h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Grafik4() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div aria-hidden className="absolute border border-[#cfcbc7] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center pb-[20px] pt-[16px] px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#100c08] text-[16px] text-center w-[min-content]">
            <p className="leading-[normal]">FR</p>
          </div>
          <HoursAndDayNumber4 />
          <WeekdayElement4 />
        </div>
      </div>
    </div>
  );
}

function Weekday4() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Weekday">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center px-[4px] py-[12px] relative size-full">
          <Grafik4 />
          <div className="content-stretch flex h-[32px] items-center relative shrink-0" data-name="Radio Button">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="radio-button-empty">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.p26f6c1b0} fill="var(--fill-0, white)" id="Ellipse 8" />
              </svg>
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path clipRule="evenodd" d={svgPaths.p2e53de00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Ellipse 8 (Stroke)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HoursAndDayNumber5() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Hours and Day Number">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Bold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#100c08] text-[14px] text-center">
        <p className="leading-[normal]">04.07.</p>
      </div>
    </div>
  );
}

function WeekdayElement5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Weekday Element">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[transparent] whitespace-nowrap">
            <p className="leading-[normal]">+0h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Grafik5() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div aria-hidden className="absolute border border-[#cfcbc7] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center pb-[20px] pt-[16px] px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#100c08] text-[16px] text-center w-[min-content]">
            <p className="leading-[normal]">SA</p>
          </div>
          <HoursAndDayNumber5 />
          <WeekdayElement5 />
        </div>
      </div>
    </div>
  );
}

function Weekday5() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Weekday">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center px-[4px] py-[12px] relative size-full">
          <Grafik5 />
          <div className="content-stretch flex h-[32px] items-center relative shrink-0" data-name="Radio Button">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="radio-button-empty">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.p26f6c1b0} fill="var(--fill-0, white)" id="Ellipse 8" />
              </svg>
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path clipRule="evenodd" d={svgPaths.p2e53de00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Ellipse 8 (Stroke)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HoursAndDayNumber6() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Hours and Day Number">
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Bold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#100c08] text-[14px] text-center">
        <p className="leading-[normal]">05.07.</p>
      </div>
    </div>
  );
}

function WeekdayElement6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Weekday Element">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">+0h</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Grafik6() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Grafik">
      <div aria-hidden className="absolute border border-[#cfcbc7] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center pb-[20px] pt-[16px] px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#100c08] text-[16px] text-center w-[min-content]">
            <p className="leading-[normal]">SO</p>
          </div>
          <HoursAndDayNumber6 />
          <WeekdayElement6 />
        </div>
      </div>
    </div>
  );
}

function Weekday6() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Weekday">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center px-[4px] py-[12px] relative size-full">
          <Grafik6 />
          <div className="content-stretch flex h-[32px] items-center relative shrink-0" data-name="Radio Button">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="radio-button-empty">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.p26f6c1b0} fill="var(--fill-0, white)" id="Ellipse 8" />
              </svg>
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path clipRule="evenodd" d={svgPaths.p2e53de00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Ellipse 8 (Stroke)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Cards() {
  return (
    <div className="relative shrink-0 w-full" data-name="Cards">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[24px] px-[20px] relative size-full">
          <Weekday />
          <Weekday1 />
          <Weekday2 />
          <Weekday3 />
          <Weekday4 />
          <Weekday5 />
          <Weekday6 />
        </div>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="bg-white h-[32px] max-h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] pl-[8px] relative size-full">
          <div className="h-full relative rounded-br-[4px] rounded-tr-[4px] shrink-0 w-[32px]" data-name="Icon Button">
            <div className="flex flex-row items-center justify-center size-full">
              <div className="content-stretch flex items-center justify-center px-[12px] py-[4px] relative size-full">
                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Type=Dropdown Closed" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormField() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="FormField">
      <div className="[word-break:break-word] flex flex-col font-['Coop:Bold',sans-serif] h-[16px] justify-end leading-[0] not-italic relative shrink-0 text-[#55514d] text-[14px] w-full">
        <p className="leading-[1.4]">Bezeichnung</p>
      </div>
      <Content1 />
    </div>
  );
}

function Duration() {
  return (
    <div className="content-stretch flex gap-[8px] h-[32px] items-center relative shrink-0" data-name="Duration">
      <div className="bg-white content-stretch flex h-full items-center justify-end max-h-[40px] px-[8px] relative rounded-[4px] shrink-0 w-[80px]" data-name="Form Field">
        <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] h-[20px] justify-end leading-[0] min-w-px not-italic overflow-hidden relative text-[#100c08] text-[14px] text-ellipsis text-right whitespace-nowrap">
          <p className="leading-[1.4] overflow-hidden text-ellipsis">1:15</p>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[18px] text-ellipsis whitespace-nowrap">
        <p className="leading-[1.4] overflow-hidden text-ellipsis">h</p>
      </div>
    </div>
  );
}

function FormField2() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="FormField">
      <div className="[word-break:break-word] flex flex-col font-['Coop:Bold',sans-serif] h-[16px] justify-end leading-[0] min-w-full not-italic relative shrink-0 text-[#55514d] text-[14px] w-[min-content]">
        <p className="leading-[1.4]">Dauer</p>
      </div>
      <Duration />
    </div>
  );
}

function FormField1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative rounded-[4px]" data-name="Form Field">
      <FormField2 />
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex items-center justify-center px-[12px] relative shrink-0" data-name="Label">
      <div className="[word-break:break-word] flex flex-col font-['Coop:Bold',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#55514d] text-[14px] whitespace-nowrap">
        <p className="leading-[1.4]">Bemerkung</p>
      </div>
    </div>
  );
}

function FormField4() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="FormField">
      <Label />
      <div className="content-stretch flex gap-[8px] h-[32px] items-center overflow-clip px-[12px] relative rounded-[4px] shrink-0" data-name="Toolbar Button">
        <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
          </svg>
        </div>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="speech-bubble-left">
          <div className="absolute inset-[8.2%_8.46%_8.42%_8.15%]" data-name="BG">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3426 13.3409">
              <path clipRule="evenodd" d={svgPaths.p11987400} fill="var(--fill-0, white)" fillRule="evenodd" id="BG" />
            </svg>
          </div>
          <div className="absolute inset-[-0.11%_0.16%_0.11%_-0.16%]" data-name="FG">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15.9998">
              <path d={svgPaths.pc78300} fill="var(--fill-0, #100C08)" id="FG" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormField3() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[102px]" data-name="Form Field">
      <FormField4 />
    </div>
  );
}

function FormField8() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="FormField">
      <div className="[word-break:break-word] flex flex-col font-['Coop:Bold',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#55514d] text-[14px] whitespace-nowrap">
        <p className="leading-[1.4]">Zeitspanne</p>
      </div>
    </div>
  );
}

function FormField7() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[76px]" data-name="Form Field">
      <FormField8 />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[12px] relative shrink-0" data-name="Label">
      <FormField7 />
    </div>
  );
}

function FormField6() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="FormField">
      <Label1 />
      <div className="content-stretch flex gap-[8px] h-[32px] items-center overflow-clip px-[12px] relative rounded-[4px] shrink-0" data-name="Toolbar Button">
        <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
          </svg>
        </div>
        <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Start/Stopp</p>
      </div>
    </div>
  );
}

function FormField5() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[123px]" data-name="Form Field">
      <FormField6 />
    </div>
  );
}

function Date1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Date">
      <div aria-hidden className="absolute border-[#e7e6e5] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[20px] items-center justify-end p-[24px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative rounded-[4px]" data-name="Form Field">
            <FormField />
          </div>
          <FormField1 />
          <FormField3 />
          <FormField5 />
        </div>
      </div>
    </div>
  );
}

function UpperPart() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full z-[2]" data-name="Upper Part">
      <DialogHeader />
      <Date />
      <Cards />
      <Date1 />
    </div>
  );
}

export default function Dialog() {
  return (
    <div className="bg-white relative rounded-[20px] size-full" data-name="Dialog">
      <div className="content-stretch flex flex-col isolate items-start overflow-clip relative rounded-[inherit] size-full">
        <UpperPart />
        <div className="bg-white relative shrink-0 w-full z-[1]" data-name="Dialog Footer">
          <div className="flex flex-row items-center justify-end overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch cursor-pointer flex gap-[12px] items-center justify-end pb-[24px] pt-[16px] px-[24px] relative size-full">
              <button className="bg-white content-stretch flex gap-[8px] h-[32px] items-center justify-center min-h-[32px] min-w-[112px] px-[12px] relative rounded-[8px] shrink-0" data-name="Text Button">
                <div aria-hidden className="absolute border border-[#100c08] border-solid inset-0 pointer-events-none rounded-[8px]" />
                <p className="[word-break:break-word] font-['Coop:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] text-center whitespace-nowrap">Abbrechen</p>
              </button>
              <button className="bg-[#100c08] content-stretch flex items-center justify-center min-h-[32px] min-w-[112px] px-[12px] relative rounded-[8px] shrink-0" data-name="Text Button">
                <div aria-hidden className="absolute border border-[#100c08] border-solid inset-0 pointer-events-none rounded-[8px]" />
                <p className="[word-break:break-word] font-['Coop:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">Text</p>
              </button>
            </div>
          </div>
          <div aria-hidden className="absolute border border-[#e7e6e5] border-solid inset-0 pointer-events-none" />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#cfcbc7] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[12px_12px_40px_0px_rgba(110,110,110,0.4)]" />
    </div>
  );
}