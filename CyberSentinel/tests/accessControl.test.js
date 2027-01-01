const { checkPermission } = require("../src/accessControl");

describe("CyberSentinel Access Control", () => {

    test.each([
        ["admin", "view"],
        ["admin", "create"],
        ["admin", "update"],
        ["admin", "delete"],
        ["analyst", "view"],
        ["analyst", "create"],
        ["analyst", "update"],
        ["viewer", "view"]
    ])(
        "should allow %s to perform %s",
        (role, action) => {

            const result = checkPermission(role, action);

            expect(result).toEqual({
                allowed: true,
                message: "Permission granted"
            });
        }
    );

    test.each([
        ["analyst", "delete"],
        ["viewer", "create"],
        ["viewer", "update"],
        ["viewer", "delete"]
    ])(
        "should deny %s from performing %s",
        (role, action) => {

            const result = checkPermission(role, action);

            expect(result).toEqual({
                allowed: false,
                message: "Permission denied"
            });
        }
    );

    test("should reject an invalid user role", () => {
        const result = checkPermission("guest", "view");

        expect(result).toEqual({
            allowed: false,
            message: "Invalid user role"
        });
    });

    test("should reject an empty role", () => {
        const result = checkPermission("", "view");

        expect(result.allowed).toBe(false);
    });

    test("should reject an invalid action", () => {
        const result = checkPermission("admin", "download");

        expect(result.allowed).toBe(false);
    });

    test("should reject a missing action", () => {
        const result = checkPermission("admin");

        expect(result.allowed).toBe(false);
    });

    test("should reject an action that is not a string", () => {
        const result = checkPermission("admin", 123);

        expect(result.allowed).toBe(false);
    });

});

test.each(["toString", "constructor", "__proto__"])(
    "rejects inherited property %s as a role",
    (role) => {
        expect(checkPermission(role, "view")).toEqual({
            allowed: false,
            message: "Invalid user role"
        });
    }
);