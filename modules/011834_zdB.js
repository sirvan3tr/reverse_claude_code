function zdB(A, Q = 0, B) {
    let Y = jA().readFileSync(A, {
            encoding: "utf8"
        }).split(/\r?\n/),
        J = B !== void 0 && Y.length - Q > B ? Y.slice(Q, Q + B) : Y.slice(Q);
    return {
        content: J.join(`
`),
        lineCount: J.length,
        totalLines: Y.length
    }
}

