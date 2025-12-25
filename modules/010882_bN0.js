function bN0({
    server: A,
    serverToolsCount: Q,
    onViewTools: B,
    onCancel: G,
    onComplete: Z
}) {
    let [Y] = A2(), J = xQ(), [X, I] = X2.default.useState(!1), [W, K] = X2.default.useState(null), [V, H] = LQ(), [D, F] = X2.default.useState(null), [E, z] = X2.useState(!1), [$, L] = X2.useState(null), [N, M] = X2.useState(!1), [R, j] = X2.useState(null), [P, b] = X2.useState(!1), [S, u] = X2.useState(null), [g, s] = X2.useState(!1), c = zDA(), v = X2.default.useCallback(async () => {
        M(!1), j(null), z(!0);
        try {
            let EA = await c(A.name);
            if (EA.client.type === "connected") Z?.(`Authentication successful. Connected to ${A.name}.`);
            else if (EA.client.type === "needs-auth") Z?.("Authentication successful, but server still requires authentication. You may need to manually restart Claude Code.");
            else Z?.("Authentication successful, but server reconnection failed. You may need to manually restart Claude Code for the changes to take effect.")
        } catch (EA) {
            Z?.(jbA(EA, A.name))
        } finally {
            z(!1)
        }
    }, [c, A.name, Z]), d = X2.default.useCallback(async () => {
        await Lm(A.name, {
            ...A.config,
            scope: A.scope
        }), H((EA) => {
            let xA = EA.mcp.clients.map((WA) => WA.name === A.name ? {
                    ...WA,
                    type: "needs-auth"
                } : WA),
                DA = yN0(EA.mcp.tools, A.name),
                mA = vN0(EA.mcp.commands, A.name),
                AA = kN0(EA.mcp.resources, A.name);
            return {
                ...EA,
                mcp: {
                    clients: xA,
                    tools: DA,
                    commands: mA,
                    resources: AA
                }
            }
        }), Z?.(`Disconnected from ${A.name}.`), b(!1), u(null), s(!1)
    }, [A.name, A.config, A.scope, H, Z]);
    x1((EA, xA) => {
        if (xA.escape && X) {
            if ($) $.abort();
            I(!1), F(null), L(null)
        }
        if (xA.escape && N) M(!1), j(null);
        if (xA.return && N) v();
        if (xA.escape && P) b(!1), u(null), s(!1);
        if (xA.return && P)
            if (g) d();
            else {
                let DA = D9(),
                    AA = `${new URL(DA.CLAUDE_AI_AUTHORIZE_URL).origin}/settings/connectors`;
                u(AA), s(!0), F5(AA)
            }
    });
    let e = String(A.name).charAt(0).toUpperCase() + String(A.name).slice(1),
        QA = wH1(V.mcp.commands, A.name).length,
        TA = Gs(),
        wA = X2.default.useCallback(async () => {
            let EA = D9(),
                xA = new URL(EA.CLAUDE_AI_AUTHORIZE_URL).origin,
                mA = Y3()?.organizationUuid,
                AA;
            if (mA && A.config.type === "claudeai-proxy" && A.config.id) {
                let WA = A.config.id.startsWith("mcprs") ? "mcpsrv" + A.config.id.slice(5) : A.config.id;
                AA = `${xA}/api/organizations/${mA}/mcp/start-auth/${WA}`
            } else AA = `${xA}/settings/connectors`;
            j(AA), M(!0), await F5(AA)
        }, [A.config]),
        zA = X2.default.useCallback(() => {
            b(!0)
        }, []),
        SA = X2.default.useCallback(async () => {
            let EA = A.client.type !== "disabled";
            try {
                await TA(A.name), G()
            } catch (xA) {
                Z?.(`Failed to ${EA?"disable":"enable"} MCP server '${A.name}': ${xA instanceof Error?xA.message:String(xA)}`)
            }
        }, [A.client.type, A.name, TA, G, Z]),
        _A = X2.default.useCallback(async () => {
            if (A.config.type === "claudeai-proxy") return;
            I(!0), K(null);
            let EA = new AbortController;
            L(EA);
            try {
                if (A.isAuthenticated && A.config) await g50(A.name, A.config);
                if (A.config) {
                    await f02(A.name, A.config, F, EA.signal), n("tengu_mcp_auth_config_authenticate", {
                        wasAuthenticated: A.isAuthenticated
                    });
                    let xA = await c(A.name);
                    if (xA.client.type === "connected") {
                        let DA = A.isAuthenticated ? `Authentication successful. Reconnected to ${A.name}.` : `Authentication successful. Connected to ${A.name}.`;
                        Z?.(DA)
                    } else if (xA.client.type === "needs-auth") Z?.("Authentication successful, but server still requires authentication. You may need to manually restart Claude Code.");
                    else QQ(A.name, "Reconnection failed after authentication"), Z?.("Authentication successful, but server reconnection failed. You may need to manually restart Claude Code for the changes to take effect.")
                }
            } catch (xA) {
                if (xA instanceof Error && !(xA instanceof E31)) K(xA.message)
            } finally {
                I(!1), L(null)
            }
        }, [A.isAuthenticated, A.config, A.name, Z, c, F]),
        YA = async () => {
            if (A.config.type === "claudeai-proxy") return;
            if (A.config) await g50(A.name, A.config), n("tengu_mcp_auth_config_clear", {}), await Lm(A.name, {
                ...A.config,
                scope: A.scope
            }), H((EA) => {
                let xA = EA.mcp.clients.map((WA) => WA.name === A.name ? {
                        ...WA,
                        type: "failed"
                    } : WA),
                    DA = yN0(EA.mcp.tools, A.name),
                    mA = vN0(EA.mcp.commands, A.name),
                    AA = kN0(EA.mcp.resources, A.name);
                return {
                    ...EA,
                    mcp: {
                        clients: xA,
                        tools: DA,
                        commands: mA,
                        resources: AA
                    }
                }
            }), Z?.(`Authentication cleared for ${A.name}.`)
        };
    if (X) return X2.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1
    }, X2.default.createElement(C, {
        color: "claude"
    }, "Authenticating with ", A.name, "…"), X2.default.createElement(T, null, X2.default.createElement(b9, null), X2.default.createElement(C, null, " A browser window will open for authentication")), D && X2.default.createElement(T, {
        flexDirection: "column"
    }, X2.default.createElement(C, {
        dimColor: !0
    }, "If your browser doesn't open automatically, copy this URL manually:"), X2.default.createElement(X9, {
        url: D
    })), X2.default.createElement(T, {
        marginLeft: 3
    }, X2.default.createElement(C, {
        dimColor: !0
    }, "Return here after authenticating in your browser. Press Esc to go back.")));
    if (E) return X2.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1
    }, X2.default.createElement(C, {
        color: "text"
    }, "Connecting to ", X2.default.createElement(C, {
        bold: !0
    }, A.name), "…"), X2.default.createElement(T, null, X2.default.createElement(b9, null), X2.default.createElement(C, null, " Establishing connection to MCP server")), X2.default.createElement(C, {
        dimColor: !0
    }, "This may take a few moments."));
    let RA = [];
    if (A.client.type === "disabled") RA.push({
        label: "Enable",
        value: "toggle-enabled"
    });
    if (A.client.type === "connected" && Q > 0) RA.push({
        label: "View tools",
        value: "tools"
    });
    if (A.isAuthenticated) RA.push({
        label: "Re-authenticate",
        value: "reauth"
    }), RA.push({
        label: "Clear authentication",
        value: "clear-auth"
    });
    if (!A.isAuthenticated) RA.push({
        label: "Authenticate",
        value: "auth"
    });
    if (A.client.type !== "disabled") {
        if (A.client.type !== "needs-auth") RA.push({
            label: "Reconnect",
            value: "reconnectMcpServer"
        });
        RA.push({
            label: "Disable",
            value: "toggle-enabled"
        })
    }
    if (RA.length === 0) RA.push({
        label: "Back",
        value: "back"
    });
    return X2.default.createElement(X2.default.Fragment, null, X2.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, X2.default.createElement(T, {
        marginBottom: 1
    }, X2.default.createElement(C, {
        bold: !0
    }, e, " MCP Server")), X2.default.createElement(T, {
        flexDirection: "column",
        gap: 0
    }, X2.default.createElement(T, null, X2.default.createElement(C, {
        bold: !0
    }, "Status: "), A.client.type === "disabled" ? X2.default.createElement(C, null, sQ("inactive", Y)(G1.radioOff), " disabled") : A.client.type === "connected" ? X2.default.createElement(C, null, sQ("success", Y)(G1.tick), " connected") : A.client.type === "pending" ? X2.default.createElement(X2.default.Fragment, null, X2.default.createElement(C, {
        dimColor: !0
    }, G1.radioOff), X2.default.createElement(C, null, " connecting…")) : A.client.type === "needs-auth" ? X2.default.createElement(C, null, sQ("warning", Y)(G1.triangleUpOutline), " needs authentication") : X2.default.createElement(C, null, sQ("error", Y)(G1.cross), " failed")), A.transport !== "claudeai-proxy" && X2.default.createElement(T, null, X2.default.createElement(C, {
        bold: !0
    }, "Auth: "), A.isAuthenticated ? X2.default.createElement(C, null, sQ("success", Y)(G1.tick), " authenticated") : X2.default.createElement(C, null, sQ("error", Y)(G1.cross), " not authenticated")), X2.default.createElement(T, null, X2.default.createElement(C, {
        bold: !0
    }, "URL: "), X2.default.createElement(C, {
        dimColor: !0
    }, A.config.url)), X2.default.createElement(T, null, X2.default.createElement(C, {
        bold: !0
    }, "Config location: "), X2.default.createElement(C, {
        dimColor: !0
    }, lL(A.scope))), A.client.type === "connected" && X2.default.createElement($H1, {
        serverToolsCount: Q,
        serverPromptsCount: QA,
        serverResourcesCount: V.mcp.resources[A.name]?.length || 0
    }), A.client.type === "connected" && Q > 0 && X2.default.createElement(T, null, X2.default.createElement(C, {
        bold: !0
    }, "Tools: "), X2.default.createElement(C, {
        dimColor: !0
    }, Q, " tools"))), W && X2.default.createElement(T, {
        marginTop: 1
    }, X2.default.createElement(C, {
        color: "error"
    }, "Error: ", W)), RA.length > 0 && X2.default.createElement(T, {
        marginTop: 1
    }, X2.default.createElement(x0, {
        options: RA,
        onChange: async (EA) => {
            switch (EA) {
                case "tools":
                    B();
                    break;
                case "auth":
                case "reauth":
                    await _A();
                    break;
                case "clear-auth":
                    await YA();
                    break;
                case "claudeai-auth":
                    await wA();
                    break;
                case "claudeai-clear-auth":
                    zA();
                    break;
                case "reconnectMcpServer":
                    z(!0);
                    try {
                        let xA = await c(A.name),
                            {
                                message: DA
                            } = UH1(xA, A.name);
                        Z?.(DA)
                    } catch (xA) {
                        Z?.(jbA(xA, A.name))
                    } finally {
                        z(!1)
                    }
                    break;
                case "toggle-enabled":
                    await SA();
                    break;
                case "back":
                    G();
                    break
            }
        },
        onCancel: G
    }))), X2.default.createElement(T, {
        marginLeft: 3
    }, X2.default.createElement(C, {
        dimColor: !0
    }, J.pending ? X2.default.createElement(X2.default.Fragment, null, "Press ", J.keyName, " again to exit") : X2.default.createElement(X2.default.Fragment, null, "Esc to go back"))))
}
