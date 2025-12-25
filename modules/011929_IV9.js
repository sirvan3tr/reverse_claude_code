function IV9() {
    let A = fD1();
    try {
        let Q = TI7(A, "utf-8");
        return JSON.parse(Buffer.from(Q, "base64").toString("utf-8"))
    } catch {
        return null
    }
}
