function pK7() {
    let A = Ae(),
        Q = process.execArgv.some((G) => {
            if (A) return /--inspect(-brk)?/.test(G);
            else return /--inspect(-brk)?|--debug(-brk)?/.test(G)
        }),
        B = process.env.NODE_OPTIONS && /--inspect(-brk)?|--debug(-brk)?/.test(process.env.NODE_OPTIONS);
    try {
        return !!global.require("inspector").url() || Q || B
    } catch {
        return Q || B
    }
}

