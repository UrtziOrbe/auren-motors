import { ChevronDown, Check } from "lucide-react";

import type { ExtraOption } from "../../../../data/configuration";
import { extras } from "../../../../data/configuration";

import "./ExtraSelection.css";

type ExtraSelectionProps = {
    selectedExtras: ExtraOption[];
    onExtraToggle: (id: string) => void;
}

export default function ExtraSelection({
    selectedExtras,
    onExtraToggle
}: ExtraSelectionProps) {

    const extrasPrice = selectedExtras.reduce(
        (acc, cur) => acc + cur.price, 0
    );

    return (
        <div className="extra-selection">

            <p className="extra-selection__description">
                Enhance your AUREN with optional equipment tailored to your preferences.
            </p>

            <div className="extra-selection__options">

                {extras.map(extra => {
                    const isSelected = selectedExtras.some(
                        selectedExtra => selectedExtra.id === extra.id
                    );

                    return (
                        <button
                            key={extra.id}
                            type="button"
                            className={`extra-selection__option ${
                                isSelected
                                    ? "extra-selection__option--active"
                                    : ""
                            }`}
                            aria-pressed={isSelected}
                            onClick={() => onExtraToggle(extra.id)}
                        >
                            <span className="extra-selection__option-content">

                                <img
                                    src={extra.image}
                                    alt=""
                                    loading="lazy"
                                />

                                <span className="extra-selection__option-info">

                                    <span className="extra-selection__option-name">
                                        {extra.name}
                                    </span>

                                    <span className="extra-selection__option-description">
                                        {extra.description}
                                    </span>

                                    <span className="extra-selection__option-price">
                                        +€{extra.price.toLocaleString("en-US")}
                                    </span>

                                </span>

                            </span>

                            <span
                                className="extra-selection__option-check"
                                aria-hidden="true"
                            >
                                {isSelected && <Check size={16} />}
                            </span>

                        </button>
                    );
                })}

            </div>

            <p className="extra-selection__scroll">
                Scroll to explore all options
                <ChevronDown size={12} aria-hidden="true" />
            </p>

            <div className="extra-selection__summary">

                <p className="extra-selection__summary-total">
                    {selectedExtras.length} of {extras.length} options selected
                </p>

                <p className="extra-selection__summary-price">
                    +€{extrasPrice.toLocaleString("en-US")}
                </p>

            </div>

        </div>
    );
}