import { useId } from "react";

import WheelDefinitions from "./WheelDefinitions.tsx";

type WheelPreviewProps = {
    wheelId: string;
};

export default function WheelPreview({ wheelId }: WheelPreviewProps) {
    const prefix = useId();

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="-80 -80 160 160"
            aria-hidden="true"
            focusable="false"
        >
            <defs>
                <WheelDefinitions prefix={prefix} />
            </defs>

            <use href={`#${prefix}-tyre-base`} />
            <use href={`#${prefix}-${wheelId}`} />
        </svg>
    );
}