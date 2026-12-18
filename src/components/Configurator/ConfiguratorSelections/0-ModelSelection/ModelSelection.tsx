import { ChevronRight } from "lucide-react";
import "./ModelSelection.css";
import { type Vehicle, vehicles } from "../../../../data/vehicles";

type ModelSelectionProps = {
    onNext: () => void;
    model: Vehicle;
    onModelChange: (id: string) => void;
};

export default function ModelSelection({
    onNext, model, onModelChange
}: ModelSelectionProps) {

    return (
        <div className="model-selection">

            <div className="model-selection__buttons">
                {vehicles.map(vehicle => (
                    <button
                        key={vehicle.id}
                        type="button"
                        className={`model-selection__button ${
                            vehicle.id === model.id
                                ? "model-selection__button--active"
                                : ""
                        }`}
                        aria-pressed={vehicle.id === model.id}
                        onClick={() => onModelChange(vehicle.id)}
                        >
                        {vehicle.name}
                        <br />
                        <span className="model-selection__button-price">
                            €{vehicle.price.toLocaleString("en-US")}
                        </span>
                    </button>
                ))}
            </div>

            {model ? (
                <div className="model-selection__card">
                    <img
                        src={model.image}
                        alt={model.name}
                        className="model-selection__image"
                    />

                    <div className="model-selection__content">
                        <header>
                            <p className="model-selection__tagline">
                                {model.tagline}
                            </p>

                            <h3 className="model-selection__name">
                                {model.name}
                            </h3>
                        </header>

                        <div className="model-selection__specs">
                            <p className="model-selection__spec">
                                <span>{model.horsepower}</span>
                                <br />
                                HP
                            </p>

                            <p className="model-selection__spec">
                                <span>{model.acceleration} s</span>
                                <br />
                                0-100 km/h
                            </p>

                            <p className="model-selection__spec">
                                <span>{model.topSpeed}</span>
                                <br />
                                km/h
                            </p>
                        </div>

                        <hr />

                        <div className="model-selection__footer">
                            <p className="model-selection__price-label">
                                Starting from
                                <br />
                                <span className="model-selection__price">
                                    €{model.price.toLocaleString("en-US")}
                                </span>
                            </p>

                            <button
                                type="button"
                                className="model-selection__confirm-button"
                                onClick={onNext}
                            >
                                Configure
                                <ChevronRight
                                    size={20}
                                    aria-hidden="true"
                                />
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <p>No vehicle found.</p>
            )}
        </div>
    );
}