const ALLOWED_SEVERITIES = [
    "low",
    "medium",
    "high",
    "critical"
];

const ALLOWED_SOURCES = [
    "email",
    "system",
    "manual"
];

function validateIncident(incident) {
    const errors = [];

    if (!incident || typeof incident !== "object" || Array.isArray(incident)) {
        return {
            valid: false,
            errors: ["Incident must be an object"]
        };
    }

    if (
        typeof incident.title !== "string" ||
        incident.title.trim().length === 0
    ) {
        errors.push("Incident title is required");
    }

    if (
        typeof incident.description !== "string" ||
        incident.description.trim().length < 10
    ) {
        errors.push("Description must contain at least 10 characters");
    }

    if (!ALLOWED_SEVERITIES.includes(incident.severity)) {
        errors.push("Invalid incident severity");
    }

    if (!ALLOWED_SOURCES.includes(incident.source)) {
        errors.push("Invalid incident source");
    }

    return {
        valid: errors.length === 0,
        errors
    };
}

function createIncident(incident) {
    const validation = validateIncident(incident);

    if (!validation.valid) {
        return {
            success: false,
            errors: validation.errors
        };
    }

    return {
        success: true,
        incident: {
            ...incident,
            status: "open"
        }
    };
}

module.exports = {
    validateIncident,
    createIncident
};