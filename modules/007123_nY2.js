function nY2(A) {
    return A.map((Q) => {
        let B = [],
            G = [],
            Z = [];
        for (let Y of Q.lines)
            if (Y.startsWith(" ")) B.push(Y.slice(1)), G.push(Y.slice(1)), Z.push(Y.slice(1));
            else if (Y.startsWith("-")) G.push(Y.slice(1));
        else if (Y.startsWith("+")) Z.push(Y.slice(1));
        return {
            old_string: G.join(`
`),
            new_string: Z.join(`
`),
            replace_all: !1
        }
    })
}

