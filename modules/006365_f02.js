async function f02(A, Q, B, G) {
    b02(A, Q), n("tengu_mcp_oauth_flow_start", {
        isOAuthFlow: !0
    });
    let Z = await xe3(),
        Y = k02(Z);
    QQ(A, `Using redirect port: ${Z}`);
    let J = new cBA(A, Q, Y, !0);
    try {
        let D = await $TA(Q.url);
        if (D) J.setMetadata(D), QQ(A, `Fetched OAuth metadata with scope: ${h50(D)||"NONE"}`)
    } catch (D) {
        QQ(A, `Failed to fetch OAuth metadata: ${D instanceof Error?D.message:String(D)}`)
    }
    let X, I = await J.state(),
        W = null,
        K = null,
        V = () => {
            if (W) W.close(), W = null;
            if (K) clearTimeout(K), K = null;
            QQ(A, "MCP OAuth server cleaned up")
        },
        H = await new Promise((D, F) => {
            if (G) {
                let E = () => {
                    V(), F(new E31)
                };
                if (G.aborted) {
                    E();
                    return
                }
                G.addEventListener("abort", E)
            }
            W = k50((E, z) => {
                let $ = _e3(E.url || "", !0);
                if ($.pathname === "/callback") {
                    let L = $.query.code,
                        N = $.query.state,
                        M = $.query.error,
                        R = $.query.error_description,
                        j = $.query.error_uri;
                    if (!M && N !== I) {
                        z.writeHead(400, {
                            "Content-Type": "text/html"
                        }), z.end("<h1>Authentication Error</h1><p>Invalid state parameter. Please try again.</p><p>You can close this window.</p>"), V(), F(Error("OAuth state mismatch - possible CSRF attack"));
                        return
                    }
                    if (M) {
                        z.writeHead(200, {
                            "Content-Type": "text/html"
                        });
                        let P = b50.default(String(M)),
                            b = R ? b50.default(String(R)) : "";
                        z.end(`<h1>Authentication Error</h1><p>${P}: ${b}</p><p>You can close this window.</p>`), V();
                        let S = `OAuth error: ${M}`;
                        if (R) S += ` - ${R}`;
                        if (j) S += ` (See: ${j})`;
                        F(Error(S));
                        return
                    }
                    if (L) z.writeHead(200, {
                        "Content-Type": "text/html"
                    }), z.end("<h1>Authentication Successful</h1><p>You can close this window. Return to Claude Code.</p>"), V(), D(L)
                }
            }), W.listen(Z, async () => {
                try {
                    QQ(A, "Starting SDK auth"), QQ(A, `Server URL: ${Q.url}`);
                    let E = await NR(J, {
                        serverUrl: Q.url
                    });
                    if (QQ(A, `Initial auth result: ${E}`), X = J.authorizationUrl, X) B(X);
                    if (E !== "REDIRECT") QQ(A, `Unexpected auth result, expected REDIRECT: ${E}`)
                } catch (E) {
                    QQ(A, `SDK auth error: ${E}`), V(), F(E)
                }
            }), K = setTimeout(() => {
                V(), F(Error("Authentication timeout"))
            }, 300000)
        });
    try {
        QQ(A, "Completing auth flow with authorization code");
        let D = await NR(J, {
            serverUrl: Q.url,
            authorizationCode: H
        });
        if (QQ(A, `Auth result: ${D}`), D === "AUTHORIZED") {
            let F = await J.tokens();
            if (QQ(A, `Tokens after auth: ${F?"Present":"Missing"}`), F) QQ(A, `Token access_token length: ${F.access_token?.length}`), QQ(A, `Token expires_in: ${F.expires_in}`);
            n("tengu_mcp_oauth_flow_success", {})
        } else throw Error("Unexpected auth result: " + D)
    } catch (D) {
        if (QQ(A, `Error during auth completion: ${D}`), SQ.isAxiosError(D)) try {
            let F = E81.parse(D.response?.data);
            if (F.error === "invalid_client" && F.error_description?.includes("Client not found")) {
                let E = tq(),
                    z = E.read() || {},
                    $ = pBA(A, Q);
                if (z.mcpOAuth?.[$]) delete z.mcpOAuth[$].clientId, delete z.mcpOAuth[$].clientSecret, E.update(z)
            }
        } catch {}
        throw n("tengu_mcp_oauth_flow_error", {}), D
    }
}
