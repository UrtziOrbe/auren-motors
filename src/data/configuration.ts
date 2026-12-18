import premiumSoundImage from "../assets/extras/premium-sound-system.webp";
import carbonFibreImage from "../assets/extras/carbon-fibre-package.webp";
import performanceImage from "../assets/extras/performance-package.webp";
import ambientLightingImage from "../assets/extras/ambient-lighting-package.webp";
import heatedSeatsImage from "../assets/extras/heated-ventilated-seats.webp";

export interface ConfigurationBase {
    id: string,
    name: string,
    price: number,
}

export interface ColorOption extends ConfigurationBase {
    hex: string
}

export interface WheelOption extends ConfigurationBase {
    size: number
}

export interface ExtraOption extends ConfigurationBase {
    description: string;
    image: string;
}


export const colors: ColorOption[] = [
    {
        id: "obsidian-black",
        name: "Obsidian Black",
        price: 0,
        hex: "#242424"
    },
    {
        id: "liquid-silver",
        name: "Liquid Silver",
        price: 1800,
        hex: "#A9ACB1"
    },
    {
        id: "crimson-red",
        name: "Crimson Red",
        price: 2500,
        hex: "#782E3B"
    },
    {
        id: "champagne-gold",
        name: "Champagne Gold",
        price: 3200,
        hex: "#B5A183"
    }
]


export const wheels: WheelOption[] = [
    {
        id: "sport",
        name: "Sport",
        price: 0,
        size: 20
    },
    {
        id: "performance",
        name: "Performance",
        price: 2200,
        size: 21
    },
    {
        id: "forged",
        name: "Forged",
        price: 3200,
        size: 22
    }
]


export const interiors: ColorOption[] = [
    {
        id: "black-leather",
        name: "Black Leather",
        hex: "#242424",
        price: 0
    },
    {
        id: "cognac-leather",
        name: "Cognac Leather",
        hex: "#9C633E",
        price: 2800
    },
    {
        id: "alcantara",
        name: "Alcantara",
        hex: "#55585C",
        price: 3500
    }
]


export const extras: ExtraOption[] = [
    {
        id: "premium-sound-system",
        name: "Premium Sound System",
        price: 1800,
        description: "An immersive audio experience.",
        image: premiumSoundImage
    },
    {
        id: "carbon-fibre-package",
        name: "Carbon Fibre Package",
        price: 4500,
        description: "Lightweight materials. Refined detailing.",
        image: carbonFibreImage
    },
    {
        id: "performance-package",
        name: "Performance Package",
        price: 6500,
        description: "Engineered for a more dynamic drive.",
        image: performanceImage
    },
    {
        id: "ambient-lighting-package",
        name: "Ambient Lighting Package",
        price: 950,
        description: "A refined atmosphere for every journey.",
        image: ambientLightingImage
    },
    {
        id: "heated-ventilated-seats",
        name: "Heated & Ventilated Seats",
        price: 1600,
        description: "Exceptional comfort in every season.",
        image: heatedSeatsImage
    }
]