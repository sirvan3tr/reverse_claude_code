function oT3(A) {
    try {
        let Q = JSON.parse(A),
            B = JSON.stringify(Q),
            G = A.replace(/\s+/g, ""),
            Z = B.replace(/\s+/g, "");
        if (G !== Z) return A;
        return JSON.stringify(Q, null, 2)
    } catch {
        return A
    }
}

