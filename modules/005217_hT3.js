function hT3() {
    let A = {},
        Q = process.env.ANTHROPIC_CUSTOM_HEADERS;
    if (!Q) return A;
    let B = Q.split(/\n|\r\n/);
    for (let G of B) {
        if (!G.trim()) continue;
        let Z = G.match(/^\s*(.*?)\s*:\s*(.*?)\s*$/);
        if (Z) {
            let [, Y, J] = Z;
            if (Y && J !== void 0) A[Y] = J
        }
    }
    return A
}
