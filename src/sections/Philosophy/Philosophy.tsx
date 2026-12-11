import aurenGTInterior from "../../assets/images/auren-gt-interior.png";
import { Crosshair, Gem, Zap } from "lucide-react";
import "./Philosophy.css";

const values = [
    {
        icon: <Crosshair aria-hidden="true" />,
        name: "Precision",
        description: "Engineering without compromise."
    },
    {
        icon: <Gem aria-hidden="true" />,
        name: "Craftsmanship",
        description: "Every detail has a purpose."
    },
    {
        icon: <Zap aria-hidden="true" />,
        name: "Innovation",
        description: "Always looking forward."
    }
]


export default function Philosophy() {

    return (
        <section id="philosophy" className="philosophy">
            <div className="philosophy__main">
                <div className="philosophy__main-content">
                    <p className="philosophy__main-content-eyebrow">Our philosophy</p>
                    <h2 className="philosophy__main-content-title">Beyond performance.</h2>
                    <p className="philosophy__main-content-first-description">We believe true performance is not measured by speed alone, but by the emotion it creates.</p>
                    <p className="philosophy__main-content-second-description">Every AUREN is a balance of precision engineering, timeless design and uncompromising innovation.</p>
                </div>

                <img src={aurenGTInterior} alt="auren gt interior" className="philosophy__main-image"/>
            </div>

            <hr/>

            <div className="philosophy__values">
                {values.map(value => (<div key={value.name} className="philosophy__value">
                    {value.icon}
                    <p className="philosophy__value-name">{value.name}</p>
                    <p className="philosophy__value-description">{value.description}</p>
                </div>))}
            </div>
        </section>
    )
}