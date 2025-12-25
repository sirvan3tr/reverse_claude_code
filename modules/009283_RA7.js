function RA7(A) {
    let Q = A.match(jo2);
    if (!Q) return {
        cleanedStderr: A,
        cwdResetWarning: null
    };
    let B = Q[1] ?? null;
    return {
        cleanedStderr: A.replace(jo2, "").trim(),
        cwdResetWarning: B
    }
}

