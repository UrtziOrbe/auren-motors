import { useId } from "react";
import "./InteriorPreview.css";

type InteriorPreviewProps = {
    upholsteryColor: string;
    isAlcantara: boolean;
};

export default function InteriorPreview({
    upholsteryColor,
    isAlcantara
}: InteriorPreviewProps) {
    const prefix = useId();

    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 540" role="img" aria-labelledby={`${prefix}-interior-title ${prefix}-interior-desc`}>
        <title id={`${prefix}-interior-title`}>AUREN interior preview</title><desc id={`${prefix}-interior-desc`}>Front cabin and sports seats with selected upholstery.</desc>
        <defs>
         <linearGradient id={`${prefix}-cabin`} x2="0" y2="1"><stop stopColor="#31363a"/><stop offset=".5" stopColor="#16191b"/><stop offset="1" stopColor="#08090a"/></linearGradient>
         <linearGradient id={`${prefix}-seat-shading`} x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fff" stopOpacity=".2"/><stop offset=".35" stopColor="#fff" stopOpacity=".035"/><stop offset=".7" stopColor="#000" stopOpacity=".2"/><stop offset="1" stopColor="#000" stopOpacity=".55"/></linearGradient>
         <linearGradient id={`${prefix}-seat-centre`} x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".04"/><stop offset="1" stopColor="#000" stopOpacity=".32"/></linearGradient>
         <linearGradient id={`${prefix}-metal-trim`} x2="1" y2="1"><stop stopColor="#a3a6a7"/><stop offset=".5" stopColor="#34383b"/><stop offset="1" stopColor="#777a7b"/></linearGradient>
         <pattern id={`${prefix}-suede-pattern`} width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#ddd"/><circle cx="3.6" cy="3.2" r=".6" fill="#777"/></pattern>
         <path id={`${prefix}-seat-back`} d="M -75 175 Q -103 145 -93 97 L -79 20 Q -74 -7 -52 -20 L -48 -61 Q -46 -84 -20 -86 H 20 Q 46 -84 48 -61 L 52 -20 Q 74 -7 79 20 L 93 97 Q 103 145 75 175 Q 0 191 -75 175Z"/>
         <path id={`${prefix}-seat-cushion`} d="M -77 155 Q -110 166 -126 204 L -149 256 Q -159 284 -131 294 Q 0 312 131 294 Q 159 284 149 256 L 126 204 Q 110 166 77 155 Q 0 144 -77 155Z"/>
         <path id={`${prefix}-seat-insert`} d="M -43 -4 Q 0 -18 43 -4 L 58 112 Q 62 143 43 159 Q 0 169 -43 159 Q -62 143 -58 112Z M -64 169 Q 0 155 64 169 L 92 254 Q 0 268 -92 254Z"/>
         <g id={`${prefix}-sport-seat`}>
          <use href={`#${prefix}-seat-back`} stroke="#777a7b" strokeOpacity=".7" strokeWidth="2"/>
          <use href={`#${prefix}-seat-back`} fill={`url(#${prefix}-seat-shading)`}/>
          <path d="M -48 -58 Q -46 -74 -19 -75 H 19 Q 46 -74 48 -58 L 48 -27 Q 0 -12 -48 -27Z" fill={`url(#${prefix}-seat-centre)`} stroke="#999" strokeOpacity=".35"/>
          <path d="M -63 5 Q -89 52 -81 118 Q -78 148 -61 160 L -48 152 Q -69 123 -60 75 L -49 12Z M 63 5 Q 89 52 81 118 Q 78 148 61 160 L 48 152 Q 69 123 60 75 L 49 12Z" fill={`url(#${prefix}-seat-shading)`} stroke="#888" strokeOpacity=".35"/>
          <use href={`#${prefix}-seat-cushion`} stroke="#777a7b" strokeOpacity=".7" strokeWidth="2"/>
          <use href={`#${prefix}-seat-cushion`} fill={`url(#${prefix}-seat-shading)`}/>
          <use href={`#${prefix}-seat-insert`} fill={`url(#${prefix}-seat-centre)`} stroke="#8a8b8b" strokeOpacity=".55" strokeWidth="1.3"/>
          <path d="M -47 1 L -58 112 Q -62 143 -43 159 M 47 1 L 58 112 Q 62 143 43 159 M -64 174 L -92 254 Q 0 270 92 254 L 64 174" fill="none" stroke="#b5a183" strokeOpacity=".66" strokeWidth="1.6" strokeDasharray="3 4"/>
          <path d="M -52 40 Q 0 31 52 40 M -56 80 Q 0 71 56 80 M -58 118 Q 0 109 58 118 M -73 199 Q 0 185 73 199 M -82 230 Q 0 215 82 230" fill="none" stroke="#0a0a0a" strokeOpacity=".48" strokeWidth="2"/>
          <path d="M -9 -48 L 0 -65 L 9 -48 M -5 -54 H 5" fill="none" stroke="#b5a183" strokeWidth="1.8"/>
         </g>
        </defs>
        <path d="M 40 470 L 54 192 Q 69 90 175 47 Q 500 -8 825 47 Q 931 90 946 192 L 960 470 Q 500 520 40 470Z" fill={`url(#${prefix}-cabin)`} stroke="#45494c" strokeWidth="2"/>
        <path d="M 123 142 Q 141 87 205 69 Q 500 27 795 69 Q 859 87 877 142 L 860 177 H 140Z" fill="#161d23" stroke="#596065" strokeWidth="2"/>
        <path d="M 152 138 Q 500 49 848 138" stroke="#809099" strokeOpacity=".18" strokeWidth="3" fill="none"/>
        <path d="M 54 190 L 121 152 L 160 204 L 133 440 L 53 457Z M 946 190 L 879 152 L 840 204 L 867 440 L 947 457Z" fill="#17191b" stroke="#53565a"/>
        <path d="M 65 215 L 133 191 M 935 215 L 867 191" stroke="#b5a183" strokeOpacity=".65" strokeWidth="3"/>
        <path d="M 454 184 L 546 184 L 597 480 L 403 480Z" fill="#111315" stroke="#55595b" strokeWidth="2"/>
        <path d="M 468 210 H 532 L 551 323 H 449Z" fill="#25292d" stroke={`url(#${prefix}-metal-trim)`} strokeWidth="2"/>
        <rect x="482" y="233" width="36" height="60" rx="13" fill="#0d0f11" stroke="#777"/><path d="M 490 245 H 510" stroke="#b5a183" strokeWidth="2"/>
        <path d="M 451 346 H 549 L 560 408 H 440Z" fill="#222527" stroke="#666"/><circle cx="500" cy="370" r="18" fill="#101214" stroke="#b5a183" strokeWidth="2"/><circle cx="500" cy="370" r="11" fill="#292d30"/>
        <g id={`${prefix}-upholstery-colour`} className="interior-preview__upholstery" fill={upholsteryColor}>
         <g transform="translate(265 178) scale(1.13)"><use href={`#${prefix}-sport-seat`}/></g>
         <g transform="translate(735 178) scale(1.13)"><use href={`#${prefix}-sport-seat`}/></g>
        </g>
        <g id={`${prefix}-alcantara-texture`} className="interior-preview__texture" opacity={isAlcantara ? 0.28 : 0} fill={`url(#${prefix}-suede-pattern)`}>
         <g transform="translate(265 178) scale(1.13)"><use href={`#${prefix}-seat-insert`}/></g>
         <g transform="translate(735 178) scale(1.13)"><use href={`#${prefix}-seat-insert`}/></g>
        </g>
        <path d="M 110 482 Q 500 509 890 482" fill="none" stroke="#b5a183" strokeOpacity=".3" strokeWidth="2"/>
        </svg>
    );
}
