var xh = U((Re4) => {
    var Oe4 = eCQ(),
        A$Q = "content-length";

    function Q$Q(A) {
        return (Q) => async (B) => {
            let G = B.request;
            if (Oe4.HttpRequest.isInstance(G)) {
                let {
                    body: Z,
                    headers: Y
                } = G;
                if (Z && Object.keys(Y).map((J) => J.toLowerCase()).indexOf(A$Q) === -1) try {
                    let J = A(Z);
                    G.headers = {
                        ...G.headers,
                        [A$Q]: String(J)
                    }
                } catch (J) {}
            }
            return Q({
                ...B,
                request: G
            })
        }
    }
    var B$Q = {
            step: "build",
            tags: ["SET_CONTENT_LENGTH", "CONTENT_LENGTH"],
            name: "contentLengthMiddleware",
            override: !0
        },
        Me4 = (A) => ({
            applyToStack: (Q) => {
                Q.add(Q$Q(A.bodyLengthChecker), B$Q)
            }
        });
    Re4.contentLengthMiddleware = Q$Q;
    Re4.contentLengthMiddlewareOptions = B$Q;
    Re4.getContentLengthPlugin = Me4
});
