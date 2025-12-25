var rZ9 = O(() => {
    m6();
    bA();
    MZ();
    xH1();
    k4();
    C8();
    Vk();
    c4();
    mbA();
    cL0();
    KZ();
    NK();
    o0();
    kH1();
    I8 = l(JA(), 1);
    _77 = {
        type: "local-jsx",
        name: "resume",
        description: "Resume a conversation",
        get argumentHint() {
            return Ym() ? "[session-id or title]" : "[session-id]"
        },
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, Q, B) {
            v9("resume");
            let G = async (W, K, V) => {
                await Q.resume?.(W, K, V), A(void 0, {
                    display: "skip"
                })
            }, Z = B?.trim();
            if (!Z) return I8.createElement(R77, {
                key: Date.now(),
                onDone: A,
                onResume: G
            });
            let Y = await Bn(nQ()),
                J = await ya(Y);
            if (J.length === 0) return I8.createElement(nL0, {
                message: "No conversations found to resume.",
                args: Z,
                onDone: () => A("No conversations found to resume.")
            });
            let X = J$(Z);
            if (X) {
                let W = J.filter((K) => rJ(K) === X).sort((K, V) => V.modified.getTime() - K.modified.getTime());
                if (W.length > 0) {
                    let K = W[0],
                        V = RR(K) ? await HP(K) : K;
                    return G(X, V, "slash_command_session_id"), null
                }
            }
            if (Ym()) {
                let W = await FWA(Z, {
                    exact: !0
                });
                if (W.length === 1) {
                    let K = W[0],
                        V = rJ(K);
                    if (V) {
                        let H = RR(K) ? await HP(K) : K;
                        return G(V, H, "slash_command_title"), null
                    }
                }
                if (W.length > 1) {
                    let K = aZ9({
                        resultType: "multipleMatches",
                        arg: Z,
                        count: W.length
                    });
                    return I8.createElement(nL0, {
                        message: K,
                        args: Z,
                        onDone: () => A(K)
                    })
                }
            }
            let I = aZ9({
                resultType: "sessionNotFound",
                arg: Z
            });
            return I8.createElement(nL0, {
                message: I,
                args: Z,
                onDone: () => A(I)
            })
        },
        userFacingName() {
            return "resume"
        }
    }, oZ9 = _77
});
