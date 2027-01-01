const { createIncident } = require("./incident");
const { calculateRiskScore } = require("./riskEngine");
const { updateIncidentStatus } = require("./responseManager");
const { checkPermission } = require("./accessControl");

function reportIncident(role, data) {
    const permission = checkPermission(role, "create");

    if (!permission.allowed) {
        return { success: false, errors: [permission.message] };
    }

    const created = createIncident(data);

    if (!created.success) {
        return created;
    }

    const { score, riskLevel } = calculateRiskScore(created.incident);

    return {
        success: true,
        incident: { ...created.incident, score, riskLevel }
    };
}

function respondToIncident(role, incident, action) {
    const permission = checkPermission(role, "update");

    if (!permission.allowed) {
        return { success: false, message: permission.message };
    }

    const result = updateIncidentStatus(incident.status, action);

    if (!result.success) {
        return result;
    }

    return {
        success: true,
        incident: { ...incident, status: result.status }
    };
}

module.exports = { reportIncident, respondToIncident };