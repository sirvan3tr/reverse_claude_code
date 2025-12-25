function lEB(A) {
    let Q = `${pEB}T${cEB(A)}`,
        B = [];
    if (B.push(A.local ? "Z?" : "Z"), A.offset) B.push("([+-]\\d{2}:?\\d{2})");
    return Q = `${Q}(${B.join("|")})`, new RegExp(`^${Q}$`)
}

