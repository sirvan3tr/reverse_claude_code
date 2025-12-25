function $K(A) {
    let Q = A.trim(),
        B = Q.toLowerCase(),
        G = B.endsWith("[1m]"),
        Z = G ? B.replace(/\[1m]$/i, "").trim() : B;
    if (xg1(Z)) switch (Z) {
        case "opusplan":
            return CM() + (G ? "[1m]" : "");
        case "sonnet":
            return CM() + (G ? "[1m]" : "");
        case "haiku":
            return UqA() + (G ? "[1m]" : "");
        case "opus":
            return H1A();
        default:
    }
    if (G) return Q.replace(/\[1m\]$/i, "").trim() + "[1m]";
    return Q
}

