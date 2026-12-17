"use strict";

/**
 * Input sanitization and customer form validation for Aurora Cycles.
 */
window.AuroraValidation = (function () {
    /**
     * Sanitize untrusted text input to strip HTML angle brackets and control characters.
     * Always pair with textContent when rendering into the DOM.
     * @param {unknown} value
     * @returns {string}
     */
    function sanitizeInput(value) {
        if (value === null || value === undefined) {
            return "";
        }

        return String(value)
            .replace(/[<>]/g, "")
            .replace(/[\u0000-\u001F\u007F]/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    /**
     * Validate customer order form fields and optional personalization text.
     * @param {object} rawData
     * @returns {{ isValid: boolean, errors: Record<string, string>, sanitized: object }}
     */
    function validateOrderForm(rawData) {
        const errors = {};

        const name = sanitizeInput(rawData.name);
        const email = sanitizeInput(rawData.email);
        const phone = sanitizeInput(rawData.phone);
        const showroom = sanitizeInput(rawData.showroom);
        const engraving = sanitizeInput(rawData.engraving);
        const notes = sanitizeInput(rawData.notes);

        // Name validation
        const namePattern = /^[a-zA-Z\s.'-]{2,80}$/;
        if (!name) {
            errors.name = "Please enter the customer's full name.";
        } else if (name.length < 2) {
            errors.name = "Full name must be at least 2 characters.";
        } else if (!namePattern.test(name)) {
            errors.name = "Name may only contain letters, spaces, periods, hyphens, or apostrophes.";
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!email) {
            errors.email = "Please enter an email address.";
        } else if (!emailPattern.test(email)) {
            errors.email = "Please enter a valid email address (e.g., name@example.com).";
        }

        // Phone validation (7 to 15 digits, allowing +, spaces, hyphens, parentheses)
        const phoneDigits = phone.replace(/\D/g, "");
        const phonePattern = /^\+?[0-9\s()-]{7,20}$/;
        if (!phone) {
            errors.phone = "Please enter a phone number.";
        } else if (!phonePattern.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
            errors.phone = "Please enter a valid phone number with 7 to 15 digits.";
        }

        // Showroom / Delivery preference validation
        if (!showroom) {
            errors.showroom = "Please select a showroom or delivery preference.";
        }

        // Optional engraving validation
        if (engraving.length > 24) {
            errors.engraving = "Frame engraving must be 24 characters or fewer.";
        }

        // Optional notes validation
        if (notes.length > 300) {
            errors.notes = "Fitting notes must be 300 characters or fewer.";
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors,
            sanitized: {
                name,
                email,
                phone,
                showroom,
                engraving,
                notes
            }
        };
    }

    return {
        sanitizeInput,
        validateOrderForm
    };
})();
