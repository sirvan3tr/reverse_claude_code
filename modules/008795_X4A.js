function X4A(A) {
    let Q = jA();
    try {
        if (!Q.existsSync(A)) return null;
        let B = Q.readFileSync(A, {
            encoding: "utf8"
        });
        if (!B || B.trim() === "") return null;
        let G = JSON.parse(B);
        if (typeof G.pid !== "number" || !G.version || !G.execPath) return null;
        return G
    } catch {
        return null
    }
}

