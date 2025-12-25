function YW1(A) {
    if ("oneOf" in A) return A.oneOf.map((Q) => Q.const);
    if ("enum" in A) return A.enum;
    return []
}

