import type {
    ColorOption,
    WheelOption,
} from "../../../../data/configuration";
import { wheels } from "../../../../data/configuration";

import ExteriorPreview from "../../Preview/ExteriorPreview";
import WheelPreview from "../../Preview/WheelPreview";

import "./WheelSelection.css";

type WheelSelectionProps = {
    color: ColorOption;
    wheel: WheelOption;
    modelId: string;
    onWheelChange: (id: string) => void;
};

export default function WheelSelection({
    color,
    wheel,
    modelId,
    onWheelChange
}: WheelSelectionProps) {

    return (
        <div className="wheel-selection">

            <figure className="wheel-selection__preview">
                <ExteriorPreview
                    bodyColor={color.hex}
                    wheelId={wheel.id}
                    modelId={modelId}
                />

                <figcaption className="wheel-selection__caption">
                    {wheel.name} / {wheel.size}″ Wheels
                </figcaption>
            </figure>

            <div className="wheel-selection__options">

                {wheels.map(wheelOption => (

                    <button
                        key={wheelOption.id}
                        type="button"
                        className={`wheel-selection__option ${
                            wheelOption.id === wheel.id
                                ? "wheel-selection__option--active"
                                : ""
                        }`}
                        aria-pressed={wheelOption.id === wheel.id}
                        onClick={() => onWheelChange(wheelOption.id)}
                    >
                        <span className="wheel-selection__wheel">
                            <WheelPreview wheelId={wheelOption.id} />
                        </span>

                        <span className="wheel-selection__option-info">
                            <span className="wheel-selection__option-name">
                                {wheelOption.name} — {wheelOption.size}″
                            </span>

                            <span className="wheel-selection__option-price">
                                {wheelOption.price ? `+€${wheelOption.price.toLocaleString("en-US")}` : "Included"}
                            </span>
                        </span>
                    </button>
                ))}

            </div>

        </div>
    );
}