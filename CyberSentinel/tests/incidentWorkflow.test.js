const {
    reportIncident,
    respondToIncident
} = require("../src/incidentWorkflow");

const data = {
    title: "Phishing Attack",
    description: "Suspicious email detected",
    severity: "high",
    source: "email"
};

describe("CyberSentinel Incident Workflow", () => {
    test("analyst reports an incident with a risk score", () => {
        expect(reportIncident("analyst", data)).toEqual({
            success: true,
            incident: { ...data, status: "open", score: 75, riskLevel: "High" }
        });
    });

    test("viewer cannot report an incident", () => {
        expect(reportIncident("viewer", data)).toEqual({
            success: false,
            errors: ["Permission denied"]
        });
    });

    test("invalid incident is not reported", () => {
        expect(reportIncident("admin", { ...data, severity: "extreme" })).toEqual({
            success: false,
            errors: ["Invalid incident severity"]
        });
    });

    test("incident moves through the full lifecycle", () => {
        let { incident } = reportIncident("admin", data);

        for (const [action, status] of [
            ["investigate", "investigating"],
            ["contain", "contained"],
            ["resolve", "resolved"]
        ]) {
            const result = respondToIncident("analyst", incident, action);
            expect(result).toEqual({
                success: true,
                incident: { ...incident, status }
            });
            incident = result.incident;
        }
    });

    test("viewer cannot update an incident", () => {
        expect(respondToIncident("viewer", { status: "open" }, "investigate"))
            .toEqual({ success: false, message: "Permission denied" });
    });

    test("a step cannot be skipped", () => {
        expect(respondToIncident("admin", { status: "open" }, "resolve"))
            .toEqual({ success: false, message: "Invalid status transition" });
    });
});