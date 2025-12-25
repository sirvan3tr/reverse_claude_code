function Dl2({
    onPaste: A,
    onInput: Q,
    onImagePaste: B
}) {
    let [G, Z] = E_.default.useState({
        chunks: [],
        timeoutId: null
    }), [Y, J] = E_.default.useState(!1), X = E_.default.useRef(!1), I = E_.default.useRef(!1), W = E_.default.useRef(!1), K = E_.default.useRef(!0), V = E_.default.useMemo(() => kQ() === "macos", []);
    E_.default.useEffect(() => {
        return () => {
            K.current = !1
        }
    }, []);
    let H = E_.default.useCallback(() => {
            if (!B || !K.current) return;
            QA1().then(($) => {
                if ($ && K.current) B($.base64, $.mediaType, $.dimensions)
            }).catch(($) => {
                if (K.current) t($)
            }).finally(() => {
                if (K.current) J(!1)
            })
        }, [B]),
        D = RYA(H, Os5),
        F = E_.default.useCallback(($) => {
            if ($) clearTimeout($);
            return setTimeout(() => {
                Z(({
                    chunks: L
                }) => {
                    let N = L.join("").replace(/\[I$/, "").replace(/\[O$/, "");
                    if (B && Li1(N)) {
                        let M = /\/TemporaryItems\/.*screencaptureui.*\/Screenshot/i.test(N);
                        return vDB(N).then((R) => {
                            if (R) B(R.base64, R.mediaType, R.dimensions);
                            else if (M && V) D();
                            else {
                                if (A) A(N);
                                J(!1)
                            }
                        }), {
                            chunks: [],
                            timeoutId: null
                        }
                    }
                    if (V && B && N.length === 0) return D(), {
                        chunks: [],
                        timeoutId: null
                    };
                    if (A) A(N);
                    return J(!1), {
                        chunks: [],
                        timeoutId: null
                    }
                })
            }, Ms5)
        }, [D, V, B, A]),
        {
            stdin: E
        } = xi();
    return E_.default.useEffect(() => {
        if (!E) return;
        let $ = (L) => {
            let N = L.toString();
            if (N.includes("\x1B[200~")) J(!0), X.current = !0, I.current = !1, W.current = !1;
            if (X.current && !W.current) {
                if (N.replaceAll("\x1B[200~", "").replaceAll("\x1B[201~", "").replaceAll("\x1B[I", "").replaceAll("\x1B[O", "").replace(/\[[IO]$/, "").length > 0) W.current = !0
            }
            if (N.includes("\x1B[201~")) {
                if (!W.current) J(!1);
                if (V && X.current && !W.current && B) D();
                if (X.current = !1, I.current = !1, !W.current) Z((M) => {
                    if (M.timeoutId) clearTimeout(M.timeoutId);
                    return {
                        chunks: [],
                        timeoutId: null
                    }
                });
                W.current = !1
            }
        };
        return E.on("data", $), () => {
            E.off("data", $), J(!1)
        }
    }, [E, B, D, V]), {
        wrappedOnInput: ($, L) => {
            if (X.current) I.current = !0;
            let N = Li1($);
            if (A && ($.length > AA1 || G.timeoutId || N || Y)) {
                Z(({
                    chunks: R,
                    timeoutId: j
                }) => {
                    return {
                        chunks: [...R, $],
                        timeoutId: F(j)
                    }
                });
                return
            }
            if (Q($, L), $.length > 10) J(!1)
        },
        pasteState: G,
        isPasting: Y
    }
}
