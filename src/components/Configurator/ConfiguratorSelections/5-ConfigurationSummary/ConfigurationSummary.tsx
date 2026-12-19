import { Check } from "lucide-react";

import type {
    ColorOption,
    WheelOption,
    ExtraOption
} from "../../../../data/configuration";

import type { Vehicle } from "../../../../data/vehicles";

import ExteriorPreview from "../../Preview/ExteriorPreview";
import WheelPreview from "../../Preview/WheelPreview";

import "./ConfigurationSummary.css";


type ConfigurationSummaryProps = {
    model: Vehicle;
    color: ColorOption;
    wheel: WheelOption;
    interior: ColorOption;
    selectedExtras: ExtraOption[];
};


export default function ConfigurationSummary({
    model,
    color,
    wheel,
    interior,
    selectedExtras
}: ConfigurationSummaryProps) {

    return (
        <div className="configuration-summary">

            <figure className="configuration-summary__preview">

                <ExteriorPreview
                    bodyColor={color.hex}
                    wheelId={wheel.id}
                    modelId={model.id}
                />

                <figcaption className="configuration-summary__caption">

                    <h4 className="configuration-summary__model">
                        {model.name}
                    </h4>

                    <span>Your personal configuration</span>

                </figcaption>

            </figure>


            {/* Technical specifications */}

            <div className="configuration-summary__specs">

                <div className="configuration-summary__spec">
                    <span className="configuration-summary__spec-value">
                        {model.horsepower}
                    </span>
                    <span className="configuration-summary__spec-label">
                        Power
                    </span>
                </div>

                <div className="configuration-summary__spec">
                    <span className="configuration-summary__spec-value">
                        {model.acceleration}
                    </span>
                    <span className="configuration-summary__spec-label">
                        0–100 km/h
                    </span>
                </div>

                <div className="configuration-summary__spec">
                    <span className="configuration-summary__spec-value">
                        {model.topSpeed}
                    </span>
                    <span className="configuration-summary__spec-label">
                        Top speed
                    </span>
                </div>

            </div>


            {/* Configuration details */}

            <div className="configuration-summary__details">

                <h4 className="configuration-summary__title">
                    Configuration details
                </h4>

                <dl className="configuration-summary__list">

                    {/* Model */}

                    <div className="configuration-summary__item">

                        <dt className="configuration-summary__info">
                            <span className="configuration-summary__label">
                                Model
                            </span>
                            <span>
                                {model.name}
                            </span>
                        </dt>

                        <dd className="configuration-summary__price">
                            €{model.price.toLocaleString("en-US")}
                        </dd>

                    </div>


                    {/* Exterior */}

                    <div className="configuration-summary__item">

                        <dt className="configuration-summary__info">

                            <span className="configuration-summary__label">
                                Exterior colour
                            </span>

                            <span className="configuration-summary__finish">

                                <span
                                    className="configuration-summary__swatch"
                                    style={{ backgroundColor: color.hex }}
                                    aria-hidden="true"
                                />

                                {color.name}

                            </span>

                        </dt>

                        <dd className="configuration-summary__price">
                            {color.price
                                ? `+€${color.price.toLocaleString("en-US")}`
                                : "Included"
                            }
                        </dd>

                    </div>


                    {/* Wheels */}

                    <div className="configuration-summary__item">

                        <dt className="configuration-summary__info">

                            <span className="configuration-summary__label">
                                Wheels
                            </span>

                            <span className="configuration-summary__finish">

                                <span className="configuration-summary__wheel">
                                    <WheelPreview wheelId={wheel.id} />
                                </span>

                                {wheel.name} — {wheel.size}″

                            </span>

                        </dt>

                        <dd className="configuration-summary__price">
                            {wheel.price
                                ? `+€${wheel.price.toLocaleString("en-US")}`
                                : "Included"
                            }
                        </dd>

                    </div>


                    {/* Interior */}

                    <div className="configuration-summary__item">

                        <dt className="configuration-summary__info">

                            <span className="configuration-summary__label">
                                Interior
                            </span>

                            <span className="configuration-summary__finish">

                                <span
                                    className="configuration-summary__swatch configuration-summary__swatch--interior"
                                    style={{ backgroundColor: interior.hex }}
                                    aria-hidden="true"
                                />

                                {interior.name}

                            </span>

                        </dt>

                        <dd className="configuration-summary__price">
                            {interior.price
                                ? `+€${interior.price.toLocaleString("en-US")}`
                                : "Included"
                            }
                        </dd>

                    </div>

                </dl>


                {/* Optional equipment */}

                <div className="configuration-summary__extras">

                    <div className="configuration-summary__extras-header">

                        <h5>Optional equipment</h5>

                        <span className="configuration-summary__label">
                            {selectedExtras.length} selected
                        </span>

                    </div>

                    {selectedExtras.length === 0 ? (

                        <p className="configuration-summary__empty">
                            No optional equipment selected.
                        </p>

                    ) : (

                        <ul className="configuration-summary__extra-list">

                            {selectedExtras.map(extra => (

                                <li
                                    key={extra.id}
                                    className="configuration-summary__extra"
                                >
                                    <Check size={16} aria-hidden="true" />

                                    <span className="configuration-summary__extra-name">
                                        {extra.name}
                                    </span>

                                    <span className="configuration-summary__price">
                                        +€{extra.price.toLocaleString("en-US")}
                                    </span>

                                </li>

                            ))}

                        </ul>

                    )}

                </div>

            </div>


            {/* Contact introduction */}

            <div className="configuration-summary__contact">

                <h4 className="configuration-summary__title">
                    Your AUREN awaits.
                </h4>

                <p>
                    Take the next step towards ownership.
                    Our specialists are here to guide you
                    through your personal AUREN experience.
                </p>

            </div>

        </div>
    );
}