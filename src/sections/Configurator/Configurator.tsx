import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import "./Configurator.css";

import { ChevronRight, ChevronLeft } from "lucide-react";

import { colors, wheels, interiors, extras } from "../../data/configuration";
import { vehicles } from "../../data/vehicles";

import ProgressBar from "../../components/Configurator/ProgressBar/ProgressBar";
import StepIndicator from "../../components/Configurator/StepIndicator/StepIndicator";
import ModelSelection from "../../components/Configurator/ConfiguratorSelections/0-ModelSelection/ModelSelection";
import ExteriorSelection from "../../components/Configurator/ConfiguratorSelections/1-ExteriorSelection/ExteriorSelection";
import WheelSelection from "../../components/Configurator/ConfiguratorSelections/2-WheelSelection/WheelSelection";
import InteriorSelection from "../../components/Configurator/ConfiguratorSelections/3-InteriorSelection/InteriorSelection";
import ExtraSelection from "../../components/Configurator/ConfiguratorSelections/4-ExtraSelection/ExtraSelection";
import ConfigurationSummary from "../../components/Configurator/ConfiguratorSelections/5-ConfigurationSummary/ConfigurationSummary";
import ContactModal from "../../components/Configurator/ContactModal/ContactModal";

const stepTitles = [
    "01 — Select your model",
    "02 — Choose your exterior colour",
    "03 — Choose your wheels",
    "04 — Personalise your interior",
    "05 — Select your optional equipment",
    "06 — Your configuration summary"
];

const navigationLabels = [
    { next: "", back: "" },
    { next: "Next: Wheels", back: "Back to model" },
    { next: "Next: Interior", back: "Back to exterior" },
    { next: "Next: Extras", back: "Back to wheels" },
    { next: "Next: Summary", back: "Back to interior" },
    { next: "", back: "Back to extras" }
];

type VehicleBuild = {
    modelId: string;
    colorId: string;
    wheelId: string;
    interiorId: string;
    extraIds: string[];
};

export default function Configurator() {
    const [searchParams, setSearchParams] = useSearchParams();

    const requestedModelId = searchParams.get("model");

    const requestedModel = vehicles.find(
        vehicle => vehicle.id === requestedModelId
    );
    const [currentStep, setCurrentStep] = useState(requestedModel ? 1 : 0);
    const [isContactOpen, setIsContactOpen] = useState(false);

    const [configuration, setConfiguration] = useState<VehicleBuild>(() => {
        const defaultConfiguration: VehicleBuild = {
            modelId: requestedModel?.id ?? "auren-gt",
            colorId: "obsidian-black",
            wheelId: "sport",
            interiorId: "black-leather",
            extraIds: []
        };

        try {
            const saved = localStorage.getItem("auren-configuration");

            if (!saved) return defaultConfiguration;

            const parsed = JSON.parse(saved);

            return {
                modelId: requestedModel?.id ??
                    (vehicles.find(v => v.id === parsed.modelId)?.id
                        ?? defaultConfiguration.modelId),

                colorId: colors.find(c => c.id === parsed.colorId)?.id
                    ?? defaultConfiguration.colorId,

                wheelId: wheels.find(w => w.id === parsed.wheelId)?.id
                    ?? defaultConfiguration.wheelId,

                interiorId: interiors.find(i => i.id === parsed.interiorId)?.id
                    ?? defaultConfiguration.interiorId,

                extraIds: Array.isArray(parsed.extraIds)
                    ? extras
                        .filter(extra => parsed.extraIds.includes(extra.id))
                        .map(extra => extra.id)
                    : []
            };
        } catch {
            return defaultConfiguration;
        }
    });

    const isConfigurationStarted = currentStep > 0;
    const isLastStep = currentStep === stepTitles.length - 1;

    const model = vehicles.find(
        vehicle => vehicle.id === configuration.modelId
    ) ?? vehicles[0];

    const color = colors.find(
        color => color.id === configuration.colorId
    ) ?? colors[0];

    const wheel = wheels.find(
        wheel => wheel.id === configuration.wheelId
    ) ?? wheels[0];

    const interior = interiors.find(
        interior => interior.id === configuration.interiorId
    ) ?? interiors[0];

    const selectedExtras = extras.filter(
        extra => configuration.extraIds.includes(extra.id)
    );

    const totalPrice = model.price + color.price + wheel.price + interior.price + (selectedExtras.reduce((acc, cur)=> (acc+cur.price),0));

    function handleNext() {
        setCurrentStep(prev =>
            prev >= stepTitles.length - 1 ? prev : prev + 1
        );
    }

    function handleBack() {
        setCurrentStep(prev => prev <= 0 ? prev : prev - 1);
    }

    function handleModelChange(id: string) {
        if (!vehicles.some(vehicle => vehicle.id === id)) return;

        setConfiguration(prev => ({
            ...prev,
            modelId: id
        }));

        if (searchParams.get("model") !== id) {
            const params = new URLSearchParams(searchParams);

            params.set("model", id);

            setSearchParams(params, { replace: true });
        }
    }

    function handleColorChange(id: string) {
        if (!colors.some(color => color.id === id)) return;

        setConfiguration(prev => ({
            ...prev,
            colorId: id
        }));
    }

    function handleWheelChange(id: string) {
        if (!wheels.some(wheel => wheel.id === id)) return;

        setConfiguration(prev => ({
            ...prev,
            wheelId: id
        }));
    }

    function handleInteriorChange(id: string) {
        if (!interiors.some(interior => interior.id === id)) return;

        setConfiguration(prev => ({
            ...prev,
            interiorId: id
        }));
    }

    function handleExtraToggle(id: string) {
        if (!extras.some(extra => extra.id === id)) return;

        setConfiguration(prev => {
            const selected = prev.extraIds.includes(id);

            if (selected) {
                return {
                    ...prev,
                    extraIds: prev.extraIds.filter(extraId => extraId !== id)
                };
            }

            return {
                ...prev,
                extraIds: [...prev.extraIds, id]
            };
        });
    }

    function handleContactOpen() {
        setIsContactOpen(true)
    }

    function handleContactClose() {
        setIsContactOpen(false)
    }

    useEffect(() => {
        try {
            localStorage.setItem(
                "auren-configuration",
                JSON.stringify(configuration)
            );
        } catch {
            // Keep the configurator functional if storage is unavailable.
        }
    }, [configuration]);

    return (
        <section id="configurator" className="configurator">
            <header className="configurator__header">
                <p className="configurator__header-eyebrow">
                    The configurator
                </p>

                <h1 className="configurator__header-title">
                    Make it yours.
                </h1>

                <p className="configurator__header-description">
                    Create an AUREN that reflects your individuality.
                </p>
            </header>

            <hr />

            <div className="configurator__body">

                {isConfigurationStarted && (
                    <>
                        <StepIndicator currentStep={currentStep} />
                        <hr />
                    </>
                )}

                <div className="configurator__content">

                    <div className="configurator__step-header">
                        {isConfigurationStarted && (
                            <p className="configurator__step-eyebrow">
                                {model.name} — Configuration
                            </p>
                        )}

                        <h2 className="configurator__step-title">
                            {stepTitles[currentStep]}
                        </h2>
                    </div>

                    {isConfigurationStarted && (
                        <ProgressBar currentStep={currentStep} />
                    )}
                    <div key={currentStep} className="configurator__step-content">
                        {(() => {
                            switch (currentStep) {
                                case 0:
                                    return (
                                        <ModelSelection
                                            onNext={handleNext}
                                            model={model}
                                            onModelChange={handleModelChange}
                                        />
                                    );

                                case 1:
                                    return (
                                        <ExteriorSelection
                                            color={color}
                                            wheel={wheel}
                                            modelId={model.id}
                                            onColorChange={handleColorChange}
                                        />
                                    );

                                case 2:
                                    return (
                                        <WheelSelection
                                            color={color}
                                            wheel={wheel}
                                            modelId={model.id}
                                            onWheelChange={handleWheelChange}
                                        />
                                    );

                                case 3:
                                    return (
                                        <InteriorSelection 
                                            interior={interior}
                                            onInteriorChange={handleInteriorChange}
                                        />
                                    );

                                case 4:
                                    return (
                                        <ExtraSelection
                                            selectedExtras={selectedExtras}
                                            onExtraToggle={handleExtraToggle}
                                        />
                                    );

                                case 5:
                                    return (
                                        <ConfigurationSummary model={model} color={color} wheel={wheel} interior={interior} selectedExtras={selectedExtras}/>
                                    );
                            }
                        })()}
                    </div>

                    {isConfigurationStarted && (
                        <>
                            <hr />

                            <div className="configurator__footer">

                                <div className="configurator__total">
                                    <span className="configurator__total-label">
                                        {isLastStep ? "Final" : "Estimated"} total
                                    </span>

                                    <span className="configurator__total-price">
                                        €{totalPrice.toLocaleString("en-US")}
                                    </span>
                                </div>

                                <div className="configurator__navigation">

                                    <button
                                        type="button"
                                        className="configurator__next"
                                        aria-haspopup={isLastStep ? "dialog" : undefined}
                                        onClick={isLastStep ? handleContactOpen : handleNext}
                                    >
                                        {isLastStep ? "Contact a specialist" : navigationLabels[currentStep].next}
                                        <ChevronRight size={20} aria-hidden="true" />
                                    </button>
                                    

                                    <button
                                        type="button"
                                        className="configurator__back"
                                        onClick={handleBack}
                                    >
                                        <ChevronLeft size={20} aria-hidden="true" />
                                        {navigationLabels[currentStep].back}
                                    </button>

                                </div>
                            </div>
                        </>
                    )}

                </div>
            </div>
            <ContactModal
                isOpen={isContactOpen}
                modelName={model.name}
                totalPrice={totalPrice}
                onClose={handleContactClose}
            />
        </section>
    );
}