function G79({
    onSuccess: A,
    onCancel: Q
}) {
    let [B, G] = _4.useState({
        state: "starting"
    }), [Z] = _4.useState(() => new fxA), [Y, J] = _4.useState(""), [X, I] = _4.useState(0), [W, K] = _4.useState(!1), V = _4.useRef(new Set), H = KB(), D = Math.max(50, H.columns - B79.length - 4);
    x1(($, L) => {
        if (B.state === "error")
            if (L.return && B.toRetry) J(""), I(0), G({
                state: "about_to_retry",
                nextState: B.toRetry
            });
            else Q()
    });
    async function F($, L) {
        try {
            let [N, M] = $.split("#");
            if (!N || !M) {
                G({
                    state: "error",
                    message: "Invalid code. Please make sure the full code was copied",
                    toRetry: {
                        state: "waiting_for_login",
                        url: L
                    }
                });
                return
            }
            n("tengu_oauth_manual_entry", {}), Z.handleManualAuthCodeInput({
                authorizationCode: N,
                state: M
            })
        } catch (N) {
            t(N instanceof Error ? N : Error(String(N))), G({
                state: "error",
                message: N.message,
                toRetry: {
                    state: "waiting_for_login",
                    url: L
                }
            })
        }
    }
    let E = _4.useCallback(async () => {
        V.current.forEach(($) => clearTimeout($)), V.current.clear();
        try {
            let $ = await Z.startOAuthFlow(async (M) => {
                G({
                    state: "waiting_for_login",
                    url: M
                });
                let R = setTimeout(() => K(!0), 3000);
                V.current.add(R)
            }, {
                loginWithClaudeAi: !0,
                inferenceOnly: !0,
                expiresIn: 31536000
            });
            if (!oE()) await $I();
            G({
                state: "processing"
            });
            let L = xZA($);
            if (L.warning) n("tengu_oauth_storage_warning", {
                warning: L.warning
            });
            let N = setTimeout(() => {
                G({
                    state: "success",
                    token: $.accessToken
                });
                let M = setTimeout(() => {
                    A($.accessToken)
                }, 1000);
                V.current.add(M)
            }, 100);
            V.current.add(N)
        } catch ($) {
            let L = $.message;
            if (!oE()) await $I();
            G({
                state: "error",
                message: L,
                toRetry: {
                    state: "starting"
                }
            }), t($ instanceof Error ? $ : Error(String($))), n("tengu_oauth_error", {
                error: L
            })
        }
    }, [Z, A]);
    _4.useEffect(() => {
        if (B.state === "starting") E()
    }, [B.state, E]), _4.useEffect(() => {
        if (B.state === "about_to_retry") {
            if (!oE()) $I();
            let $ = setTimeout(() => {
                if (B.nextState.state === "waiting_for_login") K(!0);
                else K(!1);
                G(B.nextState)
            }, 500);
            V.current.add($)
        }
    }, [B]), _4.useEffect(() => {
        let $ = V.current;
        return () => {
            Z.cleanup(), $.forEach((L) => clearTimeout(L)), $.clear()
        }
    }, [Z]);

    function z() {
        switch (B.state) {
            case "starting":
                return _4.default.createElement(T, null, _4.default.createElement(b9, null), _4.default.createElement(C, null, "Starting authentication…"));
            case "waiting_for_login":
                return _4.default.createElement(T, {
                    flexDirection: "column",
                    gap: 1
                }, !W && _4.default.createElement(T, null, _4.default.createElement(b9, null), _4.default.createElement(C, null, "Opening browser to sign in with your Claude account…")), W && _4.default.createElement(T, null, _4.default.createElement(C, null, B79), _4.default.createElement(C6, {
                    value: Y,
                    onChange: J,
                    onSubmit: ($) => F($, B.url),
                    cursorOffset: X,
                    onChangeCursorOffset: I,
                    columns: D
                })));
            case "processing":
                return _4.default.createElement(T, null, _4.default.createElement(b9, null), _4.default.createElement(C, null, "Processing authentication…"));
            case "success":
                return _4.default.createElement(T, {
                    flexDirection: "column",
                    gap: 1
                }, _4.default.createElement(C, {
                    color: "success"
                }, "✓ Authentication token created successfully!"), _4.default.createElement(C, {
                    dimColor: !0
                }, "Using token for GitHub Actions setup…"));
            case "error":
                return _4.default.createElement(T, {
                    flexDirection: "column",
                    gap: 1
                }, _4.default.createElement(C, {
                    color: "error"
                }, "OAuth error: ", B.message), B.toRetry ? _4.default.createElement(C, {
                    dimColor: !0
                }, "Press Enter to try again, or any other key to cancel") : _4.default.createElement(C, {
                    dimColor: !0
                }, "Press any key to return to API key selection"));
            case "about_to_retry":
                return _4.default.createElement(T, {
                    flexDirection: "column",
                    gap: 1
                }, _4.default.createElement(C, {
                    color: "permission"
                }, "Retrying…"));
            default:
                return null
        }
    }
    return _4.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, B.state === "starting" && _4.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        paddingBottom: 1
    }, _4.default.createElement(C, {
        bold: !0
    }, "Create Authentication Token"), _4.default.createElement(C, {
        dimColor: !0
    }, "Creating a long-lived token for GitHub Actions")), B.state !== "success" && B.state !== "starting" && B.state !== "processing" && _4.default.createElement(T, {
        key: "header",
        flexDirection: "column",
        gap: 1,
        paddingBottom: 1
    }, _4.default.createElement(C, {
        bold: !0
    }, "Create Authentication Token"), _4.default.createElement(C, {
        dimColor: !0
    }, "Creating a long-lived token for GitHub Actions")), B.state === "waiting_for_login" && W && _4.default.createElement(T, {
        flexDirection: "column",
        key: "urlToCopy",
        gap: 1,
        paddingBottom: 1
    }, _4.default.createElement(T, {
        paddingX: 1
    }, _4.default.createElement(C, {
        dimColor: !0
    }, "Browser didn't open? Use the url below to sign in:")), _4.default.createElement(gk, null, _4.default.createElement(X9, {
        url: B.url
    }, _4.default.createElement(C, {
        dimColor: !0
    }, B.url)))), _4.default.createElement(T, {
        paddingLeft: 1,
        flexDirection: "column",
        gap: 1
    }, z()))
}
