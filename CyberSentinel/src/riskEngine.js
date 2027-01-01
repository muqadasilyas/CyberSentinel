const VALID_SEVERITIES = ["low", "medium", "high", "critical"];

function calculateRiskScore(incident) {
    if (!incident || !VALID_SEVERITIES.includes(incident.severity)) {
        return {
            success: false,
            message: "Invalid incident severity"
        };
    }

    const riskScores = {
        low: 1,
        medium: 2,
        high: 3,
        critical: 4
    };

    const score = riskScores[incident.severity] * 25;

    let riskLevel;

    if (score >= 100) {
        riskLevel = "Critical";
    } else if (score >= 75) {
        riskLevel = "High";
    } else if (score >= 50) {
        riskLevel = "Medium";
    } else {
        riskLevel = "Low";
    }

    return {
        success: true,
        score,
        riskLevel
    };
}

module.exports = {
    calculateRiskScore
};