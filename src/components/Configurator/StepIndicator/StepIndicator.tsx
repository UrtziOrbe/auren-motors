import { Check } from "lucide-react";
import "./StepIndicator.css";

type StepIndicatorProp = {
    currentStep: number
}

const stepLabels = [
    "Model",
    "Exterior colour",
    "Wheels",
    "Interior",
    "Optional equipment",
    "Summary"
];

export default function StepIndicator({currentStep}: StepIndicatorProp) {

    return (
        <div className="step-indicator">
            <p className="step-indicator__tagline">Your configuration</p>
            <ul className="step-indicator__list">
                {stepLabels.map((label, index)=> {
                    let status;

                    if (index === currentStep) {
                        status = "active";
                    } else if (index < currentStep) {
                        status = "completed"
                    } else {
                        status = "pending"
                    }
                    
                    return (
                        <li key={label} className={`step-indicator__step step-indicator__step--${status}`}>
                            <span className="step-indicator__circle">{status === "completed" ? <Check size="1.2em" strokeWidth={2} aria-hidden="true" /> : "0"+(index+1)}</span>
                            <div className="step-indicator__content">
                                <span className="step-indicator__label">{label}</span>
                                {status === "active" && <span className="step-indicator__label-progress">In progress</span>}
                            </div>
                        </li>
                        )
                })}
            </ul>
        </div>
    )
}