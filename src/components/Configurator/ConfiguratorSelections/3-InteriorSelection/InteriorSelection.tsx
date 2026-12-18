import InteriorPreview from "../../Preview/InteriorPreview";

import { interiors } from "../../../../data/configuration";
import type { ColorOption } from "../../../../data/configuration";

import "./InteriorSelection.css";

type InteriorSelectionProps = {
    interior: ColorOption,
    onInteriorChange: (id: string)=> void
}

export default function InteriorSelection({interior, onInteriorChange}: InteriorSelectionProps) {


    return (
            <div className="interior-selection">
    
                <figure className="interior-selection__preview">
                    <InteriorPreview
                        upholsteryColor={interior.hex}
                        isAlcantara={interior.id === "alcantara"}
                    />
    
                    <figcaption className="interior-selection__caption">
                        {interior.name} / Interior Finish
                    </figcaption>
                </figure>
    
                <div className="interior-selection__options">
    
                    {interiors.map(interiorOption => (
    
                        <button
                            key={interiorOption.id}
                            type="button"
                            className={`interior-selection__option ${
                                interiorOption.id === interior.id
                                    ? "interior-selection__option--active"
                                    : ""
                            }`}
                            aria-pressed={interiorOption.id === interior.id}
                            onClick={() => onInteriorChange(interiorOption.id)}
                        >
                            <span
                                className={`interior-selection__swatch ${
                                    interiorOption.id === "alcantara"
                                        ? "interior-selection__swatch--alcantara"
                                        : ""
                                }`}
                                style={{ backgroundColor: interiorOption.hex }}
                                aria-hidden="true"
                            >
                            </span>
    
                            <span className="interior-selection__option-info">
                                <span className="interior-selection__option-name">
                                    {interiorOption.name}
                                </span>
    
                                <span className="interior-selection__option-price">
                                    {interiorOption.price ? `+€${interiorOption.price.toLocaleString("en-US")}` : "Included"}
                                </span>
                            </span>
                        </button>
                    ))}
    
                </div>
    
            </div>
    )
}