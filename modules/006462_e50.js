function e50() {
    let A = jA(),
        Q = uTA();
    if (!A.existsSync(Q)) return null;
    let B = A.readFileSync(Q, {
            encoding: "utf-8"
        }),
        G = JSON.parse(B);
    return {
        version: typeof G?.version === "number" ? G.version : 1,
        data: G
    }
}

