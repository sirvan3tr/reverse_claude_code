var $O1 = U((yYQ) => {
    var {
        _optionalChain: SYQ
    } = CQ();
    Object.defineProperty(yYQ, "__esModule", {
        value: !0
    });
    var m5A = G6(),
        xYQ = CQ();

    function gM4(A = {}) {
        return function({
            path: Q,
            type: B,
            next: G,
            rawInput: Z
        }) {
            let Y = SYQ([m5A.getClient, "call", (W) => W(), "optionalAccess", (W) => W.getOptions, "call", (W) => W()]),
                J = m5A.getCurrentScope().getTransaction();
            if (J) {
                J.updateName(`trpc/${Q}`), J.setAttribute(m5A.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, "route"), J.op = "rpc.server";
                let W = {
                    procedure_type: B
                };
                if (A.attachRpcInput !== void 0 ? A.attachRpcInput : SYQ([Y, "optionalAccess", (K) => K.sendDefaultPii])) W.input = xYQ.normalize(Z);
                J.setContext("trpc", W)
            }

            function X(W) {
                if (!W.ok) m5A.captureException(W.error, {
                    mechanism: {
                        handled: !1,
                        data: {
                            function: "trpcMiddleware"
                        }
                    }
                })
            }
            let I;
            try {
                I = G()
            } catch (W) {
                throw m5A.captureException(W, {
                    mechanism: {
                        handled: !1,
                        data: {
                            function: "trpcMiddleware"
                        }
                    }
                }), W
            }
            if (xYQ.isThenable(I)) Promise.resolve(I).then((W) => {
                X(W)
            }, (W) => {
                m5A.captureException(W, {
                    mechanism: {
                        handled: !1,
                        data: {
                            function: "trpcMiddleware"
                        }
                    }
                })
            });
            else X(I);
            return I
        }
    }
    yYQ.trpcMiddleware = gM4
});
