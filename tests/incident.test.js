const {
    validateIncident,
    createIncident
} = require("../src/incident");

describe("CyberSentinel Incident Management", () => {

    test("should accept a valid security incident", () => {
        const incident = {
            title: "Phishing Attack",
            description: "Suspicious email detected",
            severity: "high",
            source: "email"
        };

        const result = validateIncident(incident);

        expect(result.valid).toBe(true);
        expect(result.errors).toHaveLength(0);
    });

    test("should reject an invalid severity", () => {
        const incident = {
            title: "Unauthorized Access",
            description: "Unauthorized login detected",
            severity: "extreme",
            source: "system"
        };

        const result = validateIncident(incident);

        expect(result.valid).toBe(false);
    });

    test("should reject an empty incident title", () => {
        const incident = {
            title: " ",
            description: "Suspicious activity detected",
            severity: "medium",
            source: "manual"
        };

        const result = validateIncident(incident);

        expect(result.valid).toBe(false);
    });

    test("should create an incident with open status", () => {
        const incident = {
            title: "Malware Detection",
            description: "Malicious file detected",
            severity: "critical",
            source: "system"
        };

        const result = createIncident(incident);

        expect(result.success).toBe(true);
        expect(result.incident.status).toBe("open");
    });

});