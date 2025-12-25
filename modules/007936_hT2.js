function hT2(A, Q) {
    let B = typeof A.value;
    if (B !== "bigint" && B !== "number" && B !== "boolean" && B !== "string") return {
        type: Array.isArray(A.value) ? "array" : "object"
    };
    if (Q.target === "openApi3") return {
        type: B === "bigint" ? "integer" : B,
        enum: [A.value]
    };
    return {
        type: B === "bigint" ? "integer" : B,
        const: A.value
    }
}

