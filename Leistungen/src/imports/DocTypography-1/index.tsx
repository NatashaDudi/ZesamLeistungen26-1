export default function DocTypography({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[48px] items-start relative w-[2248px]"} data-name=".doc Typography">
      <div className="bg-white relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-full" data-name=".Doc Header">
        <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start justify-center px-[56px] py-[40px] relative size-full">
            <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="Title">
              <p className="[word-break:break-word] font-['Coop:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#100c08] text-[44px] w-full">Typography</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white h-[454px] overflow-clip relative rounded-[2px] shrink-0 w-full" data-name="Heading">
        <div className="[word-break:break-word] absolute contents font-['Coop:Regular',sans-serif] leading-[normal] left-[104px] not-italic text-[#100c08] text-[14px] top-[112px] whitespace-nowrap">
          <p className="absolute left-[104px] top-[112px]">Name</p>
          <p className="absolute left-[357px] top-[112px]">Font</p>
          <p className="absolute left-[600px] top-[112px]">Weight</p>
          <p className="absolute left-[861px] top-[112px]">Size</p>
          <p className="absolute left-[1091px] top-[112px]">Line Height</p>
        </div>
        <div className="absolute h-0 left-[104px] top-[156px] w-[1202px]">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1202 1">
              <line id="Line 1" stroke="var(--stroke-0, #100C08)" x2="1202" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <div className="[word-break:break-word] absolute contents leading-[normal] left-[104px] not-italic text-[#100c08] top-[182.5px] whitespace-nowrap" data-name="pageheader">
          <p className="absolute font-['Coop:Bold',sans-serif] left-[104px] text-[16px] top-[183.5px]">H1 - Pageheading</p>
          <p className="absolute font-['Coop:Regular',sans-serif] left-[357px] text-[14px] top-[182.5px]">Coop</p>
          <p className="absolute font-['Coop:Regular',sans-serif] left-[600px] text-[14px] top-[182.5px]">Bold</p>
          <p className="absolute font-['Coop:Regular',sans-serif] left-[861px] text-[14px] top-[182.5px]">16 pt</p>
          <p className="absolute font-['Coop:Regular',sans-serif] left-[1091px] text-[14px] top-[182.5px]">Auto</p>
        </div>
        <div className="[word-break:break-word] absolute contents font-['Coop:Regular',sans-serif] leading-[normal] left-[104px] not-italic text-[#100c08] top-[272px] whitespace-nowrap" data-name="18pt h1">
          <p className="absolute left-[104px] text-[22px] top-[272px]">H2 - xl</p>
          <p className="absolute left-[357px] text-[14px] top-[274px]">Coop</p>
          <p className="absolute left-[600px] text-[14px] top-[274px]">Regular</p>
          <p className="absolute left-[861px] text-[14px] top-[274px]">22pt</p>
          <p className="absolute left-[1091px] text-[14px] top-[274px]">Auto</p>
        </div>
        <div className="[word-break:break-word] absolute contents leading-[normal] left-[104px] not-italic text-[#100c08] text-[14px] top-[232px] whitespace-nowrap" data-name="h1">
          <p className="absolute font-['Coop:Bold',sans-serif] left-[104px] top-[232px]">H2 - Default, Multi-Header</p>
          <p className="absolute font-['Coop:Regular',sans-serif] left-[357px] top-[232px]">Coop</p>
          <p className="absolute font-['Coop:Regular',sans-serif] left-[600px] top-[232px]">Bold</p>
          <p className="absolute font-['Coop:Regular',sans-serif] left-[861px] top-[232px]">14pt</p>
          <p className="absolute font-['Coop:Regular',sans-serif] left-[1091px] top-[232px]">Auto</p>
        </div>
        <div className="[word-break:break-word] absolute font-['Coop:Regular',sans-serif] leading-[0] left-[1379px] not-italic text-[#100c08] text-[0px] top-[calc(50%-159px)] w-[752px]">
          <p className="leading-[normal] mb-0 text-[22px] whitespace-pre-wrap">Headings</p>
          <p className="leading-[normal] mb-0 text-[14px] whitespace-pre-wrap">​</p>
          <p className="leading-[normal] mb-0 text-[14px] whitespace-pre-wrap">Überschriften (Headings) strukturieren den Inhalt und schaffen eine visuelle Hierarchie. Sie helfen den Benutzer:innen, sich im Inhalt zu orientieren und sorgen für ein intensiveres Leseerlebnis.</p>
          <p className="leading-[normal] mb-0 text-[14px] whitespace-pre-wrap">​</p>
          <p className="font-['Coop:Bold',sans-serif] leading-[normal] mb-0 text-[14px] whitespace-pre-wrap">Best Practices:</p>
          <ul className="list-disc">
            <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
              <span className="leading-[normal] text-[14px]">Headings fassen den nachfolgenden Text klar und prägnant zusammen.</span>
            </li>
            <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
              <span className="leading-[normal] text-[14px]">Das Pageheading sollte nur für den Seitentitel verwendet werden. Für andere Überschriften die anderen Varianten verwenden.</span>
            </li>
            <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
              <span className="leading-[normal] text-[14px]">Verwende maximal drei Überschriften-Ebenen auf einer Seite. Mehr Überschriften-Ebenen sind für die Benutzer:innen verwirrend.</span>
            </li>
            <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
              <span className="leading-[normal] text-[14px]">Verwende nur die verfügbaren Überschriften (siehe Tabelle).</span>
            </li>
            <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
              <span className="leading-[normal] text-[14px]">Vermeide die Verwendung von ALL CAPS.</span>
            </li>
            <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
              <span className="leading-[normal] text-[14px]">Headings nicht unterstreichen.</span>
            </li>
            <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
              <span className="leading-[normal] text-[14px]">Überschriften sind linksbündig (left-aligned) ausgerichtet.</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="bg-white h-[450px] overflow-clip relative rounded-[2px] shrink-0 w-full" data-name="Body">
        <div className="[word-break:break-word] absolute contents font-['Coop:Regular',sans-serif] leading-[normal] left-[104px] not-italic text-[#100c08] text-[14px] top-[112px] whitespace-nowrap">
          <p className="absolute left-[104px] top-[112px]">Name</p>
          <p className="absolute left-[357px] top-[112px]">Font</p>
          <p className="absolute left-[600px] top-[112px]">Weight</p>
          <p className="absolute left-[861px] top-[112px]">Size</p>
          <p className="absolute left-[1091px] top-[112px]">Line Height</p>
        </div>
        <div className="absolute h-0 left-[104px] top-[156px] w-[1202px]">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1202 1">
              <line id="Line 1" stroke="var(--stroke-0, #100C08)" x2="1202" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <div className="[word-break:break-word] absolute contents font-['Coop:Regular',sans-serif] leading-[normal] left-[104px] not-italic text-[#100c08] text-[14px] top-[178px] whitespace-nowrap" data-name="h1">
          <p className="absolute left-[104px] top-[178px]">Body</p>
          <p className="absolute left-[357px] top-[180px]">Coop</p>
          <p className="absolute left-[600px] top-[180px]">Regular</p>
          <p className="absolute left-[861px] top-[180px]">14pt</p>
          <p className="absolute left-[1091px] top-[180px]">140%</p>
        </div>
        <div className="[word-break:break-word] absolute contents leading-[normal] left-[104px] not-italic text-[#100c08] text-[14px] top-[224px] whitespace-nowrap" data-name="h1">
          <p className="absolute font-['Coop:Bold',sans-serif] left-[104px] top-[224px]">Body (bold)</p>
          <p className="absolute font-['Coop:Regular',sans-serif] left-[357px] top-[226px]">Coop</p>
          <p className="absolute font-['Coop:Regular',sans-serif] left-[600px] top-[226px]">Bold</p>
          <p className="absolute font-['Coop:Regular',sans-serif] left-[861px] top-[226px]">14pt</p>
          <p className="absolute font-['Coop:Regular',sans-serif] left-[1091px] top-[226px]">140%</p>
        </div>
        <div className="[word-break:break-word] absolute contents font-['Coop:Regular',sans-serif] leading-[normal] left-[104px] not-italic text-[#100c08] top-[270px] whitespace-nowrap" data-name="h1">
          <p className="absolute left-[104px] text-[12px] top-[270px]">Body (small)</p>
          <p className="absolute left-[357px] text-[14px] top-[270px]">Coop</p>
          <p className="absolute left-[600px] text-[14px] top-[270px]">Regular</p>
          <p className="absolute left-[861px] text-[14px] top-[270px]">12pt</p>
          <p className="absolute left-[1091px] text-[14px] top-[270px]">140%</p>
        </div>
        <div className="[word-break:break-word] absolute contents font-['Coop:Regular',sans-serif] leading-[normal] left-[104px] not-italic text-[#100c08] top-[314px] whitespace-nowrap" data-name="h1">
          <p className="absolute left-[104px] text-[10px] top-[calc(50%+94px)]">Body (Extra small)</p>
          <p className="absolute left-[357px] text-[14px] top-[314px]">Coop</p>
          <p className="absolute left-[600px] text-[14px] top-[314px]">Regular</p>
          <p className="absolute left-[861px] text-[14px] top-[314px]">10pt</p>
          <p className="absolute left-[1091px] text-[14px] top-[314px]">Auto</p>
        </div>
        <div className="[word-break:break-word] absolute font-['Coop:Regular',sans-serif] leading-[0] left-[1376px] not-italic text-[#100c08] text-[14px] top-[calc(50%-100px)] w-[752px]">
          <p className="leading-[normal] mb-0">Die Standard-Textgrösse entspricht einer Grösse von 14px. Diese Grösse wird für alle Lauftexte eingesetzt und kann links, rechts oder zentriert ausgerichtet werden.</p>
          <p className="leading-[normal] mb-0">Die kleinere der beiden Textgrösse entspricht einem Schriftgrad von 12px. Diese Grösse wird für kleinere, kürzere Texte wie z.B. Labels oder Assistive Texts eingesetzt. Diese Texte können linksbündig, rechtsbündig oder zentriert ausgerichtet werden.</p>
          <p className="leading-[normal]">Die Standardfarbe für Text ist Grey 1. Um eine visuelle Hierarchie von Textelementen herzustellen können sowohl weitere Graustufen, als auch Status-Farben verwendet werden. Hier ist der Konstrast zum Hintergrund zu beachten; im Fall von Graustufen, sollte keine Stufe heller als Grey 4 verwendet werden. Signalfarben haben bestimmte Textfarben, um Leserlichkeit zu garantieren (z.B. Success Text: #4F994A)</p>
        </div>
        <p className="[word-break:break-word] absolute font-['Coop:Regular',sans-serif] leading-[normal] left-[1376px] not-italic text-[#100c08] text-[22px] top-[calc(50%-137px)] w-[752px]">Body</p>
      </div>
      <div className="bg-white h-[322px] overflow-clip relative rounded-[2px] shrink-0 w-full" data-name="Link">
        <div className="[word-break:break-word] absolute contents font-['Coop:Regular',sans-serif] leading-[normal] left-[104px] not-italic text-[#100c08] text-[14px] top-[112px] whitespace-nowrap">
          <p className="absolute left-[104px] top-[112px]">Name</p>
          <p className="absolute left-[357px] top-[112px]">Font</p>
          <p className="absolute left-[600px] top-[112px]">Weight</p>
          <p className="absolute left-[861px] top-[112px]">Size</p>
          <p className="absolute left-[1091px] top-[112px]">Line Height</p>
        </div>
        <div className="absolute h-0 left-[104px] top-[156px] w-[1202px]">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1202 1">
              <line id="Line 1" stroke="var(--stroke-0, #100C08)" x2="1202" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <div className="[word-break:break-word] absolute contents font-['Coop:Regular',sans-serif] leading-[normal] left-[104px] not-italic text-[#100c08] text-[14px] top-[180px] whitespace-nowrap" data-name="h1">
          <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] absolute decoration-from-font decoration-solid left-[104px] top-[180px] underline">Link</p>
          <p className="absolute left-[357px] top-[182px]">Coop</p>
          <p className="absolute left-[600px] top-[182px]">Regular</p>
          <p className="absolute left-[861px] top-[182px]">14pt</p>
          <p className="absolute left-[1091px] top-[182px]">140%</p>
        </div>
        <div className="[word-break:break-word] absolute font-['Coop:Regular',sans-serif] leading-[0] left-[1376px] not-italic text-[#100c08] text-[0px] top-[calc(50%-60px)] w-[773px]">
          <p className="font-['Coop:Bold',sans-serif] leading-[normal] mb-0 text-[14px]">Links</p>
          <p className="leading-[normal] mb-0 text-[14px]">Links werden durch unterstichenen Text hervorgehoben.</p>
          <p className="leading-[normal] mb-0 text-[14px]">Unterschied von Links und Buttons</p>
          <p className="leading-[normal] text-[14px]">Links werden in erster Linie zur Navigation und zum Weiterleiten an verschiedene Stellen oder Seiten verwendet, während Buttons interaktive Elemente sind, die zum Auslösen von Aktionen innerhalb einer Seite oder eines Formulars dienen.</p>
        </div>
        <p className="[word-break:break-word] absolute font-['Coop:Regular',sans-serif] leading-[normal] left-[1376px] not-italic text-[#100c08] text-[22px] top-[calc(50%-96px)] w-[752px]">Links</p>
      </div>
    </div>
  );
}