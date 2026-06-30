import svgPaths from "./svg-3v7f3qt3ke";

function Content() {
  return (
    <div className="content-stretch flex h-full items-center px-[8px] relative shrink-0" data-name="Content">
      <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Pikett</p>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex h-full items-center px-[8px] relative shrink-0" data-name="Content">
      <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Ferien</p>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex h-full items-center px-[8px] relative shrink-0" data-name="Content">
      <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#2d57ae] text-[14px] whitespace-nowrap">Ferien in Abklärung</p>
    </div>
  );
}

function TagList() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[53px]" data-name="Tag List">
      <div className="bg-[#750092] content-stretch flex h-[24px] items-center overflow-clip relative rounded-[12px] shrink-0" data-name="Tag">
        <Content />
      </div>
      <div className="bg-[#2d57ae] content-stretch flex h-[24px] items-center overflow-clip relative rounded-[12px] shrink-0" data-name="Tag">
        <Content1 />
      </div>
      <div className="bg-white h-[24px] relative rounded-[12px] shrink-0" data-name="Tag">
        <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
          <Content2 />
        </div>
        <div aria-hidden className="absolute border border-[#2d57ae] border-dashed inset-0 pointer-events-none rounded-[12px]" />
      </div>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="[word-break:break-word] font-['Coop:Bold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#100c08] text-[0px] whitespace-nowrap">
        <span className="leading-[normal] text-[22px]">03.</span>
        <span className="leading-[normal] text-[22px]">0</span>
        <span className="leading-[normal] text-[22px]">7</span>
        <span className="leading-[normal] text-[22px]">.2026</span>
      </p>
      <TagList />
    </div>
  );
}

function MonthHeader() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Month Header">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[32px] pr-[112px] pt-[24px] relative size-full">
          <Title />
        </div>
      </div>
    </div>
  );
}

function Helpers() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-w-px relative" data-name="Helpers">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[24px] relative size-full">
          <div className="content-stretch flex gap-[8px] h-[32px] items-center relative rounded-[8px] shrink-0" data-name="Text Icon Button">
            <div className="relative shrink-0 size-[16px]" data-name="Type=Closed Accordeon">
              <div className="absolute flex inset-[22.92%_0] items-center justify-center" style={{ containerType: "size" }}>
                <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
                  <div className="relative size-full" data-name="Vector 12 (Stroke)">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.66667 16">
                      <path clipRule="evenodd" d={svgPaths.p2fda0e00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Vector 12 (Stroke)" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#100c08] text-[16px] text-center whitespace-nowrap">
              <p className="leading-[normal]">Stunden und Leistungen</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Buttons() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Buttons">
      <div className="content-stretch flex items-center relative shrink-0" data-name="Splitbutton">
        <div className="content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[12px] relative rounded-bl-[8px] rounded-tl-[8px] shrink-0" data-name="Toolbar Button">
          <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
            </svg>
          </div>
          <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Leistung</p>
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

function Card() {
  return (
    <div className="bg-white h-[48px] relative rounded-[8px] shrink-0 w-full" data-name="Card">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center pr-[8px] relative size-full">
          <Helpers />
          <Buttons />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#e7e6e5] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function CardWithPadding() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[24px] pt-[16px] px-[32px] relative shrink-0 w-[1920px] z-[1]" data-name="Card with Padding">
      <Card />
    </div>
  );
}

export default function NoEntriesPast() {
  return (
    <div className="bg-white content-stretch flex flex-col isolate items-start relative size-full" data-name="No entries past">
      <MonthHeader />
      <CardWithPadding />
    </div>
  );
}