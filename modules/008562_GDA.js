var GDA = O(() => {
    o2();
    _g2();
    mZ();
    ez0();
    vg2();
    wi5 = m.strictObject({
        url: m.string().url().describe("The URL to fetch content from"),
        prompt: m.string().describe("The prompt to run on the fetched content")
    }), qi5 = m.object({
        bytes: m.number().describe("Size of the fetched content in bytes"),
        code: m.number().describe("HTTP response code"),
        codeText: m.string().describe("HTTP response code text"),
        result: m.string().describe("Processed result from applying the prompt to the content"),
        durationMs: m.number().describe("Time taken to fetch and process the content"),
        url: m.string().describe("The URL that was fetched")
    });
    $D = {
        name: VI,
        async description(A) {
            let {
                url: Q
            } = A;
            try {
                return `Claude wants to fetch content from ${new URL(Q).hostname}`
            } catch {
                return "Claude wants to fetch content from this URL"
            }
        },
        userFacingName() {
            return "Fetch"
        },
        getToolUseSummary: yg2,
        isEnabled() {
            return !0
        },
        inputSchema: wi5,
        outputSchema: qi5,
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !0
        },
        async checkPermissions(A, Q) {
            let G = (await Q.getAppState()).toolPermissionContext;
            try {
                let {
                    url: I
                } = A, W = new URL(I), K = W.hostname, V = W.pathname;
                for (let H of RI1)
                    if (H.includes("/")) {
                        let [D, ...F] = H.split("/"), E = "/" + F.join("/");
                        if (K === D && V.startsWith(E)) return {
                            behavior: "allow",
                            updatedInput: A,
                            decisionReason: {
                                type: "other",
                                reason: "Preapproved host and path"
                            }
                        }
                    } else if (K === H) return {
                    behavior: "allow",
                    updatedInput: A,
                    decisionReason: {
                        type: "other",
                        reason: "Preapproved host"
                    }
                }
            } catch {}
            let Z = Ni5(A),
                Y = ES(G, $D, "deny").get(Z);
            if (Y) return {
                behavior: "deny",
                message: `${$D.name} denied access to ${Z}.`,
                decisionReason: {
                    type: "rule",
                    rule: Y
                }
            };
            let J = ES(G, $D, "ask").get(Z);
            if (J) return {
                behavior: "ask",
                message: `Claude requested permissions to use ${$D.name}, but you haven't granted it yet.`,
                decisionReason: {
                    type: "rule",
                    rule: J
                }
            };
            let X = ES(G, $D, "allow").get(Z);
            if (X) return {
                behavior: "allow",
                updatedInput: A,
                decisionReason: {
                    type: "rule",
                    rule: X
                }
            };
            return {
                behavior: "ask",
                message: `Claude requested permissions to use ${$D.name}, but you haven't granted it yet.`
            }
        },
        async prompt() {
            return ZzB
        },
        async validateInput(A) {
            let {
                url: Q
            } = A;
            try {
                new URL(Q)
            } catch {
                return {
                    result: !1,
                    message: `Error: Invalid URL "${Q}". The URL provided could not be parsed.`,
                    meta: {
                        reason: "invalid_url"
                    },
                    errorCode: 1
                }
            }
            return {
                result: !0
            }
        },
        renderToolUseMessage: jg2,
        renderToolUseRejectedMessage: Tg2,
        renderToolUseErrorMessage: Pg2,
        renderToolUseProgressMessage: Sg2,
        renderToolResultMessage: xg2,
        async call({
            url: A,
            prompt: Q
        }, {
            abortController: B,
            options: {
                isNonInteractiveSession: G
            }
        }) {
            let Z = Date.now(),
                Y = await Mg2(A, B);
            if ("type" in Y && Y.type === "redirect") {
                let F = Y.statusCode === 301 ? "Moved Permanently" : Y.statusCode === 308 ? "Permanent Redirect" : Y.statusCode === 307 ? "Temporary Redirect" : "Found",
                    E = `REDIRECT DETECTED: The URL redirects to a different host.

Original URL: ${Y.originalUrl}
Redirect URL: ${Y.redirectUrl}
Status: ${Y.statusCode} ${F}

To complete your request, I need to fetch content from the redirected URL. Please use WebFetch again with these parameters:
- url: "${Y.redirectUrl}"
- prompt: "${Q}"`;
                return {
                    data: {
                        bytes: Buffer.byteLength(E),
                        code: Y.statusCode,
                        codeText: F,
                        result: E,
                        durationMs: Date.now() - Z,
                        url: A
                    }
                }
            }
            let {
                content: J,
                bytes: X,
                code: I,
                codeText: W,
                contentType: K
            } = Y, V = Lg2(A), H;
            if (V && K.includes("text/markdown") && J.length < _I1) H = J;
            else H = await Rg2(Q, J, B.signal, G, V);
            return {
                data: {
                    bytes: X,
                    code: I,
                    codeText: W,
                    result: H,
                    durationMs: Date.now() - Z,
                    url: A
                }
            }
        },
        mapToolResultToToolResultBlockParam({
            result: A
        }, Q) {
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: A
            }
        }
    }
});

