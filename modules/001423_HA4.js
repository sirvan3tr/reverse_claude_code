function HA4(A) {
    if (A === null) return "null";
    if (Array.isArray(A)) return "array";
    let Q = typeof A;
    if (["string", "number", "boolean", "object", "undefined"].includes(Q)) return Q;
    return "unknown"
}

