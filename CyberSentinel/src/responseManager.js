const VALID_ACTIONS = [
    "investigate",
    "contain",
    "resolve"
];

function updateIncidentStatus(currentStatus, action) {
    if (!VALID_ACTIONS.includes(action)) {
        return {
            success: false,
            message: "Invalid response action"
        };
    }

    const transitions = {
        open: {
            investigate: "investigating"
        },
        investigating: {
            contain: "contained"
        },
        contained: {
            resolve: "resolved"
        }
    };

    const nextStatus = transitions[currentStatus]?.[action];

    if (!nextStatus) {
        return {
            success: false,
            message: "Invalid status transition"
        };
    }

    return {
        success: true,
        status: nextStatus
    };
}

module.exports = {
    updateIncidentStatus
};