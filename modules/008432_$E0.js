function $E0(A, Q, B) {
    let G = A.command.trim(),
        Z = FS(G).commandWithoutRedirections,
        J = (B === "exact" ? [G, Z] : [Z]).flatMap((X) => {
            return process.env.ENABLE_BASH_WRAPPER_MATCHING || process.env.ENABLE_BASH_ENV_VAR_MATCHING, [X]
        });
    return Array.from(Q.entries()).filter(([X]) => {
        let I = qE0(X);
        return J.some((W) => {
            switch (I.type) {
                case "exact":
                    return I.command === W;
                case "prefix":
                    switch (B) {
                        case "exact":
                            return I.prefix === W;
                        case "prefix":
                            if (W === I.prefix) return !0;
                            return W.startsWith(I.prefix + " ")
                    }
            }
        })
    }).map(([, X]) => X)
}

