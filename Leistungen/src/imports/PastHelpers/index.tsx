import svgPaths from "./svg-rgxo7gy7zj";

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

function Helpers() {
  return (
    <div className="h-[40px] relative shrink-0 w-full" data-name="Helpers">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[4px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[32px] items-center min-w-px relative rounded-[8px]" data-name="Text Icon Button">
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
          <Buttons />
        </div>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="bg-white h-[32px] max-h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-end max-h-[inherit] px-[8px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Coop:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[#100c08] text-[14px] text-center text-ellipsis whitespace-nowrap">7:35</p>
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
          <p className="[word-break:break-word] flex-[1_0_0] font-['Coop:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[#696561] text-[14px] text-center text-ellipsis whitespace-nowrap">HH:MM</p>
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
          <p className="[word-break:break-word] flex-[1_0_0] font-['Coop:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[#696561] text-[14px] text-center text-ellipsis whitespace-nowrap">HH:MM</p>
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
      <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[88px]" data-name="Form Field">
        <FormField2 />
      </div>
      <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[88px]" data-name="Form Field">
        <FormField3 />
      </div>
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex gap-[80px] h-[54px] items-center relative shrink-0" data-name="Row">
      <Left />
      <Right />
    </div>
  );
}

function TotalWorkTimeHelper() {
  return (
    <div className="max-w-[640px] relative rounded-[8px] shrink-0" data-name="Total work time helper">
      <div className="content-stretch flex flex-col items-start max-w-[inherit] overflow-clip pb-[24px] pt-[16px] px-[24px] relative rounded-[inherit] size-full">
        <Row />
      </div>
      <div aria-hidden className="absolute border border-[#e7e6e5] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function CurrentContent() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Current Content">
      <TotalWorkTimeHelper />
      <div className="bg-white flex-[1_0_0] h-[16px] min-w-px relative" data-name="Whitespace" />
    </div>
  );
}

function QuickFunctions() {
  return (
    <div className="relative shrink-0 w-full" data-name="Quick Functions">
      <div className="content-stretch flex flex-col items-start pb-[4px] pt-[16px] px-[24px] relative size-full">
        <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Text Icon Button">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[4px] relative size-full">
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
                <p className="leading-[normal]">Arbeitszeit</p>
              </div>
            </div>
          </div>
        </div>
        <CurrentContent />
      </div>
    </div>
  );
}

function Separator() {
  return (
    <div className="content-stretch flex h-[40px] items-center relative shrink-0 w-full" data-name="Separator">
      <div className="bg-[#e7e6e5] h-px relative shrink-0 w-[16px]" data-name="Line" />
      <div className="content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0" data-name="Toolbar Button">
        <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Zuletzt</p>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="dropdown-arrow-down">
          <div className="absolute inset-[32.29%_16.67%]" data-name="Union">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 5.66661">
              <path clipRule="evenodd" d={svgPaths.p3be44af0} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-[#e7e6e5] flex-[1_0_0] h-px min-w-px relative" data-name="Line" />
    </div>
  );
}

function IconButton() {
  return (
    <div className="h-full relative rounded-br-[4px] rounded-tr-[4px] shrink-0 w-[32px]" data-name="Icon Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[4px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="dropdown-arrow-down">
            <div className="absolute inset-[32.29%_16.67%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 5.66661">
                <path clipRule="evenodd" d={svgPaths.p3be44af0} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content4() {
  return (
    <div className="bg-white h-[32px] max-h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
        <div className="content-stretch flex items-center justify-end max-h-[inherit] pl-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[14px] text-ellipsis whitespace-nowrap">Art</p>
          <div className="bg-white h-[4px] relative shrink-0 w-[8px]" data-name="Whitespace" />
          <div className="content-stretch flex items-center justify-center max-h-[16px] min-w-[16px] px-[4px] relative rounded-[2.9px] shrink-0" data-name="Counter Badge">
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[2.9px]">
              <div className="absolute bg-[#04775b] inset-0 rounded-[2.9px]" />
              <div className="absolute bg-[#525252] inset-0 mix-blend-luminosity rounded-[2.9px]" />
            </div>
            <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
              <p className="leading-[normal]">7</p>
            </div>
          </div>
          <IconButton />
        </div>
      </div>
    </div>
  );
}

function FormField5() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[83px]" data-name="FormField">
      <Content4 />
    </div>
  );
}

function FormField4() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0" data-name="Form Field">
      <FormField5 />
    </div>
  );
}

function IconButton1() {
  return (
    <div className="h-full relative rounded-br-[4px] rounded-tr-[4px] shrink-0 w-[32px]" data-name="Icon Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[4px] relative size-full">
          <div className="relative shrink-0 size-[16px]" data-name="magnifying-glass">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path d={svgPaths.p3dfff780} fill="var(--fill-0, #100C08)" id="Vector" />
            </svg>
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <g id="magnifying-glass">
                <g id="Vector">
                  <path d={svgPaths.p13111990} fill="white" />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content5() {
  return (
    <div className="bg-white h-[32px] max-h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
        <div className="content-stretch flex items-center justify-end max-h-[inherit] pl-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[14px] text-ellipsis whitespace-nowrap">Leistung suchen</p>
          <div className="bg-white h-[4px] relative shrink-0 w-[8px]" data-name="Whitespace" />
          <IconButton1 />
        </div>
      </div>
    </div>
  );
}

function FormField7() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[153px]" data-name="FormField">
      <Content5 />
    </div>
  );
}

function FormField6() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0" data-name="Form Field">
      <FormField7 />
    </div>
  );
}

function Title() {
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
      <Title />
      <div className="relative shrink-0 size-[16px]" data-name="plus">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
        </svg>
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
      <Title4 />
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
        <div className="content-stretch flex gap-[8px] items-center justify-end pb-[20px] pt-[4px] px-[24px] relative size-full">
          <button className="content-stretch cursor-pointer flex gap-[8px] h-[32px] items-center justify-center px-[12px] relative rounded-[8px] shrink-0" data-name="Toggle Button">
            <div aria-hidden className="absolute border border-[#cfcbc7] border-solid inset-0 pointer-events-none rounded-[8px]" />
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="star">
              <div className="absolute inset-[18.48%_16.99%_15.78%_16.99%]" data-name="BG">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5639 10.5178">
                  <g id="BG">
                    <path d={svgPaths.p14ffadf0} fill="white" />
                  </g>
                </svg>
              </div>
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.p259dbd80} fill="var(--fill-0, #100C08)" id="FG" />
              </svg>
            </div>
          </button>
          <FormField4 />
          <FormField6 />
          <div className="bg-white flex-[1_0_0] h-[32px] min-w-px relative" data-name="Whitespace" />
          <Suggestion />
          <Suggestion1 />
          <Suggestion2 />
          <Suggestion3 />
          <Suggestion4 />
          <Suggestion5 />
        </div>
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <QuickFunctions />
        <Separator />
        <Suggestions />
      </div>
      <div aria-hidden className="absolute border border-[#e7e6e5] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function QuickFunctions1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Quick Functions">
      <div className="content-stretch flex flex-col items-start pb-[4px] pt-[16px] px-[24px] relative size-full">
        <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Text Icon Button">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[8px] items-center px-[4px] relative size-full">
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
                <p className="leading-[normal]">Arbeitszeit</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Separator1() {
  return (
    <div className="content-stretch flex h-[40px] items-center relative shrink-0 w-full" data-name="Separator">
      <div className="bg-[#e7e6e5] h-px relative shrink-0 w-[16px]" data-name="Line" />
      <div className="content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0" data-name="Toolbar Button">
        <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Zuletzt</p>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="dropdown-arrow-down">
          <div className="absolute inset-[32.29%_16.67%]" data-name="Union">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 5.66661">
              <path clipRule="evenodd" d={svgPaths.p3be44af0} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-[#e7e6e5] flex-[1_0_0] h-px min-w-px relative" data-name="Line" />
    </div>
  );
}

function IconButton2() {
  return (
    <div className="h-full relative rounded-br-[4px] rounded-tr-[4px] shrink-0 w-[32px]" data-name="Icon Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[4px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="dropdown-arrow-down">
            <div className="absolute inset-[32.29%_16.67%]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 5.66661">
                <path clipRule="evenodd" d={svgPaths.p3be44af0} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content6() {
  return (
    <div className="bg-white h-[32px] max-h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
        <div className="content-stretch flex items-center justify-end max-h-[inherit] pl-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[14px] text-ellipsis whitespace-nowrap">Art</p>
          <div className="bg-white h-[4px] relative shrink-0 w-[8px]" data-name="Whitespace" />
          <div className="content-stretch flex items-center justify-center max-h-[16px] min-w-[16px] px-[4px] relative rounded-[2.9px] shrink-0" data-name="Counter Badge">
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[2.9px]">
              <div className="absolute bg-[#04775b] inset-0 rounded-[2.9px]" />
              <div className="absolute bg-[#525252] inset-0 mix-blend-luminosity rounded-[2.9px]" />
            </div>
            <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
              <p className="leading-[normal]">7</p>
            </div>
          </div>
          <IconButton2 />
        </div>
      </div>
    </div>
  );
}

function FormField9() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[83px]" data-name="FormField">
      <Content6 />
    </div>
  );
}

function FormField8() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0" data-name="Form Field">
      <FormField9 />
    </div>
  );
}

function IconButton3() {
  return (
    <div className="h-full relative rounded-br-[4px] rounded-tr-[4px] shrink-0 w-[32px]" data-name="Icon Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[4px] relative size-full">
          <div className="relative shrink-0 size-[16px]" data-name="magnifying-glass">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path d={svgPaths.p3dfff780} fill="var(--fill-0, #100C08)" id="Vector" />
            </svg>
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <g id="magnifying-glass">
                <g id="Vector">
                  <path d={svgPaths.p13111990} fill="white" />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content7() {
  return (
    <div className="bg-white h-[32px] max-h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
        <div className="content-stretch flex items-center justify-end max-h-[inherit] pl-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[14px] text-ellipsis whitespace-nowrap">Leistung suchen</p>
          <div className="bg-white h-[4px] relative shrink-0 w-[8px]" data-name="Whitespace" />
          <IconButton3 />
        </div>
      </div>
    </div>
  );
}

function FormField11() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[153px]" data-name="FormField">
      <Content7 />
    </div>
  );
}

function FormField10() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0" data-name="Form Field">
      <FormField11 />
    </div>
  );
}

function Title5() {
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

function Suggestion6() {
  return (
    <div className="bg-[#b4d8f1] content-stretch flex gap-[16px] h-[44px] items-center max-w-[192px] pl-[24px] pr-[16px] relative rounded-[8px] shrink-0 w-[192px]" data-name="Suggestion">
      <div aria-hidden className="absolute border-[#006d9f] border-l-8 border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Title5 />
      <div className="relative shrink-0 size-[16px]" data-name="plus">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
        </svg>
      </div>
    </div>
  );
}

function Title6() {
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

function Suggestion7() {
  return (
    <div className="bg-[#f0f5c4] content-stretch flex gap-[16px] h-[44px] items-center max-w-[192px] px-[16px] relative rounded-[8px] shrink-0 w-[160px]" data-name="Suggestion">
      <Title6 />
      <div className="relative shrink-0 size-[16px]" data-name="plus">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
        </svg>
      </div>
    </div>
  );
}

function Title7() {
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

function Suggestion8() {
  return (
    <div className="bg-[#bad7ee] content-stretch flex gap-[16px] h-[44px] items-center max-w-[192px] pl-[24px] pr-[16px] relative rounded-[8px] shrink-0 w-[168px]" data-name="Suggestion">
      <div aria-hidden className="absolute border-[#004278] border-l-8 border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Title7 />
      <div className="relative shrink-0 size-[16px]" data-name="plus">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
        </svg>
      </div>
    </div>
  );
}

function Title8() {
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

function Suggestion9() {
  return (
    <div className="bg-[#c4c5ff] content-stretch flex gap-[16px] h-[44px] items-center px-[16px] relative rounded-[8px] shrink-0 w-[177px]" data-name="Suggestion">
      <Title8 />
      <div className="relative shrink-0 size-[16px]" data-name="plus">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
        </svg>
      </div>
    </div>
  );
}

function Title9() {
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

function Suggestion10() {
  return (
    <div className="bg-[#afe9e8] content-stretch flex gap-[16px] h-[44px] items-center px-[16px] relative rounded-[8px] shrink-0 w-[176px]" data-name="Suggestion">
      <Title9 />
      <div className="relative shrink-0 size-[16px]" data-name="plus">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
        </svg>
      </div>
    </div>
  );
}

function Suggestion11() {
  return (
    <div className="bg-white content-stretch flex h-[44px] items-center px-[16px] relative rounded-[8px] shrink-0" data-name="Suggestion">
      <div aria-hidden className="absolute border border-[#b5b1ad] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[16px] text-ellipsis whitespace-nowrap">
        <p className="leading-[normal] overflow-hidden text-ellipsis">Mehr laden</p>
      </div>
    </div>
  );
}

function Suggestions1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Suggestions">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-end pb-[20px] pt-[4px] px-[24px] relative size-full">
          <button className="content-stretch cursor-pointer flex gap-[8px] h-[32px] items-center justify-center px-[12px] relative rounded-[8px] shrink-0" data-name="Toggle Button">
            <div aria-hidden className="absolute border border-[#cfcbc7] border-solid inset-0 pointer-events-none rounded-[8px]" />
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="star">
              <div className="absolute inset-[18.48%_16.99%_15.78%_16.99%]" data-name="BG">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5639 10.5178">
                  <g id="BG">
                    <path d={svgPaths.p14ffadf0} fill="white" />
                  </g>
                </svg>
              </div>
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.p259dbd80} fill="var(--fill-0, #100C08)" id="FG" />
              </svg>
            </div>
          </button>
          <FormField8 />
          <FormField10 />
          <div className="bg-white flex-[1_0_0] h-[32px] min-w-px relative" data-name="Whitespace" />
          <Suggestion6 />
          <Suggestion7 />
          <Suggestion8 />
          <Suggestion9 />
          <Suggestion10 />
          <Suggestion11 />
        </div>
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <QuickFunctions1 />
        <Separator1 />
        <Suggestions1 />
      </div>
      <div aria-hidden className="absolute border border-[#e7e6e5] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

export default function PastHelpers() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start px-[32px] py-[16px] relative size-full" data-name="Past Helpers">
      <Helpers />
      <Card />
      <Card1 />
    </div>
  );
}