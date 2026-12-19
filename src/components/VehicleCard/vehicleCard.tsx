import { type Vehicle } from "../../data/vehicles.ts";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import useReveal from "../../hooks/useReveal.ts";
import "./VehicleCard.css";

type VehicleCardProps = {
    vehicle: Vehicle;
};

export default function VehicleCard({ vehicle }: VehicleCardProps) {
    const divRef = useReveal<HTMLDivElement>()

    return (
        <div ref={divRef} className="reveal">
            <article className="vehicle-card">
                <img
                    className="vehicle-card__image"
                    src={vehicle.image}
                    alt={vehicle.name}
                    loading="lazy"
                />

                <div className="vehicle-card__content">
                    <p className="vehicle-card__tagline">
                        {vehicle.tagline}
                    </p>

                    <h3 className="vehicle-card__title">
                        {vehicle.name}
                    </h3>

                    <p className="vehicle-card__description">
                        {vehicle.description}
                    </p>

                    <hr aria-hidden="true" />

                    <div className="vehicle-card__specs">
                        <div className="vehicle-card__spec">
                            <p className="vehicle-card__spec-value">
                                {vehicle.horsepower}
                            </p>
                            <p className="vehicle-card__spec-unit">HP</p>
                        </div>

                        <div className="vehicle-card__spec">
                            <p className="vehicle-card__spec-value">
                                {vehicle.acceleration} s
                            </p>
                            <p className="vehicle-card__spec-unit">
                                0–100 km/h
                            </p>
                        </div>

                        <div className="vehicle-card__spec">
                            <p className="vehicle-card__spec-value">
                                {vehicle.topSpeed}
                            </p>
                            <p className="vehicle-card__spec-unit">km/h</p>
                        </div>
                    </div>

                    <hr aria-hidden="true" />

                    <div className="vehicle-card__footer">
                        <div className="vehicle-card__price">
                            <p className="vehicle-card__price-label">
                                Starting from
                            </p>
                            <p className="vehicle-card__price-value">
                                €{vehicle.price.toLocaleString("en-US")}
                            </p>
                        </div>

                        <Link
                            to={`/configurator?model=${vehicle.id}`}
                            className="vehicle-card__cta"
                        >
                            Configure {vehicle.name.replace(/AUREN /, "")}
                            <ChevronRight size={20} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </article>
        </div>
    );
}
