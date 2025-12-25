var lJQ = U((cJQ) => {
    Object.defineProperty(cJQ, "__esModule", {
        value: !0
    });
    var b_4 = G6(),
        pJQ = "Transaction",
        f_4 = () => {
            return {
                name: pJQ,
                setupOnce() {},
                processEvent(A) {
                    let Q = g_4(A);
                    for (let B = Q.length - 1; B >= 0; B--) {
                        let G = Q[B];
                        if (G.in_app === !0) {
                            A.transaction = u_4(G);
                            break
                        }
                    }
                    return A
                }
            }
        },
        h_4 = b_4.convertIntegrationFnToClass(pJQ, f_4);

    function g_4(A) {
        let Q = A.exception && A.exception.values && A.exception.values[0];
        return Q && Q.stacktrace && Q.stacktrace.frames || []
    }

    function u_4(A) {
        return A.module || A.function ? `${A.module||"?"}/${A.function||"?"}` : "<unknown>"
    }
    cJQ.Transaction = h_4
});
