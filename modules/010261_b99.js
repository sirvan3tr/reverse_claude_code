function b99() {
    let A = process.env.BASH_MAX_TIMEOUT_MS;
    if (A) {
        let Q = parseInt(A, 10);
        if (!isNaN(Q) && Q > 0) return Math.max(Q, SV1())
    }
    return Math.max(600000, SV1())
}

