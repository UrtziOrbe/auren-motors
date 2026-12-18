import "./ProgressBar.css";

type ProgressBarProp = {
    currentStep: number
}

export default function ProgressBar({currentStep}: ProgressBarProp) {

    const progress = currentStep/5*100;

    return (
        <div className="progress-bar">
            <progress
                className="progress-bar__track"
                max={100}
                value={progress}
                aria-label="Configuration progress"
            />
            <span className="progress-bar__percentage">
                {progress}%
            </span>
        </div>
    );
}