import { useId } from "react";
import { exteriorGeometries } from "./ExteriorGeometries";
import WheelDefinitions from "./WheelDefinitions.tsx";

import "./ExteriorPreview.css";

type ExteriorPreviewProps = {
    modelId: string;
    bodyColor: string;
    wheelId: string;
};

export default function ExteriorPreview({
    modelId,
    bodyColor,
    wheelId
}: ExteriorPreviewProps) {
    const prefix = useId();

    const geometry = exteriorGeometries[modelId]
        ?? exteriorGeometries["auren-gt"];

    const isRS = modelId === "auren-rs";
    const isEON = modelId === "auren-eon";

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1000 390"
            role="img"
            aria-label="AUREN exterior preview"
        >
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
                    <path d={geometry.body}/>
                </clipPath>

                <WheelDefinitions prefix={prefix} />
            </defs>

            {/* Ground shadow */}
            <ellipse
                cx="505"
                cy="354"
                rx="459"
                ry="24"
                fill={`url(#${prefix}-ground-shadow)`}
            />

            {/* Front wheel */}
            <g id={`${prefix}-front-wheel`} transform="translate(231 278)">
                <use href={`#${prefix}-tyre-base`}/>
                <use
                    key={`front-${wheelId}`}
                    id={`${prefix}-front-rim`}
                    className="exterior-preview__rim"
                    href={`#${prefix}-${wheelId}`}
                />
            </g>

            {/* Rear wheel */}
            <g id={`${prefix}-rear-wheel`} transform="translate(775 278)">
                <use href={`#${prefix}-tyre-base`}/>
                <use
                    key={`rear-${wheelId}`}
                    id={`${prefix}-rear-rim`}
                    className="exterior-preview__rim"
                    href={`#${prefix}-${wheelId}`}
                />
            </g>

            {/* RS rear wing */}
            {isRS && (
                <g>
                    <path
                        d="M 857 195 L 869 151 L 882 151 L 873 200 Z"
                        fill="#17191c"
                        stroke="#55595b"
                    />
                    <path
                        d="M 821 144 L 943 137 L 952 145 L 944 154 L 821 157 Z"
                        fill="#181a1d"
                        stroke="#73777b"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M 943 137 L 951 126 L 958 128 L 952 151 L 944 154 Z"
                        fill="#101215"
                    />
                </g>
            )}

            {/* Dynamic body colour */}
            <path
                id={`${prefix}-body-colour`}
                className="exterior-preview__body"
                d={geometry.body}
                fill={bodyColor}
            />

            {/* Body lighting */}
            <path
                d={geometry.body}
                fill={`url(#${prefix}-paint-light)`}
                stroke="#85898a"
                strokeOpacity=".65"
                strokeWidth="1.8"
            />

            {/* Body details */}
            <g clipPath={`url(#${prefix}-body-clip)`}>
                <path
                    d="M 54 256 Q 139 229 302 220 Q 529 192 731 202 Q 864 207 946 246 L 946 264 Q 806 225 733 230 Q 445 220 301 246 Q 127 252 54 275Z"
                    fill="#fff"
                    opacity=".055"
                />

                <path
                    d="M 70 239 Q 220 205 302 204 Q 528 181 733 193 Q 855 203 939 232"
                    stroke="#e7e4df"
                    strokeOpacity=".4"
                    strokeWidth="1.6"
                    fill="none"
                />

                <path
                    d="M 307 282 Q 485 290 696 281 L 696 304 L 307 304Z"
                    fill="#0e1012"
                    opacity=".8"
                />

                <path
                    d="M 53 274 L 144 267 L 151 296 L 62 296 Z M 854 278 L 947 269 L 950 296 L 854 300 Z"
                    fill="#101215"
                />

                <path
                    d="M 314 298 H 693"
                    stroke="#a0a0a0"
                    strokeOpacity=".25"
                    strokeWidth="2"
                />
            </g>

            {/* Dynamic windows */}
            <path
                d={geometry.glassFrame}
                fill="#0c1014"
                stroke="#73777b"
                strokeWidth="1.5"
            />

            <path
                d={geometry.frontGlass}
                fill={`url(#${prefix}-glass)`}
                stroke="#4c5156"
            />

            <path
                d={geometry.rearGlass}
                fill={`url(#${prefix}-glass)`}
                stroke="#4c5156"
            />

            {/* GT window reflections */}
            {!isRS && !isEON && (
                <path
                    d="M 352 169 Q 435 102 536 108 L 533 119 Q 433 117 352 169Z M 568 111 Q 621 128 674 168 L 659 163 Q 614 133 564 124Z"
                    fill="#fff"
                    opacity=".09"
                />
            )}

            {/* Door details */}
            <path
                d="M 369 187 Q 355 207 360 229 L 381 280 Q 386 287 400 288 L 635 284 Q 648 284 651 272 L 668 189"
                stroke="#bfc1bf"
                strokeOpacity=".38"
                strokeWidth="1.5"
                fill="none"
            />

            <path
                d="M 626 208 h 36"
                stroke="#141517"
                strokeWidth={isEON ? "4" : "7"}
                strokeLinecap="round"
            />

            <path
                d="M 629 206 h 30"
                stroke="#a5a8aa"
                strokeWidth="2.5"
                strokeLinecap="round"
            />

            {/* Side mirror */}
            <path
                d="M 359 179 Q 329 171 314 184 Q 307 195 340 197 L 360 192Z"
                fill="#303337"
                stroke="#9b9d9e"
                strokeOpacity=".55"
            />

            <path
                d="M 320 185 Q 335 178 351 183"
                stroke="#ddd"
                strokeOpacity=".4"
                fill="none"
            />

            {/* Front lights */}
            {isEON ? (
                <path
                    d="M 65 236 Q 107 216 160 204"
                    stroke="#e3f6ff"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                />
            ) : (
                <g>
                    <path
                        d="M 67 229 Q 103 216 153 212 L 135 229 L 65 245Z"
                        fill="#c9d2d7"
                        stroke="#e2e8eb"
                        strokeWidth="1.3"
                    />

                    <path
                        d="M 70 232 L 138 216 L 122 225 L 69 238Z"
                        fill="#f2f7f8"
                    />
                </g>
            )}

            {/* Front air intake */}
            {!isEON && (
                <g>
                    <path
                        d="M 60 260 L 136 249 L 129 267 L 62 278Z"
                        fill="#090b0d"
                        stroke="#55595b"
                    />

                    <path
                        d="M 71 262 L 125 255 M 70 268 L 119 262"
                        stroke="#41464a"
                        strokeWidth="1.5"
                    />
                </g>
            )}

            {/* Rear lights */}
            {isEON ? (
                <path
                    d="M 854 214 Q 900 222 934 242"
                    stroke="#f04b52"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                />
            ) : (
                <g>
                    <path
                        d="M 861 214 L 924 231 L 934 243 L 869 229Z"
                        fill="#6c161c"
                        stroke="#b34d55"
                    />

                    <path
                        d="M 869 218 L 926 234"
                        stroke="#f06a68"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                </g>
            )}

            {/* Exhaust detail — combustion and hybrid */}
            {!isEON && (
                <path
                    d="M 877 285 H 926"
                    stroke="#929597"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
            )}

            {/* RS aerodynamic details */}
            {isRS && (
                <g>
                    <path
                        d="M 42 300 L 145 294 L 145 309 L 40 312 Z"
                        fill="#111316"
                        stroke="#55595b"
                    />

                    <path
                        d="M 315 299 L 690 299 L 696 313 L 309 313 Z"
                        fill="#111316"
                        stroke="#55595b"
                    />

                    <path
                        d="M 658 235 L 688 225 L 679 271 L 646 276 Z"
                        fill="#111316"
                        stroke="#55595b"
                    />

                    <path
                        d="M 662 240 L 681 233 M 658 250 L 679 243 M 655 260 L 676 253"
                        stroke="#777"
                        strokeWidth="1.5"
                    />
                </g>
            )}

            {/* Wheel arch highlights */}
            <path
                d="M 692 271 A 83 83 0 0 1 858 271 M 148 271 A 83 83 0 0 1 314 271"
                stroke="#d7d9d9"
                strokeOpacity=".23"
                strokeWidth="2"
                fill="none"
            />

            <path
                d="M 715 237 Q 733 210 760 201 M 174 237 Q 192 210 220 201"
                stroke="#f0f0f0"
                strokeOpacity=".2"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
            />
        </svg>
    );
}