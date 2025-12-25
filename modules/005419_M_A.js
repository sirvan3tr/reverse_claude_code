function M_A(A) {
    if (Array.isArray(A)) return "array";
    if (typeof A === "string") return "string";
    return "unknown"
}

