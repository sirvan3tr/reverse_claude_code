var fJQ = U((bJQ) => {
    Object.defineProperty(bJQ, "__esModule", {
        value: !0
    });
    var yJQ = G6(),
        xJQ = CQ(),
        vJQ = "RewriteFrames",
        j_4 = (A = {}) => {
            let Q = A.root,
                B = A.prefix || "app:///",
                G = A.iteratee || ((J) => {
                    if (!J.filename) return J;
                    let X = /^[a-zA-Z]:\\/.test(J.filename) || J.filename.includes("\\") && !J.filename.includes("/"),
                        I = /^\//.test(J.filename);
                    if (X || I) {
                        let W = X ? J.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : J.filename,
                            K = Q ? xJQ.relative(Q, W) : xJQ.basename(W);
                        J.filename = `${B}${K}`
                    }
                    return J
                });

            function Z(J) {
                try {
                    return {
                        ...J,
                        exception: {
                            ...J.exception,
                            values: J.exception.values.map((X) => ({
                                ...X,
                                ...X.stacktrace && {
                                    stacktrace: Y(X.stacktrace)
                                }
                            }))
                        }
                    }
                } catch (X) {
                    return J
                }
            }

            function Y(J) {
                return {
                    ...J,
                    frames: J && J.frames && J.frames.map((X) => G(X))
                }
            }
            return {
                name: vJQ,
                setupOnce() {},
                processEvent(J) {
                    let X = J;
                    if (J.exception && Array.isArray(J.exception.values)) X = Z(X);
                    return X
                }
            }
        },
        kJQ = yJQ.defineIntegration(j_4),
        T_4 = yJQ.convertIntegrationFnToClass(vJQ, kJQ);
    bJQ.RewriteFrames = T_4;
    bJQ.rewriteFramesIntegration = kJQ
});
