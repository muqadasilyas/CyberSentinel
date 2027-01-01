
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

    test.each(["low", "medium", "critical"])(
        "should accept %s severity",
        (severity) => {
            const incident = {
                title: "Security Alert",
                description: "Suspicious activity detected",
                severity,
                source: "system"
            };

            expect(validateIncident(incident).valid).toBe(true);
        }
    );

    test("should reject an invalid severity with an error", () => {
        const incident = {
            title: "Unauthorized Access",
            description: "Unauthorized login detected",
            severity: "extreme",
            source: "system"
        };

        const result = validateIncident(incident);

        expect(result.valid).toBe(false);
        expect(result.errors).toContain("Invalid incident severity");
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
        expect(result.errors).toContain("Incident title is required");
    });

    test("should reject a non-string title", () => {
        const incident = {
            title: 123,
            description: "Suspicious activity detected",
            severity: "high",
            source: "email"
        };

        expect(validateIncident(incident).valid).toBe(false);
    });

    test("should reject an invalid incident source", () => {
        const incident = {
            title: "Security Alert",
            description: "Suspicious activity detected",
            severity: "high",
            source: "unknown"
        };

        const result = validateIncident(incident);

        expect(result.valid).toBe(false);
        expect(result.errors).toContain("Invalid incident source");
    });

    test("should accept manual as a valid source", () => {
        const incident = {
            title: "Security Alert",
            description: "Suspicious activity detected",
            severity: "high",
            source: "manual"
        };

        expect(validateIncident(incident).valid).toBe(true);
    });

    test("should reject descriptions shorter than 10 characters", () => {
        const incident = {
            title: "Security Alert",
            description: "Short",
            severity: "high",
            source: "email"
        };

        const result = validateIncident(incident);

        expect(result.valid).toBe(false);
        expect(result.errors).toContain(
            "Description must contain at least 10 characters"
        );
    });

    test("should accept a description with exactly 10 characters", () => {
        const incident = {
            title: "Security Alert",
            description: "1234567890",
            severity: "high",
            source: "email"
        };

        expect(validateIncident(incident).valid).toBe(true);
    });

    test("should validate description length after trimming whitespace", () => {
        const incident = {
            title: "Security Alert",
            description: "   abcdefg",
            severity: "high",
            source: "email"
        };

        expect(validateIncident(incident).valid).toBe(false);
    });

    test("should reject non-string descriptions", () => {
        const incident = {
            title: "Security Alert",
            description: 12345,
            severity: "high",
            source: "email"
        };

        expect(validateIncident(incident).valid).toBe(false);
    });

    test.each([null, undefined, [], "invalid", 123])(
        "should reject invalid incident input: %s",
        (incident) => {
            const result = validateIncident(incident);

            expect(result).toEqual({
                valid: false,
                errors: ["Incident must be an object"]
            });
        }
    );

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

    test("should reject creation of an invalid incident", () => {
        const incident = {
            title: "",
            description: "Malicious file detected",
            severity: "critical",
            source: "system"
        };

        const result = createIncident(incident);

        expect(result.success).toBe(false);
        expect(result.errors).toContain("Incident title is required");
    });

});
