type WheelDefinitionsProps = {
    prefix: string;
};

export default function WheelDefinitions({ prefix }: WheelDefinitionsProps) {
    return (
        <>
            <linearGradient id={`${prefix}-alloy`} x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#e1e2e0"/>
                <stop offset=".45" stopColor="#92989d"/>
                <stop offset=".75" stopColor="#535a60"/>
                <stop offset="1" stopColor="#b5b9bc"/>
            </linearGradient>
            <radialGradient id={`${prefix}-brake-disc`}>
                <stop stopColor="#282b2d"/>
                <stop offset=".65" stopColor="#74787b"/>
                <stop offset="1" stopColor="#393c40"/>
            </radialGradient>
            <radialGradient id={`${prefix}-tyre`}>
                <stop offset=".68" stopColor="#101113"/>
                <stop offset=".86" stopColor="#2b2c2e"/>
                <stop offset="1" stopColor="#101113"/>
            </radialGradient>
            <g id={`${prefix}-tyre-base`}>
                <circle r="76" fill={`url(#${prefix}-tyre)`} stroke="#484a4b" strokeWidth="1.4"/>
                <circle r="66" fill="none" stroke="#777" strokeOpacity=".25"/>
                <circle r="63" fill="#121416" stroke="#333638"/>
            </g>
            <g id={`${prefix}-sport`}>
                <circle r="54" fill="#15171a" stroke="#8d9092" strokeWidth="2"/>
                <circle r="49" fill="#272a2e" stroke="#44484d" strokeWidth="1"/>
                <circle r="36" fill={`url(#${prefix}-brake-disc)`} stroke="#767a7d" strokeWidth="1"/>
                <path d="M 26 -20 Q 39 -19 40 -7 L 40 14 Q 33 23 25 16 Z" fill="#8c6946" stroke="#c59c6a" strokeWidth="1"/>
                <g fill={`url(#${prefix}-alloy)`} stroke="#b1b5b7" strokeWidth=".65" transform="scale(1.00000)">
                    <path d="M -7 -12 L -12 -48 Q 0 -54 12 -48 L 7 -12 Z" transform="rotate(0.0)"/>
                    <path d="M -7 -12 L -12 -48 Q 0 -54 12 -48 L 7 -12 Z" transform="rotate(72.0)"/>
                    <path d="M -7 -12 L -12 -48 Q 0 -54 12 -48 L 7 -12 Z" transform="rotate(144.0)"/>
                    <path d="M -7 -12 L -12 -48 Q 0 -54 12 -48 L 7 -12 Z" transform="rotate(216.0)"/>
                    <path d="M -7 -12 L -12 -48 Q 0 -54 12 -48 L 7 -12 Z" transform="rotate(288.0)"/>
                </g>
                <circle r="13" fill="#25272a" stroke="#a8aaab" strokeWidth="2"/>
                <circle r="6" fill="#b5a183"/>
                <path d="M -3 2 L 0 -4 L 3 2 M -2 0 H 2" fill="none" stroke="#232323" strokeWidth="1.2"/>
                <circle r="53" fill="none" stroke="#e1e2e0" strokeOpacity=".35"/>
            </g>
            <g id={`${prefix}-performance`}>
                <circle r="57" fill="#15171a" stroke="#8d9092" strokeWidth="2"/>
                <circle r="52" fill="#272a2e" stroke="#44484d" strokeWidth="1"/>
                <circle r="36" fill={`url(#${prefix}-brake-disc)`} stroke="#767a7d" strokeWidth="1"/>
                <path d="M 26 -20 Q 39 -19 40 -7 L 40 14 Q 33 23 25 16 Z" fill="#8c6946" stroke="#c59c6a" strokeWidth="1"/>
                <g fill={`url(#${prefix}-alloy)`} stroke="#b1b5b7" strokeWidth=".65" transform="scale(1.05556)">
                    <path d="M -4 -11 L -7 -51 L 5 -51 L 4 -11 Z" transform="rotate(0.0)"/>
                    <path d="M -4 -11 L -7 -51 L 5 -51 L 4 -11 Z" transform="rotate(36.0)"/>
                    <path d="M -4 -11 L -7 -51 L 5 -51 L 4 -11 Z" transform="rotate(72.0)"/>
                    <path d="M -4 -11 L -7 -51 L 5 -51 L 4 -11 Z" transform="rotate(108.0)"/>
                    <path d="M -4 -11 L -7 -51 L 5 -51 L 4 -11 Z" transform="rotate(144.0)"/>
                    <path d="M -4 -11 L -7 -51 L 5 -51 L 4 -11 Z" transform="rotate(180.0)"/>
                    <path d="M -4 -11 L -7 -51 L 5 -51 L 4 -11 Z" transform="rotate(216.0)"/>
                    <path d="M -4 -11 L -7 -51 L 5 -51 L 4 -11 Z" transform="rotate(252.0)"/>
                    <path d="M -4 -11 L -7 -51 L 5 -51 L 4 -11 Z" transform="rotate(288.0)"/>
                    <path d="M -4 -11 L -7 -51 L 5 -51 L 4 -11 Z" transform="rotate(324.0)"/>
                </g>
                <circle r="13" fill="#25272a" stroke="#a8aaab" strokeWidth="2"/>
                <circle r="6" fill="#b5a183"/>
                <path d="M -3 2 L 0 -4 L 3 2 M -2 0 H 2" fill="none" stroke="#232323" strokeWidth="1.2"/>
                <circle r="56" fill="none" stroke="#e1e2e0" strokeOpacity=".35"/>
            </g>
            <g id={`${prefix}-forged`}>
                <circle r="60" fill="#15171a" stroke="#8d9092" strokeWidth="2"/>
                <circle r="55" fill="#272a2e" stroke="#44484d" strokeWidth="1"/>
                <circle r="36" fill={`url(#${prefix}-brake-disc)`} stroke="#767a7d" strokeWidth="1"/>
                <path d="M 26 -20 Q 39 -19 40 -7 L 40 14 Q 33 23 25 16 Z" fill="#8c6946" stroke="#c59c6a" strokeWidth="1"/>
                <g fill={`url(#${prefix}-alloy)`} stroke="#b1b5b7" strokeWidth=".65" transform="scale(1.11111)">
                    <path d="M -4 -10 L -19 -48 L -10 -52 L 2 -25 L 14 -52 L 22 -47 L 7 -10 Z" transform="rotate(0.0)"/>
                    <path d="M -4 -10 L -19 -48 L -10 -52 L 2 -25 L 14 -52 L 22 -47 L 7 -10 Z" transform="rotate(72.0)"/>
                    <path d="M -4 -10 L -19 -48 L -10 -52 L 2 -25 L 14 -52 L 22 -47 L 7 -10 Z" transform="rotate(144.0)"/>
                    <path d="M -4 -10 L -19 -48 L -10 -52 L 2 -25 L 14 -52 L 22 -47 L 7 -10 Z" transform="rotate(216.0)"/>
                    <path d="M -4 -10 L -19 -48 L -10 -52 L 2 -25 L 14 -52 L 22 -47 L 7 -10 Z" transform="rotate(288.0)"/>
                </g>
                <circle r="13" fill="#25272a" stroke="#a8aaab" strokeWidth="2"/>
                <circle r="6" fill="#b5a183"/>
                <path d="M -3 2 L 0 -4 L 3 2 M -2 0 H 2" fill="none" stroke="#232323" strokeWidth="1.2"/>
                <circle r="59" fill="none" stroke="#e1e2e0" strokeOpacity=".35"/>
            </g>
        </>
    );
}
