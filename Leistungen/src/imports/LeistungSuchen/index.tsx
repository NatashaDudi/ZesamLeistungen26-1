import svgPaths from "./svg-jvk7k9w3oe";

function Name() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="name">
      <p className="[word-break:break-word] font-['Coop:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[16px] whitespace-nowrap">Leistung suchen</p>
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

function DialogHeader() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[8px] pt-[12px] relative shrink-0 w-full" data-name="Dialog Header">
      <div aria-hidden className="absolute border-[#e7e6e5] border-b border-solid inset-0 pointer-events-none" />
      <Header />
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

function Autocomplete() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Autocomplete">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-[#04775b] inset-0" />
        <div className="absolute bg-[#f2f2f2] inset-0 mix-blend-hard-light" />
      </div>
      <p className="[word-break:break-word] font-['Coop:Italic',sans-serif] leading-[1.4] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[14px] text-ellipsis whitespace-nowrap">PROJ XYZ</p>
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
        <div className="content-stretch flex gap-[8px] items-center max-h-[inherit] pl-[8px] relative size-full">
          <Chip />
          <Autocomplete />
          <div className="bg-white flex-[1_0_0] h-[16px] min-w-px relative" data-name="Whitespace" />
          <IconButton1 />
        </div>
      </div>
    </div>
  );
}

function FormField4() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="FormField">
      <Content1 />
    </div>
  );
}

function FormField3() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-full" data-name="Form Field">
      <FormField4 />
    </div>
  );
}

function FormField2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative rounded-[4px]" data-name="Form Field">
      <FormField3 />
    </div>
  );
}

function Date() {
  return (
    <div className="relative shrink-0 w-full" data-name="Date">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[24px] relative size-full">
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
        </div>
      </div>
    </div>
  );
}

function Title() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] gap-px items-start justify-center leading-[0] min-w-px not-italic relative text-[#100c08] whitespace-nowrap" data-name="Title">
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[12px] text-ellipsis w-full">
        <p className="leading-[normal] overflow-hidden text-ellipsis">GenBank - ProjHel - PROJ-1234</p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[16px] text-ellipsis w-full">
        <p className="leading-[normal] overflow-hidden text-ellipsis">Planung und Umsetzung</p>
      </div>
    </div>
  );
}

function ListElement() {
  return (
    <div className="h-[56px] relative shrink-0 w-full" data-name="List Element">
      <div aria-hidden className="absolute border-[#e7e6e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <Title />
          <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[24px]" data-name="Icon Button">
            <div aria-hidden className="absolute border border-[#b5b1ad] border-solid inset-0 pointer-events-none rounded-[8px]" />
            <div className="overflow-clip relative shrink-0 size-[12px]" data-name="Type=Outline">
              <div className="absolute inset-[18.48%_16.99%_15.78%_16.99%]" data-name="BG">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.92293 7.88832">
                  <g id="BG">
                    <path d={svgPaths.p458da00} fill="white" />
                  </g>
                </svg>
              </div>
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                <path d={svgPaths.p3d769600} fill="var(--fill-0, #100C08)" id="FG" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Title1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] gap-px items-start justify-center leading-[0] min-w-px not-italic relative text-[#100c08] whitespace-nowrap" data-name="Title">
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[12px] text-ellipsis w-full">
        <p className="leading-[normal] overflow-hidden text-ellipsis">GenBank - ProjHel - PROJ-1234</p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[16px] text-ellipsis w-full">
        <p className="leading-[normal] overflow-hidden text-ellipsis">Planung und Umsetzung</p>
      </div>
    </div>
  );
}

function ListElement1() {
  return (
    <div className="h-[56px] relative shrink-0 w-full" data-name="List Element">
      <div aria-hidden className="absolute border-[#e7e6e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <Title1 />
          <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[24px]" data-name="Icon Button">
            <div aria-hidden className="absolute border border-[#b5b1ad] border-solid inset-0 pointer-events-none rounded-[8px]" />
            <div className="overflow-clip relative shrink-0 size-[12px]" data-name="Type=Filled">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                <path d={svgPaths.pf368a00} fill="var(--fill-0, #100C08)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Date1() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0 w-full" data-name="Date">
      <div aria-hidden className="absolute border-[#e7e6e5] border-solid border-t inset-0 pointer-events-none" />
      <ListElement />
      <ListElement1 />
    </div>
  );
}

function UpperPart() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative w-full z-[1]" data-name="Upper Part">
      <DialogHeader />
      <Date />
      <Date1 />
    </div>
  );
}

export default function LeistungSuchen() {
  return (
    <div className="bg-white relative rounded-[20px] size-full" data-name="Leistung suchen">
      <div className="content-stretch flex flex-col isolate items-start min-h-[inherit] overflow-clip relative rounded-[inherit] size-full">
        <UpperPart />
      </div>
      <div aria-hidden className="absolute border border-[#cfcbc7] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[12px_12px_40px_0px_rgba(110,110,110,0.4)]" />
    </div>
  );
}