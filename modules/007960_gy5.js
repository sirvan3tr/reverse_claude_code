function gy5(A, Q) {
    if (A.catchall._def.typeName !== "ZodNever") return i4(A.catchall._def, {
        ...Q,
        currentPath: [...Q.currentPath, "additionalProperties"]
    });
    switch (A.unknownKeys) {
        case "passthrough":
            return Q.allowedAdditionalProperties;
        case "strict":
            return Q.rejectedAdditionalProperties;
        case "strip":
            return Q.removeAdditionalStrategy === "strict" ? Q.allowedAdditionalProperties : Q.rejectedAdditionalProperties
    }
}

