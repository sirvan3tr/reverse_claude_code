function SDB(A) {
    try {
        let Q = Buffer.from(A, "base64");
        return BA1(Q)
    } catch {
        return "image/png"
    }
}

