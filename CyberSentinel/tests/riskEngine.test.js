const { calculateRiskScore } = require("../src/riskEngine");

describe("CyberSentinel Risk Engine", () => {

    test.each([
        ["low", 25, "Low"],
        ["medium", 50, "Medium"],
        ["high", 75, "High"],
        ["critical", 100, "Critical"]
    ])(
        "should calculate %s severity correctly",
        (severity, expectedScore, expectedLevel) => {

            const result = calculateRiskScore({ severity });

            expect(result).toEqual({
                success: true,
                score: expectedScore,
                riskLevel: expectedLevel
            });
        }
    );

    test("should reject an invalid severity", () => {
        const result = calculateRiskScore({
            severity: "extreme"
        });

        expect(result).toEqual({
            success: false,
            message: "Invalid incident severity"
        });
    });

    test("should reject a missing incident", () => {
        const result = calculateRiskScore(null);

        expect(result.success).toBe(false);
    });

    test("should reject an undefined incident", () => {
        const result = calculateRiskScore(undefined);

        expect(result.success).toBe(false);
    });

    test("should reject an incident without severity", () => {
        const result = calculateRiskScore({});

        expect(result.success).toBe(false);
    });

});