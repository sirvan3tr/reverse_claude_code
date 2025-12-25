function bvA(A) {
    let Q = jA();
    try {
        if (!Q.existsSync(A)) return null;
        return Q.readFileSync(A, {
            encoding: "utf8"
        }).split(`
`)
    } catch {
        return null
    }
}

