function NfA(A) {
    if (!A) return "local";
    if (!u50.options.includes(A)) throw Error(`Invalid scope: ${A}. Must be one of: ${u50.options.join(", ")}`);
    return A
}

