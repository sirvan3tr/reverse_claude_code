function SV1() {
    let A = process.env.BASH_DEFAULT_TIMEOUT_MS;
    if (A) {
        let Q = parseInt(A, 10);
        if (!isNaN(Q) && Q > 0) return Q
    }
    return 120000
}

