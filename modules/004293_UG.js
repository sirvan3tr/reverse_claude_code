function UG(A, Q) {
    let B = "ERROR.";
    if (A === null || A === void 0 ? void 0 : A.length) B += ` Scopes: ${Array.isArray(A)?A.join(", "):A}.`;
    return `${B} Error message: ${typeof Q==="string"?Q:Q.message}.`
}

