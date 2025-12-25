function Fr({
    onDone: A,
    startingMessage: Q,
    mode: B = "login",
    forceLoginMethod: G
}) {
    let Z = zQ() || {},
        Y = G ?? Z.forceLoginMethod,
        J = Z.forceLoginOrgUUID,
        X = Y === "claudeai" ? "Login method pre-selected: Subscription Plan (Claude Pro/Max)" : Y === "console" ? "Login method pre-selected: API Usage Billing (Anthropic Console)" : null,
        [I, W] = P2.useState(() => {
            if (B === "setup-token") return {
                state: "ready_to_start"
            };
            if (Y === "claudeai" || Y === "console") return {
                state: "ready_to_start"
            };
            return {
                state: "idle"
            }
        }),
        [K, V] = P2.useState(""),
        [H, D] = P2.useState(0),
        [F] = P2.useState(() => new fxA),
        [E, z] = P2.useState(() => {
            return B === "setup-token" || Y === "claudeai"
        }),
        [$, L] = P2.useState(!1),
        N = KB().columns - Jj2.length - 1;
    P2.useEffect(() => {
        if (Y === "claudeai") n("tengu_oauth_claudeai_forced", {});
        else if (Y === "console") n("tengu_oauth_console_forced", {})
    }, [Y]), P2.useEffect(() => {
        if (I.state === "about_to_retry") setTimeout(() => {
            W(I.nextState)
        }, 1000)
    }, [I]), x1(async (b, S) => {
        if (S.return) {
            if (I.state === "success" && B !== "setup-token") n("tengu_oauth_success", {
                loginWithClaudeAi: E
            }), A();
            else if (I.state === "error" && I.toRetry) V(""), W({
                state: "about_to_retry",
                nextState: I.toRetry
            })
        }
    });
    async function M(b, S) {
        try {
            let [u, g] = b.split("#");
            if (!u || !g) {
                W({
                    state: "error",
                    message: "Invalid code. Please make sure the full code was copied",
                    toRetry: {
                        state: "waiting_for_login",
                        url: S
                    }
                });
                return
            }
            n("tengu_oauth_manual_entry", {}), F.handleManualAuthCodeInput({
                authorizationCode: u,
                state: g
            })
        } catch (u) {
            t(u instanceof Error ? u : Error(String(u))), W({
                state: "error",
                message: u.message,
                toRetry: {
                    state: "waiting_for_login",
                    url: S
                }
            })
        }
    }
    let R = P2.useCallback(async () => {
            try {
                n("tengu_oauth_flow_start", {
                    loginWithClaudeAi: E
                });
                let b = await F.startOAuthFlow(async (u) => {
                        W({
                            state: "waiting_for_login",
                            url: u
                        }), setTimeout(() => L(!0), 3000)
                    }, {
                        loginWithClaudeAi: E,
                        inferenceOnly: B === "setup-token",
                        expiresIn: B === "setup-token" ? 31536000 : void 0,
                        orgUUID: J
                    }).catch((u) => {
                        let g = u.message.includes("Token exchange failed");
                        throw W({
                            state: "error",
                            message: g ? "Failed to exchange authorization code for access token. Please try again." : u.message,
                            toRetry: B === "setup-token" ? {
                                state: "ready_to_start"
                            } : {
                                state: "idle"
                            }
                        }), n("tengu_oauth_token_exchange_error", {
                            error: u.message
                        }), u
                    }),
                    S = xZA(b);
                if (S.warning) n("tengu_oauth_storage_warning", {
                    warning: S.warning
                });
                if (B === "setup-token") W({
                    state: "success",
                    token: b.accessToken
                });
                else if (await GIQ(b.accessToken).catch((u) => {
                        throw W({
                            state: "error",
                            message: "Failed to fetch user roles: " + u.message,
                            toRetry: {
                                state: "idle"
                            }
                        }), n("tengu_oauth_user_roles_error", {
                            error: u.message
                        }), u
                    }), Ch(b.scopes)) await rlQ(), bY1(), W({
                    state: "success"
                }), R9A({
                    message: "Claude Code login successful",
                    notificationType: "auth_success"
                }), HH0();
                else if (W({
                        state: "creating_api_key"
                    }), await ZIQ(b.accessToken).catch((g) => {
                        throw W({
                            state: "error",
                            message: "Failed to create API key: " + g.message,
                            toRetry: {
                                state: "idle"
                            }
                        }), n("tengu_oauth_api_key_error", {
                            error: g.message
                        }), g
                    })) bY1(), W({
                    state: "success"
                }), R9A({
                    message: "Claude Code login successful",
                    notificationType: "auth_success"
                }), HH0();
                else W({
                    state: "error",
                    message: "Unable to create API key. The server accepted the request but didn't return a key.",
                    toRetry: {
                        state: "idle"
                    }
                }), n("tengu_oauth_api_key_error", {
                    error: "server_returned_no_key"
                })
            } catch (b) {
                let S = b.message;
                n("tengu_oauth_error", {
                    error: S
                })
            }
        }, [F, L, E, B, J]),
        j = P2.useRef(!1);
    P2.useEffect(() => {
        if (I.state === "ready_to_start" && !j.current) j.current = !0, process.nextTick(() => {
            R(), j.current = !1
        })
    }, [I.state, R]), P2.useEffect(() => {
        if (B === "setup-token" && I.state === "success") {
            let b = setTimeout(async () => {
                n("tengu_oauth_success", {
                    loginWithClaudeAi: E
                }), A()
            }, 500);
            return () => clearTimeout(b)
        }
    }, [B, I, E, A]), P2.useEffect(() => {
        return () => {
            F.cleanup()
        }
    }, [F]);

    function P() {
        switch (I.state) {
            case "idle":
                return P2.default.createElement(T, {
                    flexDirection: "column",
                    gap: 1,
                    marginTop: 1
                }, P2.default.createElement(C, {
                    bold: !0
                }, Q ? Q : "Claude Code can be used with your Claude subscription or billed based on API usage through your Console account."), P2.default.createElement(C, null, "Select login method:"), P2.default.createElement(T, null, P2.default.createElement(x0, {
                    options: [{
                        label: P2.default.createElement(C, null, "Claude account with subscription ·", " ", P2.default.createElement(C, {
                            dimColor: !0
                        }, "Pro, Max, Team, or Enterprise"), `
`),
                        value: "claudeai"
                    }, {
                        label: P2.default.createElement(C, null, "Anthropic Console account ·", " ", P2.default.createElement(C, {
                            dimColor: !0
                        }, "API usage billing"), `
`),
                        value: "console"
                    }],
                    onCancel: () => {},
                    onChange: (b) => {
                        if (W({
                                state: "ready_to_start"
                            }), b === "claudeai") n("tengu_oauth_claudeai_selected", {}), z(!0);
                        else n("tengu_oauth_console_selected", {}), z(!1)
                    }
                })));
            case "waiting_for_login":
                return P2.default.createElement(T, {
                    flexDirection: "column",
                    gap: 1
                }, X && P2.default.createElement(T, null, P2.default.createElement(C, {
                    dimColor: !0
                }, X)), !$ && P2.default.createElement(T, null, P2.default.createElement(b9, null), P2.default.createElement(C, null, "Opening browser to sign in…")), $ && P2.default.createElement(T, null, P2.default.createElement(C, null, Jj2), P2.default.createElement(C6, {
                    value: K,
                    onChange: V,
                    onSubmit: (b) => M(b, I.url),
                    cursorOffset: H,
                    onChangeCursorOffset: D,
                    columns: N
                })));
            case "creating_api_key":
                return P2.default.createElement(T, {
                    flexDirection: "column",
                    gap: 1
                }, P2.default.createElement(T, null, P2.default.createElement(b9, null), P2.default.createElement(C, null, "Creating API key for Claude Code…")));
            case "about_to_retry":
                return P2.default.createElement(T, {
                    flexDirection: "column",
                    gap: 1
                }, P2.default.createElement(C, {
                    color: "permission"
                }, "Retrying…"));
            case "success":
                return P2.default.createElement(T, {
                    flexDirection: "column"
                }, B === "setup-token" && I.token ? null : P2.default.createElement(P2.default.Fragment, null, Y3()?.emailAddress ? P2.default.createElement(C, {
                    dimColor: !0
                }, "Logged in as", " ", P2.default.createElement(C, null, Y3()?.emailAddress)) : null, P2.default.createElement(C, {
                    color: "success"
                }, "Login successful. Press ", P2.default.createElement(C, {
                    bold: !0
                }, "Enter"), " to continue…")));
            case "error":
                return P2.default.createElement(T, {
                    flexDirection: "column",
                    gap: 1
                }, P2.default.createElement(C, {
                    color: "error"
                }, "OAuth error: ", I.message), I.toRetry && P2.default.createElement(T, {
                    marginTop: 1
                }, P2.default.createElement(C, {
                    color: "permission"
                }, "Press ", P2.default.createElement(C, {
                    bold: !0
                }, "Enter"), " to retry.")));
            default:
                return null
        }
    }
    return P2.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, I.state === "waiting_for_login" && $ && P2.default.createElement(T, {
        flexDirection: "column",
        key: "urlToCopy",
        gap: 1,
        paddingBottom: 1
    }, P2.default.createElement(T, {
        paddingX: 1
    }, P2.default.createElement(C, {
        dimColor: !0
    }, "Browser didn't open? Use the url below to sign in:")), P2.default.createElement(gk, null, P2.default.createElement(X9, {
        url: I.url
    }, P2.default.createElement(C, {
        dimColor: !0
    }, I.url)))), B === "setup-token" && I.state === "success" && I.token && P2.default.createElement(T, {
        key: "tokenOutput",
        flexDirection: "column",
        gap: 1,
        paddingTop: 1
    }, P2.default.createElement(C, {
        color: "success"
    }, "✓ Long-lived authentication token created successfully!"), P2.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, P2.default.createElement(C, null, "Your OAuth token (valid for 1 year):"), P2.default.createElement(gk, null, P2.default.createElement(C, {
        color: "warning"
    }, I.token)), P2.default.createElement(C, {
        dimColor: !0
    }, "Store this token securely. You won't be able to see it again."), P2.default.createElement(C, {
        dimColor: !0
    }, "Use this token by setting: export CLAUDE_CODE_OAUTH_TOKEN=<token>"))), P2.default.createElement(T, {
        paddingLeft: 1,
        flexDirection: "column",
        gap: 1
    }, P()))
}
