const ROLE_PERMISSIONS = {
    admin: ["view", "create", "update", "delete"],
    analyst: ["view", "create", "update"],
    viewer: ["view"]
};

function checkPermission(role, action) {
    if (!Object.hasOwn(ROLE_PERMISSIONS, role)) {
        return {
            allowed: false,
            message: "Invalid user role"
        };
    }

    if (!ROLE_PERMISSIONS[role].includes(action)) {
        return {
            allowed: false,
            message: "Permission denied"
        };
    }

    return {
        allowed: true,
        message: "Permission granted"
    };
}

module.exports = {
    checkPermission
};