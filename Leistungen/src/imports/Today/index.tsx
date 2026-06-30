import svgPaths from "./svg-5yeleb7qvz";

function MonthHeader() {
  return (
    <div className="content-stretch flex items-center pb-[16px] relative shrink-0 w-full z-[3]" data-name="Month Header">
      <div className="bg-[#d9d9d9] flex-[1_0_0] h-px min-w-px relative" data-name="Line" />
      <div className="content-stretch flex gap-[8px] h-[32px] items-center px-[16px] relative rounded-[8px] shrink-0" data-name="Text Icon Button">
        <div className="relative shrink-0 size-[16px]" data-name="Icon Size=Opened Accordeon">
          <div className="absolute flex inset-[22.92%_0] items-center justify-center" style={{ containerType: "size" }}>
            <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
              <div className="relative size-full" data-name="Vector 12 (Stroke)">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.66667 16">
                  <path clipRule="evenodd" d={svgPaths.p2fda0e00} fill="var(--fill-0, #696561)" fillRule="evenodd" id="Vector 12 (Stroke)" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#696561] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Zukünftige Tage anzeigen</p>
        </div>
      </div>
      <div className="bg-[#d9d9d9] flex-[1_0_0] h-px min-w-px relative" data-name="Line" />
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Title">
      <p className="[word-break:break-word] font-['Coop:Bold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#100c08] text-[0px] whitespace-nowrap">
        <span className="leading-[normal] text-[22px]">{`Heute, `}</span>
        <span className="leading-[normal] text-[22px]">02.07</span>
        <span className="leading-[normal] text-[22px]">.2026</span>
      </p>
    </div>
  );
}

function MonthHeader1() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Month Header">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center pt-[24px] px-[32px] relative size-full">
          <Title />
        </div>
      </div>
    </div>
  );
}

function Helpers() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Helpers">
      <div className="flex flex-col justify-center size-full">
        <div className="relative size-full" />
      </div>
    </div>
  );
}

function Akkordeon() {
  return (
    <div className="content-stretch flex gap-[8px] h-[32px] items-center overflow-clip relative rounded-[4px] shrink-0" data-name="Akkordeon">
      <div className="relative shrink-0 size-[16px]" data-name="plus">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Startpunkt Arbeitszeit</p>
    </div>
  );
}

function TotalWorkTimeHelper() {
  return (
    <div className="bg-white h-[40px] max-w-[1200px] relative rounded-[8px] shrink-0 w-[848px]" data-name="Total work time helper">
      <div className="flex flex-col justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] p-[24px] relative size-full">
          <Akkordeon />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#e7e6e5] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Buttons() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Buttons">
      <div className="content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[16px] relative rounded-[4px] shrink-0" data-name="Toolbar Button">
        <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
          </svg>
        </div>
        <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Leistung</p>
      </div>
      <div className="content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[16px] relative rounded-[4px] shrink-0" data-name="Toolbar Button">
        <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
          </svg>
        </div>
        <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Pikett</p>
      </div>
      <div className="content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[16px] relative rounded-[4px] shrink-0" data-name="Toolbar Button">
        <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
          </svg>
        </div>
        <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Zuschlag</p>
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="Splitbutton">
        <div className="content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[12px] relative rounded-bl-[8px] rounded-tl-[8px] shrink-0" data-name="Toolbar Button">
          <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
            </svg>
          </div>
          <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Freier Tag</p>
        </div>
        <div className="content-stretch flex h-[32px] items-center py-[8px] relative shrink-0" data-name="Splitbutton Separator">
          <div className="bg-[#b5b1ad] h-full relative shrink-0 w-px" data-name="Line" />
        </div>
        <div className="flex flex-row items-center self-stretch">
          <div className="content-stretch flex h-full items-center justify-center px-[12px] relative rounded-[8px] shrink-0" data-name="Icon Button">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Type=Dropdown Closed">
              <div className="absolute inset-[32.29%_16.67%]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 5.66661">
                  <path clipRule="evenodd" d={svgPaths.p3be44af0} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickFunctions() {
  return (
    <div className="relative shrink-0 w-full" data-name="Quick Functions">
      <div className="content-stretch flex gap-[16px] items-start pb-[32px] px-[24px] relative size-full">
        <TotalWorkTimeHelper />
        <div className="bg-white flex-[1_0_0] h-[16px] min-w-px relative" data-name="Whitespace" />
        <Buttons />
      </div>
    </div>
  );
}

function Tabs() {
  return (
    <div className="relative shrink-0 w-full" data-name="Tabs">
      <div aria-hidden className="absolute border-[#e7e6e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <div className="content-stretch flex h-[48px] items-center justify-center pt-[4px] px-[24px] relative shrink-0" data-name="Green Tab">
            <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[16px] text-center whitespace-nowrap">Suchen</p>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center pt-[4px] px-[24px] relative shrink-0" data-name="Green Tab">
            <div aria-hidden className="absolute border-[#04775b] border-b-4 border-solid inset-0 pointer-events-none" />
            <p className="[word-break:break-word] font-['Coop:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#04775b] text-[16px] text-center whitespace-nowrap">Zuletzt</p>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center pt-[4px] px-[24px] relative shrink-0" data-name="Green Tab">
            <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[16px] text-center whitespace-nowrap">Favoriten</p>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center pt-[4px] px-[24px] relative shrink-0" data-name="Green Tab">
            <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[16px] text-center whitespace-nowrap">Kalender</p>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center pt-[4px] px-[24px] relative shrink-0" data-name="Green Tab">
            <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[16px] text-center whitespace-nowrap">Tickets</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Title1() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Title">
      <div className="flex flex-col justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Coop:Regular',sans-serif] items-start justify-center leading-[0] not-italic pr-[8px] relative size-full text-[#100c08] whitespace-nowrap">
          <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[12px] text-ellipsis w-full">
            <p className="leading-[normal] overflow-hidden text-ellipsis">GenBank - ProjHel - PROJ-1234</p>
          </div>
          <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[14px] text-ellipsis w-full">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Planung und Umsetzung</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Suggestion() {
  return (
    <div className="bg-[#b4d8f1] content-stretch flex gap-[16px] h-[44px] items-center max-w-[192px] pl-[24px] pr-[16px] relative rounded-[8px] shrink-0 w-[192px]" data-name="Suggestion">
      <div aria-hidden className="absolute border-[#006d9f] border-l-8 border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Title1 />
      <div className="relative shrink-0 size-[16px]" data-name="plus">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
        </svg>
      </div>
    </div>
  );
}

function Title2() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Title">
      <div className="flex flex-col justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Coop:Regular',sans-serif] items-start justify-center leading-[0] not-italic pr-[8px] relative size-full text-[#100c08] whitespace-nowrap">
          <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[12px] text-ellipsis w-full">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Admin - ADM-1234</p>
          </div>
          <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[14px] text-ellipsis w-full">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Meetings</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Suggestion1() {
  return (
    <div className="bg-[#f0f5c4] content-stretch flex gap-[16px] h-[44px] items-center max-w-[192px] px-[16px] relative rounded-[8px] shrink-0 w-[160px]" data-name="Suggestion">
      <Title2 />
      <div className="relative shrink-0 size-[16px]" data-name="plus">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
        </svg>
      </div>
    </div>
  );
}

function Title3() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Title">
      <div className="flex flex-col justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Coop:Regular',sans-serif] items-start justify-center leading-[0] not-italic pr-[8px] relative size-full text-[#100c08] whitespace-nowrap">
          <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[12px] text-ellipsis w-full">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Bank Agenta - CHM-1234</p>
          </div>
          <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[14px] text-ellipsis w-full">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Neuer Wizard für Prozess XYZ</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Suggestion2() {
  return (
    <div className="bg-[#bad7ee] content-stretch flex gap-[16px] h-[44px] items-center max-w-[192px] pl-[24px] pr-[16px] relative rounded-[8px] shrink-0 w-[168px]" data-name="Suggestion">
      <div aria-hidden className="absolute border-[#004278] border-l-8 border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Title3 />
      <div className="relative shrink-0 size-[16px]" data-name="plus">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
        </svg>
      </div>
    </div>
  );
}

function Title4() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Title">
      <div className="flex flex-col justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Coop:Regular',sans-serif] items-start justify-center leading-[0] not-italic pr-[8px] relative size-full text-[#100c08] whitespace-nowrap">
          <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[12px] text-ellipsis w-full">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Bank Agenta - OPS-1234</p>
          </div>
          <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[14px] text-ellipsis w-full">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Betrieb Agenta</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Suggestion3() {
  return (
    <div className="bg-[#c4c5ff] content-stretch flex gap-[16px] h-[44px] items-center px-[16px] relative rounded-[8px] shrink-0 w-[177px]" data-name="Suggestion">
      <Title4 />
      <div className="relative shrink-0 size-[16px]" data-name="plus">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
        </svg>
      </div>
    </div>
  );
}

function Title5() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Title">
      <div className="flex flex-col justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Coop:Regular',sans-serif] items-start justify-center leading-[0] not-italic pr-[8px] relative size-full text-[#100c08] whitespace-nowrap">
          <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[12px] text-ellipsis w-full">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Bank Agenta - INM-1234</p>
          </div>
          <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[14px] text-ellipsis w-full">
            <p className="leading-[normal] overflow-hidden text-ellipsis whitespace-pre">{`Ausfall  Service XY`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Suggestion4() {
  return (
    <div className="bg-[#afe9e8] content-stretch flex gap-[16px] h-[44px] items-center px-[16px] relative rounded-[8px] shrink-0 w-[176px]" data-name="Suggestion">
      <Title5 />
      <div className="relative shrink-0 size-[16px]" data-name="plus">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
        </svg>
      </div>
    </div>
  );
}

function Suggestion5() {
  return (
    <div className="bg-white content-stretch flex h-[44px] items-center px-[16px] relative rounded-[8px] shrink-0" data-name="Suggestion">
      <div aria-hidden className="absolute border border-[#b5b1ad] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[16px] text-ellipsis whitespace-nowrap">
        <p className="leading-[normal] overflow-hidden text-ellipsis">Mehr laden</p>
      </div>
    </div>
  );
}

function Suggestions() {
  return (
    <div className="relative shrink-0 w-full" data-name="Suggestions">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-end p-[24px] relative size-full">
          <Suggestion />
          <Suggestion1 />
          <Suggestion2 />
          <Suggestion3 />
          <Suggestion4 />
          <Suggestion5 />
          <div className="bg-white flex-[1_0_0] h-[32px] min-w-px relative" data-name="Whitespace" />
          <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[24px]" data-name="Icon Button">
            <div className="relative shrink-0 size-[16px]" data-name="Type=Filter Label">
              <div className="absolute inset-[0_12.25%_0_21.95%]" data-name="BG">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5273 16">
                  <path d={svgPaths.p25dc3700} fill="var(--fill-0, white)" id="BG" />
                </svg>
              </div>
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16.0001">
                <path clipRule="evenodd" d={svgPaths.p2fb30430} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="FG" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Helpers />
        <QuickFunctions />
        <Tabs />
        <Suggestions />
      </div>
      <div aria-hidden className="absolute border border-[#e7e6e5] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function CardWithPadding() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Card with Padding">
      <div className="content-stretch flex flex-col items-start px-[32px] py-[16px] relative size-full">
        <Card />
      </div>
    </div>
  );
}

export default function Today() {
  return (
    <div className="bg-white content-stretch flex flex-col isolate items-start relative size-full" data-name="Today">
      <MonthHeader />
      <MonthHeader1 />
      <CardWithPadding />
    </div>
  );
}