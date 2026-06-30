import svgPaths from "./svg-h2t5b85do5";

function Helpers() {
  return (
    <div className="relative shrink-0 w-full" data-name="Helpers">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pl-[24px] pr-[8px] py-[16px] relative size-full">
          <div className="content-stretch flex gap-[8px] h-[32px] items-center relative rounded-[8px] shrink-0" data-name="Text Icon Button">
            <div className="relative shrink-0 size-[16px]" data-name="Icon Size=Opened Accordeon">
              <div className="absolute flex inset-[22.92%_0] items-center justify-center" style={{ containerType: "size" }}>
                <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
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
          <div className="bg-white flex-[1_0_0] h-[16px] min-w-px relative" data-name="Whitespace" />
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
      </div>
    </div>
  );
}

function Akkordeon() {
  return (
    <div className="content-stretch flex gap-[8px] h-[32px] items-center overflow-clip relative rounded-[4px] shrink-0" data-name="Akkordeon">
      <div className="relative shrink-0 size-[16px]" data-name="chevron-up">
        <div className="absolute flex inset-[22.92%_0] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
            <div className="relative size-full" data-name="Vector 12 (Stroke)">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.66667 16">
                <path clipRule="evenodd" d={svgPaths.p2fda0e00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Vector 12 (Stroke)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Arbeitszeit</p>
    </div>
  );
}

function Content() {
  return (
    <div className="bg-white h-[32px] max-h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] px-[8px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Coop:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[#696561] text-[14px] text-ellipsis whitespace-nowrap">HH:MM</p>
        </div>
      </div>
    </div>
  );
}

function FormField() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="FormField">
      <div className="[word-break:break-word] flex flex-col font-['Coop:Bold',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#55514d] text-[14px] whitespace-nowrap">
        <p className="leading-[1.4]">Beginn</p>
      </div>
      <Content />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip relative rounded-[4px] shrink-0 w-[88px]" data-name="Button">
      <div className="relative shrink-0 size-[16px]" data-name="plus">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Pause</p>
    </div>
  );
}

function Content1() {
  return (
    <div className="bg-white h-[32px] max-h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] px-[8px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Coop:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[#696561] text-[14px] text-ellipsis whitespace-nowrap">HH:MM</p>
        </div>
      </div>
    </div>
  );
}

function FormField1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="FormField">
      <div className="[word-break:break-word] flex flex-col font-['Coop:Bold',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#55514d] text-[14px] whitespace-nowrap">
        <p className="leading-[1.4]">Ende</p>
      </div>
      <Content1 />
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex h-[32px] items-center relative shrink-0" data-name="Button">
      <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[24px]" data-name="Icon Button">
        <div aria-hidden className="absolute border border-[#b5b1ad] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="relative shrink-0 size-[12px]" data-name="Type=24px">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path clipRule="evenodd" d={svgPaths.p10aacc00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Left() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-end relative shrink-0" data-name="Left">
      <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[88px]" data-name="Form Field">
        <FormField />
      </div>
      <Button />
      <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[88px]" data-name="Form Field">
        <FormField1 />
      </div>
      <Button1 />
    </div>
  );
}

function Content2() {
  return (
    <div className="bg-white h-[32px] max-h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] px-[8px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Coop:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[#696561] text-[14px] text-ellipsis whitespace-nowrap">HH:MM</p>
        </div>
      </div>
    </div>
  );
}

function FormField2() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="FormField">
      <div className="[word-break:break-word] flex flex-col font-['Coop:Bold',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#55514d] text-[14px] whitespace-nowrap">
        <p className="leading-[1.4]">Ist-Zeit</p>
      </div>
      <Content2 />
    </div>
  );
}

function Content3() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[32px] items-center justify-end max-h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Coop:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[#696561] text-[14px] text-ellipsis whitespace-nowrap">8.00h</p>
    </div>
  );
}

function FormField3() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="FormField">
      <div className="[word-break:break-word] flex flex-col font-['Coop:Bold',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#55514d] text-[14px] whitespace-nowrap">
        <p className="leading-[1.4]">Soll-Zeit</p>
      </div>
      <Content3 />
    </div>
  );
}

function Right() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Right">
      <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[118px]" data-name="Form Field">
        <FormField2 />
      </div>
      <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[118px]" data-name="Form Field">
        <FormField3 />
      </div>
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex h-[54px] items-center justify-between relative shrink-0 w-[800px]" data-name="Row">
      <Left />
      <Right />
    </div>
  );
}

function TotalWorkTimeHelper() {
  return (
    <div className="max-w-[1200px] relative rounded-[8px] shrink-0" data-name="Total work time helper">
      <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[inherit] overflow-clip pb-[24px] pt-[8px] px-[24px] relative rounded-[inherit] size-full">
        <Akkordeon />
        <Row />
      </div>
      <div aria-hidden className="absolute border border-[#e7e6e5] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function QuickFunctions() {
  return (
    <div className="relative shrink-0 w-full" data-name="Quick Functions">
      <div className="content-stretch flex items-start pb-[32px] px-[24px] relative size-full">
        <TotalWorkTimeHelper />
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
            <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[16px] text-center whitespace-nowrap">...</p>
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

function Card() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Helpers />
        <QuickFunctions />
        <Tabs />
      </div>
      <div aria-hidden className="absolute border border-[#e7e6e5] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function CardWithPadding() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[48px] pt-[16px] px-[32px] relative shrink-0 w-[1920px] z-[1]" data-name="Card with Padding">
      <Card />
    </div>
  );
}

export default function OpenDurationHelper() {
  return (
    <div className="bg-white content-stretch flex flex-col isolate items-start relative size-full" data-name="Open Duration Helper">
      <CardWithPadding />
    </div>
  );
}