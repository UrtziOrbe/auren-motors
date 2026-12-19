import type {
    ColorOption,
    WheelOption,
} from "../../../../data/configuration";
import { colors } from "../../../../data/configuration";

import ExteriorPreview from "../../Preview/ExteriorPreview";

import "./ExteriorSelection.css";

type ExteriorSelectionProps = {
    color: ColorOption;
    wheel: WheelOption;
    modelId: string;
    onColorChange: (id: string) => void;
};

export default function ExteriorSelection({
    color,
    wheel,
    modelId,
    onColorChange
}: ExteriorSelectionProps) {

    return (
        <div className="exterior-selection">

            <figure className="exterior-selection__preview">
                <ExteriorPreview
                    bodyColor={color.hex}
                    wheelId={wheel.id}
                    modelId={modelId}
                />

                <figcaption className="exterior-selection__caption">
                    {color.name} / Exterior Colour
                </figcaption>
            </figure>

            <div className="exterior-selection__options">

                {colors.map(colorOption => (

                    <button
                        key={colorOption.id}
                        type="button"
                        className={`exterior-selection__option ${
                            colorOption.id === color.id
                                ? "exterior-selection__option--active"
                                : ""
                        }`}
                        aria-pressed={colorOption.id === color.id}
                        onClick={() => onColorChange(colorOption.id)}
                    >
                        <span 
                            className="exterior-selection__swatch"
                            style={{ backgroundColor: colorOption.hex }}
                        >
                        </span>
                        
                        <span className="exterior-selection__option-info">
                            <span className="exterior-selection__option-name">
                                {colorOption.name}
                            </span>

                            <span className="exterior-selection__option-price">
                                {colorOption.price ? `+€${colorOption.price.toLocaleString("en-US")}` : "Included"}
                            </span>
                        </span>
                    </button>
                ))}

            </div>

        </div>
    );
}