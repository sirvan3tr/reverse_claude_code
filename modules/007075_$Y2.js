function $Y2(A) {
    if (!jA().existsSync(A)) return [];
    try {
        let Q = JSON.parse(jA().readFileSync(A, {
            encoding: "utf-8"
        }));
        return zJA.parse(Q)
    } catch (Q) {
        return t(Q instanceof Error ? Q : Error(String(Q))), []
    }
}

