import aurenGT from "../assets/images/auren-gt-card.webp";
import aurenRS from "../assets/images/auren-rs-card.webp";
import aurenEON from "../assets/images/auren-eon-card.webp";

export type Vehicle = {
    id: string,
    name: string,
    tagline: string,
    description: string,
    image: string,
    price: number,
    horsepower: number,
    acceleration: number,
    topSpeed: number,
    powertrain: string
}

export const vehicles: Vehicle[] = [
    {
        id: "auren-gt",
        name: "AUREN GT",
        tagline: "Grand Touring",
        description: "The perfect balance of refined luxury, effortless power and long-distance performance.",
        image: aurenGT,
        price: 85000,
        horsepower: 620,
        acceleration: 3.4,
        topSpeed: 310,
        powertrain: "Hybrid"
    },
    {
        id: "auren-rs",
        name: "AUREN RS",
        tagline: "Pure Performance",
        description: "Engineered for uncompromising performance, aerodynamic precision and an exhilarating driving experience.",
        image: aurenRS,
        price: 145000,
        horsepower: 780,
        acceleration: 2.8,
        topSpeed: 340,
        powertrain: "Combustion"
    },
    {
        id: "auren-eon",
        name: "AUREN EON",
        tagline: "Electric Innovation",
        description: "A new era of electric performance, combining cutting-edge technology with timeless design.",
        image: aurenEON,
        price: 110000,
        horsepower: 680,
        acceleration: 3.1,
        topSpeed: 280,
        powertrain: "Electric"
    }
]