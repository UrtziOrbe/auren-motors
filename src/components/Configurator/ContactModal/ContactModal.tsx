import { useState, useRef, useEffect } from "react";
import type { FormEvent } from "react";

import { X, Check, ChevronRight } from "lucide-react";

import "./ContactModal.css";


type ContactModalProps = {
    isOpen: boolean;
    modelName: string;
    totalPrice: number;
    onClose: () => void;
};


type ContactFormData = {
    fullName: string;
    email: string;
    phone: string;
    message: string;
};


const initialFormData: ContactFormData = {
    fullName: "",
    email: "",
    phone: "",
    message: ""
};


export default function ContactModal({
    isOpen,
    modelName,
    totalPrice,
    onClose
}: ContactModalProps) {

    const dialogRef = useRef<HTMLDialogElement>(null);

    const [formData, setFormData] = useState<ContactFormData>(initialFormData);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [nameError, setNameError] = useState("");


    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        } else if (!isOpen && dialog.open) {
            dialog.close();
        }

    }, [isOpen]);


    function handleFieldChange(
        field: keyof ContactFormData,
        value: string
    ) {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));

        if (field === "fullName") {
            setNameError("");
        }
    }


    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!formData.fullName.trim()) {
            setNameError("Please enter your full name.");
            return;
        }

        setIsSubmitted(true);
    }


    function handleClose() {
        setFormData(initialFormData);
        setIsSubmitted(false);
        setNameError("");
        onClose();
    }


    return (
        <dialog
            ref={dialogRef}
            className="contact-modal"
            aria-labelledby="contact-modal-title"
            onCancel={event => {
                event.preventDefault();
                handleClose();
            }}
        >

            <div className="contact-modal__content">

                <header className="contact-modal__header">

                    <span className="contact-modal__eyebrow">
                        The AUREN experience
                    </span>

                    <button
                        type="button"
                        className="contact-modal__close"
                        onClick={handleClose}
                        aria-label="Close consultation form"
                    >
                        <X size={24} aria-hidden="true" />
                    </button>

                </header>


                {isSubmitted ? (

                    <div className="contact-modal__success">

                        <span className="contact-modal__success-icon">
                            <Check size={36} aria-hidden="true" />
                        </span>

                        <h2
                            id="contact-modal-title"
                            className="contact-modal__title"
                        >
                            Thank you for your interest.
                        </h2>

                        <p role="status">
                            Your consultation request has been
                            simulated successfully.
                        </p>

                        <p className="contact-modal__disclaimer">
                            AUREN is a concept brand.
                            No personal data has been sent.
                        </p>

                        <button
                            type="button"
                            className="contact-modal__submit"
                            onClick={handleClose}
                        >
                            Back to configuration
                        </button>

                    </div>

                ) : (

                    <>

                        <div className="contact-modal__intro">

                            <h2
                                id="contact-modal-title"
                                className="contact-modal__title"
                            >
                                Let's make it yours.
                            </h2>

                            <p>
                                Request a personal consultation
                                with an AUREN specialist.
                            </p>

                        </div>


                        <div className="contact-modal__configuration">

                            <span className="contact-modal__label">
                                Your configuration
                            </span>

                            <div className="contact-modal__configuration-info">

                                <span className="contact-modal__model">
                                    {modelName}
                                </span>

                                <span className="contact-modal__price">
                                    €{totalPrice.toLocaleString("en-US")}
                                </span>

                            </div>

                        </div>


                        <form
                            className="contact-modal__form"
                            onSubmit={handleSubmit}
                        >

                            <div className="contact-modal__field">

                                <label htmlFor="contact-name">
                                    Full name *
                                </label>

                                <input
                                    id="contact-name"
                                    name="fullName"
                                    type="text"
                                    placeholder="Your full name"
                                    autoComplete="name"
                                    required
                                    value={formData.fullName}
                                    onChange={event => handleFieldChange(
                                        "fullName",
                                        event.target.value
                                    )}
                                    aria-invalid={Boolean(nameError)}
                                    aria-describedby={
                                        nameError
                                            ? "contact-name-error"
                                            : undefined
                                    }
                                />

                                {nameError && (
                                    <span
                                        id="contact-name-error"
                                        className="contact-modal__error"
                                        role="alert"
                                    >
                                        {nameError}
                                    </span>
                                )}

                            </div>


                            <div className="contact-modal__field">

                                <label htmlFor="contact-email">
                                    Email address *
                                </label>

                                <input
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    placeholder="Your email address"
                                    autoComplete="email"
                                    required
                                    value={formData.email}
                                    onChange={event => handleFieldChange(
                                        "email",
                                        event.target.value
                                    )}
                                />

                            </div>


                            <div className="contact-modal__field">

                                <label htmlFor="contact-phone">
                                    Phone number (optional)
                                </label>

                                <input
                                    id="contact-phone"
                                    name="phone"
                                    type="tel"
                                    placeholder="Your phone number"
                                    autoComplete="tel"
                                    value={formData.phone}
                                    onChange={event => handleFieldChange(
                                        "phone",
                                        event.target.value
                                    )}
                                />

                            </div>


                            <div className="contact-modal__field">

                                <label htmlFor="contact-message">
                                    Message (optional)
                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    placeholder="How can we assist you?"
                                    rows={3}
                                    value={formData.message}
                                    onChange={event => handleFieldChange(
                                        "message",
                                        event.target.value
                                    )}
                                />

                            </div>


                            <button
                                type="submit"
                                className="contact-modal__submit"
                            >
                                Request consultation
                                <ChevronRight
                                    size={20}
                                    aria-hidden="true"
                                />
                            </button>

                        </form>


                        <p className="contact-modal__disclaimer">
                            Concept experience — no actual enquiries are sent.
                        </p>

                    </>

                )}

            </div>

        </dialog>
    );
}