const {
    updateIncidentStatus
} = require("../src/responseManager");

describe("CyberSentinel Response Manager", () => {

    test.each([
        ["open", "investigate", "investigating"],
        ["investigating", "contain", "contained"],
        ["contained", "resolve", "resolved"]
    ])(
        "should transition %s status using %s action",
        (currentStatus, action, expectedStatus) => {

            const result = updateIncidentStatus(
                currentStatus,
                action
            );

            expect(result).toEqual({
                success: true,
                status: expectedStatus
            });
        }
    );

    test("should reject an invalid action", () => {
        const result = updateIncidentStatus(
            "open",
            "delete"
        );

        expect(result).toEqual({
            success: false,
            message: "Invalid response action"
        });
    });

    test("should reject an invalid status transition", () => {
        const result = updateIncidentStatus(
            "open",
            "resolve"
        );

        expect(result).toEqual({
            success: false,
            message: "Invalid status transition"
        });
    });

    test("should reject an unknown current status", () => {
        const result = updateIncidentStatus(
            "unknown",
            "investigate"
        );

        expect(result.success).toBe(false);
    });

    test("should reject an empty action", () => {
        const result = updateIncidentStatus(
            "open",
            ""
        );

        expect(result.success).toBe(false);
    });

    test("should reject a missing action", () => {
        const result = updateIncidentStatus("open");

        expect(result.success).toBe(false);
    });

    test("should reject an action that is not a string", () => {
        const result = updateIncidentStatus("open", 123);

        expect(result.success).toBe(false);
    });

});