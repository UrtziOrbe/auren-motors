import { useId } from "react";

import WheelDefinitions from "./WheelDefinitions.tsx";

import "./ExteriorPreview.css";

type ExteriorPreviewProps = {
    bodyColor: string;
    wheelId: string;
};

export default function ExteriorPreview({ bodyColor, wheelId }: ExteriorPreviewProps) {
    const prefix = useId();

    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 390" role="img" aria-label="AUREN exterior preview">
            <defs>
                <linearGradient id={`${prefix}-paint-light`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fff" stopOpacity=".23"/>
                    <stop offset=".40" stopColor="#fff" stopOpacity=".07"/>
                    <stop offset=".58" stopColor="#000" stopOpacity=".05"/>
                    <stop offset="1" stopColor="#000" stopOpacity=".55"/>
                </linearGradient>
                <linearGradient id={`${prefix}-glass`} x1="0" y1="0" x2=".8" y2="1">
                    <stop stopColor="#43494f"/>
                    <stop offset=".5" stopColor="#1a232a"/>
                    <stop offset="1" stopColor="#0a0e12"/>
                </linearGradient>
                <radialGradient id={`${prefix}-ground-shadow`}>
                    <stop stopColor="#000" stopOpacity=".8"/>
                    <stop offset="1" stopColor="#000" stopOpacity="0"/>
                </radialGradient>
                <clipPath id={`${prefix}-body-clip`}>
                    <path d="M 55 253 Q 59 229 84 219 L 155 204 Q 219 193 299 188 L 360 128 Q 407 85 485 79 Q 565 70 622 106 L 730 172 Q 820 181 901 207 Q 934 219 944 250 L 952 280 Q 943 300 921 305 L 854 305 L 854 278 A 79 79 0 0 0 696 278 L 696 305 L 310 305 L 310 278 A 79 79 0 0 0 152 278 L 152 305 L 90 305 Q 63 302 52 282 Z"/>
                </clipPath>
                <WheelDefinitions prefix={prefix} />
            </defs>
            <ellipse cx="505" cy="354" rx="459" ry="24" fill={`url(#${prefix}-ground-shadow)`}/>
            <g id={`${prefix}-front-wheel`} transform="translate(231 278)">
                <use href={`#${prefix}-tyre-base`}/>
                <use
                    key={`front-${wheelId}`}
                    id={`${prefix}-front-rim`}
                    className="exterior-preview__rim"
                    href={`#${prefix}-${wheelId}`}
                />
            </g>
            <g id={`${prefix}-rear-wheel`} transform="translate(775 278)">
                <use href={`#${prefix}-tyre-base`}/>
                <use
                    key={`rear-${wheelId}`}
                    id={`${prefix}-rear-rim`}
                    className="exterior-preview__rim"
                    href={`#${prefix}-${wheelId}`}
                />
            </g>
            <path id={`${prefix}-body-colour`} className="exterior-preview__body" d="M 55 253 Q 59 229 84 219 L 155 204 Q 219 193 299 188 L 360 128 Q 407 85 485 79 Q 565 70 622 106 L 730 172 Q 820 181 901 207 Q 934 219 944 250 L 952 280 Q 943 300 921 305 L 854 305 L 854 278 A 79 79 0 0 0 696 278 L 696 305 L 310 305 L 310 278 A 79 79 0 0 0 152 278 L 152 305 L 90 305 Q 63 302 52 282 Z" fill={bodyColor}/>
            <path d="M 55 253 Q 59 229 84 219 L 155 204 Q 219 193 299 188 L 360 128 Q 407 85 485 79 Q 565 70 622 106 L 730 172 Q 820 181 901 207 Q 934 219 944 250 L 952 280 Q 943 300 921 305 L 854 305 L 854 278 A 79 79 0 0 0 696 278 L 696 305 L 310 305 L 310 278 A 79 79 0 0 0 152 278 L 152 305 L 90 305 Q 63 302 52 282 Z" fill={`url(#${prefix}-paint-light)`} stroke="#85898a" strokeOpacity=".65" strokeWidth="1.8"/>
            <g clipPath={`url(#${prefix}-body-clip)`}>
                <path d="M 54 256 Q 139 229 302 220 Q 529 192 731 202 Q 864 207 946 246 L 946 264 Q 806 225 733 230 Q 445 220 301 246 Q 127 252 54 275Z" fill="#fff" opacity=".055"/>
                <path d="M 70 239 Q 220 205 302 204 Q 528 181 733 193 Q 855 203 939 232" stroke="#e7e4df" strokeOpacity=".4" strokeWidth="1.6" fill="none"/>
                <path d="M 307 282 Q 485 290 696 281 L 696 304 L 307 304Z" fill="#0e1012" opacity=".8"/>
                <path d="M 53 274 L 144 267 L 151 296 L 62 296 Z M 854 278 L 947 269 L 950 296 L 854 300 Z" fill="#101215"/>
                <path d="M 314 298 H 693" stroke="#a0a0a0" strokeOpacity=".25" strokeWidth="2"/>
            </g>
            <path d="M 319 187 L 372 137 Q 415 98 486 92 Q 561 85 613 119 L 708 176 L 688 186 Z" fill="#0c1014" stroke="#73777b" strokeWidth="1.5"/>
            <path d="M 333 180 L 381 137 Q 422 104 486 100 Q 521 96 548 102 L 526 177 Z" fill={`url(#${prefix}-glass)`} stroke="#4c5156"/>
            <path d="M 560 105 Q 589 112 613 129 L 687 177 L 539 177 Z" fill={`url(#${prefix}-glass)`} stroke="#4c5156"/>
            <path d="M 352 169 Q 435 102 536 108 L 533 119 Q 433 117 352 169Z M 568 111 Q 621 128 674 168 L 659 163 Q 614 133 564 124Z" fill="#fff" opacity=".09"/>
            <path d="M 320 188 L 710 184" stroke="#bfc1bf" strokeOpacity=".55" strokeWidth="2"/>
            <path d="M 369 187 Q 355 207 360 229 L 381 280 Q 386 287 400 288 L 635 284 Q 648 284 651 272 L 668 189" stroke="#bfc1bf" strokeOpacity=".38" strokeWidth="1.5" fill="none"/>
            <path d="M 626 208 h 36" stroke="#141517" strokeWidth="7" strokeLinecap="round"/>
            <path d="M 629 206 h 30" stroke="#a5a8aa" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M 359 179 Q 329 171 314 184 Q 307 195 340 197 L 360 192Z" fill="#303337" stroke="#9b9d9e" strokeOpacity=".55"/>
            <path d="M 320 185 Q 335 178 351 183" stroke="#ddd" strokeOpacity=".4" fill="none"/>
            <path d="M 67 229 Q 103 216 153 212 L 135 229 L 65 245Z" fill="#c9d2d7" stroke="#e2e8eb" strokeWidth="1.3"/>
            <path d="M 70 232 L 138 216 L 122 225 L 69 238Z" fill="#f2f7f8"/>
            <path d="M 60 260 L 136 249 L 129 267 L 62 278Z" fill="#090b0d" stroke="#55595b"/>
            <path d="M 71 262 L 125 255 M 70 268 L 119 262" stroke="#41464a" strokeWidth="1.5"/>
            <path d="M 861 214 L 924 231 L 934 243 L 869 229Z" fill="#6c161c" stroke="#b34d55"/>
            <path d="M 869 218 L 926 234" stroke="#f06a68" strokeWidth="3" strokeLinecap="round"/>
            <path d="M 877 285 H 926" stroke="#929597" strokeWidth="3" strokeLinecap="round"/>
            <path d="M 692 271 A 83 83 0 0 1 858 271 M 148 271 A 83 83 0 0 1 314 271" stroke="#d7d9d9" strokeOpacity=".23" strokeWidth="2" fill="none"/>
            <path d="M 715 237 Q 733 210 760 201 M 174 237 Q 192 210 220 201" stroke="#f0f0f0" strokeOpacity=".2" strokeWidth="2" strokeLinecap="round" fill="none"/>
        </svg>
    );
}
