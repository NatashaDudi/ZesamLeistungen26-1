import svgPaths from "./svg-eccly1j0cg";

function Padding() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Padding">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[12px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Bemerkung</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Padding1() {
  return (
    <div className="flex-[1_0_0] min-w-[148px] relative" data-name="Padding">
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[12px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Zeitspanne</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MonthHeader() {
  return (
    <div className="relative shrink-0 w-full" data-name="Month Header">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[24px] items-center pb-[2px] pl-[24px] pr-[160px] pt-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[14px] text-ellipsis w-[122px] whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Status</p>
          </div>
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#100c08] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Bezeichnung</p>
          </div>
          <Padding />
          <Padding1 />
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] max-w-[200px] min-w-px not-italic overflow-hidden relative text-[#100c08] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Dauer</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="Header">
      <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black w-full">Planung und Umsetzung</p>
      <MonthHeader />
    </div>
  );
}

function Content() {
  return (
    <div className="bg-[#e7e6e5] content-stretch flex gap-[6px] h-full items-center px-[8px] relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="page-empty">
        <div className="absolute inset-[4.17%_12.5%]" data-name="PDF 3">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 11">
            <path d={svgPaths.p4ed64c0} fill="var(--fill-0, white)" id="PDF 3" />
          </svg>
        </div>
        <div className="absolute inset-[0_8.33%]" data-name="PDF 3 (Stroke)">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 12">
            <path clipRule="evenodd" d={svgPaths.p2d293ef0} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="PDF 3 (Stroke)" />
          </svg>
        </div>
        <div className="absolute inset-[8.33%_16.67%_62.5%_56.25%]" data-name="PDF 2 (Stroke)">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.25 3.5">
            <path clipRule="evenodd" d={svgPaths.p1a0e4700} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="PDF 2 (Stroke)" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Entwurf</p>
    </div>
  );
}

function Tag() {
  return (
    <div className="content-stretch flex h-[24px] items-center overflow-clip relative rounded-[12px] shrink-0" data-name="Tag">
      <Content />
    </div>
  );
}

function State() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[122px]" data-name="State">
      <Tag />
    </div>
  );
}

function Duration() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center max-w-[200px] min-w-px relative" data-name="Duration">
      <div className="bg-white content-stretch flex gap-[8px] h-[36px] items-center justify-end max-h-[40px] px-[8px] relative rounded-[4px] shrink-0 w-[80px]" data-name="Form Field">
        <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-end leading-[0] min-w-px not-italic overflow-hidden relative text-[#696561] text-[14px] text-ellipsis text-right whitespace-nowrap">
          <p className="leading-[1.4] overflow-hidden text-ellipsis">HH:MM</p>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[18px] text-ellipsis whitespace-nowrap">
        <p className="leading-[1.4] overflow-hidden text-ellipsis">h</p>
      </div>
    </div>
  );
}

function Entry() {
  return (
    <div className="bg-white h-[56px] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="Entry">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[24px] items-center px-[24px] relative size-full">
          <State />
          <div className="bg-white flex-[1_0_0] h-[36px] max-h-[40px] min-w-px relative rounded-[4px]" data-name="Form Field">
            <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
            <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end max-h-[inherit] pl-[8px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] h-[20px] justify-end leading-[0] min-w-px not-italic overflow-hidden relative text-[#100c08] text-[14px] text-ellipsis whitespace-nowrap">
                  <p className="leading-[1.4] overflow-hidden text-ellipsis">Code Review</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] h-[32px] min-w-px relative rounded-[4px]" data-name="Toolbar Button">
            <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex gap-[8px] items-center px-[16px] relative size-full">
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
          </div>
          <div className="flex-[1_0_0] h-[32px] max-w-[200px] min-w-[148px] relative rounded-[4px]" data-name="Toolbar Button">
            <div className="flex flex-row items-center max-w-[inherit] min-w-[inherit] overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex gap-[8px] items-center max-w-[inherit] min-w-[inherit] px-[16px] relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                    <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
                  </svg>
                </div>
                <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Start/Stopp</p>
              </div>
            </div>
          </div>
          <Duration />
          <div className="absolute bg-[#006d9f] h-[56px] left-0 top-0 w-[8px]" data-name="Color" />
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Button Group">
            <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[24px]" data-name="Icon Button">
              <div aria-hidden className="absolute border border-[#b5b1ad] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <div className="overflow-clip relative shrink-0 size-[12px]" data-name="Type=Copy">
                <div className="absolute inset-[0_8.34%_0_8.33%]" data-name="BG">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99951 12">
                    <path d={svgPaths.p13cc5ee0} fill="var(--fill-0, white)" id="BG" />
                  </svg>
                </div>
                <div className="absolute inset-[0_8.33%]" data-name="FR">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99973 12">
                    <path clipRule="evenodd" d={svgPaths.p2757d280} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="FR" />
                  </svg>
                </div>
              </div>
            </div>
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
            <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[24px]" data-name="Icon Button">
              <div aria-hidden className="absolute border border-[#b5b1ad] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <div className="relative shrink-0 size-[12px]" data-name="Size=24px">
                <div className="-translate-y-1/2 absolute aspect-[23.999969482421875/24] left-[4.17%] right-[4.17%] top-1/2" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
                    <path clipRule="evenodd" d={svgPaths.p28a0cf00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[24px]" data-name="Icon Button">
              <div aria-hidden className="absolute border border-[#b5b1ad] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <div className="relative shrink-0 size-[12px]" data-name="Alignment=Vertical">
                <div className="absolute inset-[0_37.5%]" data-name="More">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 12">
                    <path clipRule="evenodd" d={svgPaths.pc893000} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="More" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border-[#e7e6e5] border-b border-solid inset-[0_0_-0.5px_0] pointer-events-none rounded-tl-[8px] rounded-tr-[8px]" />
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex gap-[6px] h-full items-center px-[8px] relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="checkmark">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0001 12.0001">
          <path clipRule="evenodd" d={svgPaths.p1ba93200} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Check" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1a1a] text-[14px] whitespace-nowrap">Vollständig</p>
    </div>
  );
}

function Tag1() {
  return (
    <div className="bg-[#7bd780] content-stretch flex h-[24px] items-center overflow-clip relative rounded-[12px] shrink-0" data-name="Tag">
      <Content1 />
    </div>
  );
}

function State1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[122px]" data-name="State">
      <Tag1 />
    </div>
  );
}

function Duration1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center max-w-[200px] min-w-px relative" data-name="Duration">
      <div className="bg-white content-stretch flex h-[36px] items-center justify-end max-h-[40px] px-[8px] relative rounded-[4px] shrink-0 w-[80px]" data-name="Form Field">
        <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] h-[20px] justify-end leading-[0] min-w-px not-italic overflow-hidden relative text-[#100c08] text-[14px] text-ellipsis text-right whitespace-nowrap">
          <p className="leading-[1.4] overflow-hidden text-ellipsis">3:30</p>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[18px] text-ellipsis whitespace-nowrap">
        <p className="leading-[1.4] overflow-hidden text-ellipsis">h</p>
      </div>
    </div>
  );
}

function Entry1() {
  return (
    <div className="bg-white h-[56px] relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full" data-name="Entry">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[24px] items-center px-[24px] relative size-full">
          <State1 />
          <div className="bg-white flex-[1_0_0] h-[36px] max-h-[40px] min-w-px relative rounded-[4px]" data-name="Form Field">
            <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
            <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end max-h-[inherit] pl-[8px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] h-[20px] justify-end leading-[0] min-w-px not-italic overflow-hidden relative text-[#100c08] text-[14px] text-ellipsis whitespace-nowrap">
                  <p className="leading-[1.4] overflow-hidden text-ellipsis">Startseite implementieren</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] h-[32px] min-w-px relative rounded-[4px]" data-name="Toolbar Button">
            <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex gap-[8px] items-center px-[16px] relative size-full">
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
          </div>
          <div className="flex-[1_0_0] h-[32px] max-w-[200px] min-w-[148px] relative rounded-[4px]" data-name="Toolbar Button">
            <div className="flex flex-row items-center max-w-[inherit] min-w-[inherit] overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex gap-[8px] items-center max-w-[inherit] min-w-[inherit] px-[16px] relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                    <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
                  </svg>
                </div>
                <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Start/Stopp</p>
              </div>
            </div>
          </div>
          <Duration1 />
          <div className="absolute bg-[#006d9f] h-[56px] left-0 top-0 w-[8px]" data-name="Color" />
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Button Group">
            <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[24px]" data-name="Icon Button">
              <div aria-hidden className="absolute border border-[#b5b1ad] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <div className="overflow-clip relative shrink-0 size-[12px]" data-name="Type=Copy">
                <div className="absolute inset-[0_8.34%_0_8.33%]" data-name="BG">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99951 12">
                    <path d={svgPaths.p13cc5ee0} fill="var(--fill-0, white)" id="BG" />
                  </svg>
                </div>
                <div className="absolute inset-[0_8.33%]" data-name="FR">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99973 12">
                    <path clipRule="evenodd" d={svgPaths.p2757d280} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="FR" />
                  </svg>
                </div>
              </div>
            </div>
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
            <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[24px]" data-name="Icon Button">
              <div aria-hidden className="absolute border border-[#b5b1ad] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <div className="relative shrink-0 size-[12px]" data-name="Size=24px">
                <div className="-translate-y-1/2 absolute aspect-[23.999969482421875/24] left-[4.17%] right-[4.17%] top-1/2" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
                    <path clipRule="evenodd" d={svgPaths.p28a0cf00} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[24px]" data-name="Icon Button">
              <div aria-hidden className="absolute border border-[#b5b1ad] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <div className="relative shrink-0 size-[12px]" data-name="Alignment=Vertical">
                <div className="absolute inset-[0_37.5%]" data-name="More">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 12">
                    <path clipRule="evenodd" d={svgPaths.pc893000} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="More" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border-[#e7e6e5] border-b border-solid border-t inset-[-0.5px_0] pointer-events-none rounded-bl-[8px] rounded-br-[8px]" />
    </div>
  );
}

function Card() {
  return (
    <div className="content-stretch drop-shadow-[0px_10px_16px_rgba(82,82,82,0.15)] flex flex-col items-start relative shrink-0 w-full" data-name="Card">
      <Entry />
      <Entry1 />
    </div>
  );
}

function MonthHeader1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Month Header">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[24px] items-center pl-[16px] pr-[24px] pt-[2px] relative size-full">
          <div className="content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0" data-name="Toolbar Button">
            <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
              </svg>
            </div>
            <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Leistung</p>
          </div>
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#100c08] text-[12px] text-ellipsis text-right whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden text-ellipsis">GenBank - ProjHel - PROJ-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardWithText() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start pb-[4px] pt-[16px] relative shrink-0 w-[916px] z-[2]" data-name="Card with Text">
      <Header />
      <Card />
      <MonthHeader1 />
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex flex-col items-start justify-end relative shrink-0 w-full" data-name="Row">
      <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black w-full">Betrieb Agenta</p>
    </div>
  );
}

function Padding2() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Padding">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[12px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#696561] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Bemerkung</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Padding3() {
  return (
    <div className="flex-[1_0_0] min-w-[148px] relative" data-name="Padding">
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[12px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#696561] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Zeitspanne</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MonthHeader2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Month Header">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[24px] items-center pb-[2px] pl-[24px] pr-[72px] pt-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#696561] text-[14px] text-ellipsis w-[48px] whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Status</p>
          </div>
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#696561] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Bezeichnung</p>
          </div>
          <Padding2 />
          <Padding3 />
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] max-w-[200px] min-w-px not-italic overflow-hidden relative text-[#696561] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Dauer</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="Header">
      <Row />
      <MonthHeader2 />
    </div>
  );
}

function Content2() {
  return (
    <div className="bg-[#e7e6e5] content-stretch flex h-full items-center px-[8px] relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="page-empty">
        <div className="absolute inset-[4.17%_12.5%]" data-name="PDF 3">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 11">
            <path d={svgPaths.p4ed64c0} fill="var(--fill-0, white)" id="PDF 3" />
          </svg>
        </div>
        <div className="absolute inset-[0_8.33%]" data-name="PDF 3 (Stroke)">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 12">
            <path clipRule="evenodd" d={svgPaths.p2d293ef0} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="PDF 3 (Stroke)" />
          </svg>
        </div>
        <div className="absolute inset-[8.33%_16.67%_62.5%_56.25%]" data-name="PDF 2 (Stroke)">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.25 3.5">
            <path clipRule="evenodd" d={svgPaths.p1a0e4700} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="PDF 2 (Stroke)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Tag2() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[24px]" data-name="Tag">
      <Content2 />
    </div>
  );
}

function State2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[48px]" data-name="State">
      <Tag2 />
    </div>
  );
}

function Duration2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center max-w-[200px] min-w-px relative" data-name="Duration">
      <div className="bg-white content-stretch flex gap-[8px] h-[36px] items-center justify-end max-h-[40px] px-[8px] relative rounded-[4px] shrink-0 w-[80px]" data-name="Form Field">
        <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-end leading-[0] min-w-px not-italic overflow-hidden relative text-[#696561] text-[14px] text-ellipsis text-right whitespace-nowrap">
          <p className="leading-[1.4] overflow-hidden text-ellipsis">HH:MM</p>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[18px] text-ellipsis whitespace-nowrap">
        <p className="leading-[1.4] overflow-hidden text-ellipsis">h</p>
      </div>
    </div>
  );
}

function Entry2() {
  return (
    <div className="bg-white h-[56px] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="Entry">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[24px] items-center px-[24px] relative size-full">
          <State2 />
          <div className="bg-white flex-[1_0_0] h-[36px] max-h-[40px] min-w-px relative rounded-[4px]" data-name="Form Field">
            <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
            <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end max-h-[inherit] px-[8px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] h-[20px] justify-end leading-[0] min-w-px not-italic overflow-hidden relative text-[#100c08] text-[14px] text-ellipsis whitespace-nowrap">
                  <p className="leading-[1.4] overflow-hidden text-ellipsis">Code Review</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] h-[32px] min-w-px relative rounded-[4px]" data-name="Toolbar Button">
            <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex gap-[8px] items-center px-[16px] relative size-full">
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
          </div>
          <div className="flex-[1_0_0] h-[32px] max-w-[200px] min-w-[148px] relative rounded-[4px]" data-name="Toolbar Button">
            <div className="flex flex-row items-center max-w-[inherit] min-w-[inherit] overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex gap-[8px] items-center max-w-[inherit] min-w-[inherit] px-[16px] relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                    <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
                  </svg>
                </div>
                <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Start/Stopp</p>
              </div>
            </div>
          </div>
          <Duration2 />
          <div className="absolute bg-[#c4c5ff] h-[56px] left-0 top-0 w-[8px]" data-name="Color" />
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Button Group">
            <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[24px]" data-name="Icon Button">
              <div aria-hidden className="absolute border border-[#b5b1ad] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <div className="relative shrink-0 size-[12px]" data-name="Alignment=Vertical">
                <div className="absolute inset-[0_37.5%]" data-name="More">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 12">
                    <path clipRule="evenodd" d={svgPaths.pc893000} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="More" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border-[#e7e6e5] border-b border-solid inset-[0_0_-0.5px_0] pointer-events-none rounded-tl-[8px] rounded-tr-[8px]" />
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex h-full items-center px-[8px] relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="checkmark">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0001 12.0001">
          <path clipRule="evenodd" d={svgPaths.p1ba93200} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Check" />
        </svg>
      </div>
    </div>
  );
}

function Tag3() {
  return (
    <div className="bg-[#7bd780] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[24px]" data-name="Tag">
      <Content3 />
    </div>
  );
}

function State3() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[48px]" data-name="State">
      <Tag3 />
    </div>
  );
}

function Duration3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center max-w-[200px] min-w-px relative" data-name="Duration">
      <div className="bg-white content-stretch flex h-[36px] items-center justify-end max-h-[40px] px-[8px] relative rounded-[4px] shrink-0 w-[80px]" data-name="Form Field">
        <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] h-[20px] justify-end leading-[0] min-w-px not-italic overflow-hidden relative text-[#100c08] text-[14px] text-ellipsis text-right whitespace-nowrap">
          <p className="leading-[1.4] overflow-hidden text-ellipsis">3:30</p>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#100c08] text-[18px] text-ellipsis whitespace-nowrap">
        <p className="leading-[1.4] overflow-hidden text-ellipsis">h</p>
      </div>
    </div>
  );
}

function Entry3() {
  return (
    <div className="bg-white h-[56px] relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full" data-name="Entry">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[24px] items-center px-[24px] relative size-full">
          <State3 />
          <div className="bg-white flex-[1_0_0] h-[36px] max-h-[40px] min-w-px relative rounded-[4px]" data-name="Form Field">
            <div aria-hidden className="absolute border-[#b5b1ad] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
            <div className="flex flex-row items-center justify-end max-h-[inherit] size-full">
              <div className="content-stretch flex items-center justify-end max-h-[inherit] px-[8px] relative size-full">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] h-[20px] justify-end leading-[0] min-w-px not-italic overflow-hidden relative text-[#100c08] text-[14px] text-ellipsis whitespace-nowrap">
                  <p className="leading-[1.4] overflow-hidden text-ellipsis">Startseite implementieren</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-[1_0_0] h-[32px] min-w-px relative rounded-[4px]" data-name="Toolbar Button">
            <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex gap-[8px] items-center px-[16px] relative size-full">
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
          </div>
          <div className="flex-[1_0_0] h-[32px] max-w-[200px] min-w-[148px] relative rounded-[4px]" data-name="Toolbar Button">
            <div className="flex flex-row items-center max-w-[inherit] min-w-[inherit] overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex gap-[8px] items-center max-w-[inherit] min-w-[inherit] px-[16px] relative size-full">
                <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                    <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
                  </svg>
                </div>
                <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Start/Stopp</p>
              </div>
            </div>
          </div>
          <Duration3 />
          <div className="absolute bg-[#c4c5ff] h-[56px] left-0 top-0 w-[8px]" data-name="Color" />
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Button Group">
            <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[24px]" data-name="Icon Button">
              <div aria-hidden className="absolute border border-[#b5b1ad] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <div className="relative shrink-0 size-[12px]" data-name="Alignment=Vertical">
                <div className="absolute inset-[0_37.5%]" data-name="More">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 12">
                    <path clipRule="evenodd" d={svgPaths.pc893000} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="More" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border-[#e7e6e5] border-b border-solid border-t inset-[-0.5px_0] pointer-events-none rounded-bl-[8px] rounded-br-[8px]" />
    </div>
  );
}

function Card1() {
  return (
    <div className="content-stretch drop-shadow-[0px_10px_16px_rgba(82,82,82,0.15)] flex flex-col items-start relative shrink-0 w-full" data-name="Card">
      <Entry2 />
      <Entry3 />
    </div>
  );
}

function MonthHeader3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Month Header">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[24px] items-center pl-[16px] pr-[24px] pt-[2px] relative size-full">
          <div className="content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0" data-name="Toolbar Button">
            <div className="relative shrink-0 size-[16px]" data-name="Type=24px">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path clipRule="evenodd" d={svgPaths.p33d99800} fill="var(--fill-0, #100C08)" fillRule="evenodd" id="Union" />
              </svg>
            </div>
            <p className="[word-break:break-word] font-['Coop:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[14px] whitespace-nowrap">Leistung</p>
          </div>
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Coop:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#100c08] text-[12px] text-ellipsis text-right whitespace-nowrap">
            <p className="leading-[normal] overflow-hidden text-ellipsis">Bank Agenta - OPS-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardWithText1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px pb-[4px] pt-[16px] relative z-[1]" data-name="Card with Text">
      <Header1 />
      <Card1 />
      <MonthHeader3 />
    </div>
  );
}

function Entries() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Entries">
      <div className="content-start flex flex-wrap gap-[24px] isolate items-start pb-[16px] pt-[8px] px-[32px] relative size-full">
        <CardWithText />
        <CardWithText1 />
      </div>
    </div>
  );
}

export default function Categories() {
  return (
    <div className="bg-white content-stretch flex flex-col isolate items-start relative size-full" data-name="Categories">
      <Entries />
    </div>
  );
}