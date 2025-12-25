function x62(A, Q) {
    let B = [];
    for (let [G, Z] of Object.entries(Q)) {
        let Y = A[G];
        if (Z.required && (Y === void 0 || Y === "")) {
            B.push(`${Z.title||G} is required but not provided`);
            continue
        }
        if (Y === void 0 || Y === "") continue;
        if (Z.type === "string") {
            if (Array.isArray(Y)) {
                if (!Z.multiple) B.push(`${Z.title||G} must be a string, not an array`);
                else if (!Y.every((J) => typeof J === "string")) B.push(`${Z.title||G} must be an array of strings`)
            } else if (typeof Y !== "string") B.push(`${Z.title||G} must be a string`)
        } else if (Z.type === "number" && typeof Y !== "number") B.push(`${Z.title||G} must be a number`);
        else if (Z.type === "boolean" && typeof Y !== "boolean") B.push(`${Z.title||G} must be a boolean`);
        else if ((Z.type === "file" || Z.type === "directory") && typeof Y !== "string") B.push(`${Z.title||G} must be a path string`);
        if (Z.type === "number" && typeof Y === "number") {
            if (Z.min !== void 0 && Y < Z.min) B.push(`${Z.title||G} must be at least ${Z.min}`);
            if (Z.max !== void 0 && Y > Z.max) B.push(`${Z.title||G} must be at most ${Z.max}`)
        }
    }
    return {
        valid: B.length === 0,
        errors: B
    }
}
