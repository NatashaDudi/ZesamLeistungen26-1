import svgPaths from "./svg-24clkbdvo6";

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
    <div className="bg-white h-[40px] max-w-[640px] relative rounded-[8px] shrink-0 w-[640px]" data-name="Total work time helper">
      <div className="flex flex-col justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] px-[16px] py-[24px] relative size-full">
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
      <div className="content-stretch flex gap-[16px] items-start pb-[4px] pt-[24px] px-[24px] relative size-full">
        <TotalWorkTimeHelper />
        <div className="bg-white flex-[1_0_0] h-[16px] min-w-px relative" data-name="Whitespace" />
        <Buttons />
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

function Content() {
  return (
    <div className="bg-white h-[32px] max-h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
        <div className="content-stretch flex items-center justify-end max-h-[inherit] pl-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Coop:Bold',sans-serif] leading-[normal] not-italic overflow-hidden relative shrink-0 text-[#696561] text-[14px] text-ellipsis whitespace-nowrap">Art</p>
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

function FormField1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[85px]" data-name="FormField">
      <Content />
    </div>
  );
}

function FormField() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0" data-name="Form Field">
      <FormField1 />
    </div>
  );
}

function Chip() {
  return (
    <div className="bg-[#efeeed] content-stretch flex h-[24px] items-center pl-[12px] relative rounded-[4px] shrink-0" data-name="Chip">
      <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Teamarco</p>
      <div className="h-full relative shrink-0 w-[32px]" data-name="Icon Button Container">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center p-[8px] relative size-full">
            <div className="content-stretch flex items-center justify-center px-[12px] py-[4px] relative shrink-0 size-[24px]" data-name="Icon Button">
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
      <div className="h-full relative shrink-0" data-name="Splitbutton Separator">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center py-[4px] relative size-full">
            <div className="bg-[#b5b1ad] h-full relative shrink-0 w-px" data-name="Line" />
          </div>
        </div>
      </div>
      <div className="h-full relative shrink-0 w-[32px]" data-name="Icon Button Container">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center p-[8px] relative size-full">
            <div className="content-stretch flex items-center justify-center px-[12px] py-[4px] relative shrink-0 size-[24px]" data-name="Icon Button">
              <div className="relative shrink-0 size-[16px]" data-name="Size=16px - in Components">
                <div className="absolute inset-[18.75%]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                    <path clipRule="evenodd" d={svgPaths.p1d4d25f0} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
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

function Content1() {
  return (
    <div className="bg-white h-[32px] max-h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center max-h-[inherit] size-full">
        <div className="content-stretch flex gap-[32px] items-center max-h-[inherit] pl-[8px] relative size-full">
          <Chip />
          <IconButton1 />
        </div>
      </div>
    </div>
  );
}

function FormField4() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[211px]" data-name="FormField">
      <Content1 />
    </div>
  );
}

function FormField3() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0" data-name="Form Field">
      <FormField4 />
    </div>
  );
}

function FormField2() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0" data-name="Form Field">
      <FormField3 />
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
        <div className="content-stretch flex gap-[8px] items-center justify-end pb-[24px] pt-[4px] px-[24px] relative size-full">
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
          <FormField />
          <FormField2 />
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

export default function TodayHelpers() {
  return (
    <div className="content-stretch flex flex-col items-start px-[32px] py-[16px] relative size-full" data-name="Today Helpers">
      <Card />
    </div>
  );
}