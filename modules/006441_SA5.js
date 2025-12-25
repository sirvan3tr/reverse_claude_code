function SA5(A) {
    let Q = jA(),
        B = L31();
    if (!Q.existsSync(B)) return null;
    try {
        let G = Q.readFileSync(B, {
                encoding: "utf-8"
            }),
            Y = JSON.parse(G)[A];
        if (!Y) return null;
        return a50(Y.installLocation)
    } catch {
        return null
    }
}

