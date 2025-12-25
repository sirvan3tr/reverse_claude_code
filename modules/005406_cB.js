function cB(A) {
    if (typeof A === "bigint") return A.toString() + "n";
    if (typeof A === "string") return `"${A}"`;
    return `${A}`
}

