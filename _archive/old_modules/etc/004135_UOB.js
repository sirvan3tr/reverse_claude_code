var UOB, RX3 = (A = wOB) => function(B, ...G) {
        if (B.length === 1) return B[0];
        let Z = !1,
            Y = [],
            J = B.reduce((K, V, H) => {
                if (/[?#]/.test(V)) Z = !0;
                let D = G[H],
                    F = (Z ? encodeURIComponent : A)("" + D);
                if (H !== G.length && (D == null || typeof D === "object" && D.toString === Object.getPrototypeOf(Object.getPrototypeOf(D.hasOwnProperty ?? UOB) ?? UOB)?.toString)) F = D + "", Y.push({
                    start: K.length + V.length,
                    length: F.length,
                    error: `Value of type ${Object.prototype.toString.call(D).slice(8,-1)} is not a valid path parameter`
                });
                return K + V + (H === G.length ? "" : F)
            }, ""),
            X = J.split(/[?#]/, 1)[0],
            I = /(?<=^|\/)(?:\.|%2e){1,2}(?=\/|$)/gi,
            W;
        while ((W = I.exec(X)) !== null) Y.push({
            start: W.index,
            length: W[0].length,
            error: `Value "${W[0]}" can't be safely passed as a path parameter`
        });
        if (Y.sort((K, V) => K.start - V.start), Y.length > 0) {
            let K = 0,
                V = Y.reduce((H, D) => {
                    let F = " ".repeat(D.start - K),
                        E = "^".repeat(D.length);
                    return K = D.start + D.length, H + F + E
                }, "");
            throw new U2(`Path parameters result in path with invalid segments:
${Y.map((H)=>H.error).join(`
`)}
${J}
${V}`)
        }
        return J
    },
    no1;
