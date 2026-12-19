
import { vehicles } from "../../data/vehicles.ts";
import VehicleCard from "../../components/VehicleCard/vehicleCard.tsx";
import "./Models.css";

import useReveal from "../../hooks/useReveal.ts";

export default function Models() {
    const headerRef = useReveal<HTMLElement>()

    return (
        <section className="models" id="models" tabIndex={-1}>
            <header ref={headerRef} className="models__header reveal">
                <p className="models__eyebrow">
                    The collection
                </p>

                <h2 className="models__title">
                    Three visions. One philosophy.
                </h2>

                <p className="models__description">
                    Discover the next expression of automotive performance.
                </p>
            </header>

            <div className="models__vehicle-cards">
                {vehicles.map(vehicle => (
                    <VehicleCard
                        key={vehicle.id}
                        vehicle={vehicle}
                    />
                ))}
            </div>
        </section>
    );
}
