async function wK7(A, Q, B, G, Z, Y, J, X, I, W) {
    if (B) {
        G.enqueue({
            type: "control_response",
            response: {
                subtype: "error",
                error: "Already initialized",
                request_id: Q,
                pending_permission_requests: J.getPendingPermissionRequests()
            }
        });
        return
    }
    if (A.systemPrompt !== void 0) I.systemPrompt = A.systemPrompt;
    if (A.appendSystemPrompt !== void 0) I.appendSystemPrompt = A.appendSystemPrompt;
    if (A.agents) {
        let F = WX1(A.agents, "flagSettings");
        W.push(...F)
    }
    let V = zQ()?.outputStyle || qD,
        H = await d4A(t1()),
        D = JsA();
    if (A.hooks) {
        let F = {};
        for (let [E, z] of Object.entries(A.hooks)) F[E] = z.map(($) => {
            let L = $.hookCallbackIds.map((N) => {
                return J.createHookCallback(N, $.timeout)
            });
            return {
                matcher: $.matcher,
                hooks: L
            }
        });
        lhA(F)
    }
    if (A.jsonSchema) WP0(A.jsonSchema);
    if (G.enqueue({
            type: "control_response",
            response: {
                subtype: "success",
                request_id: Q,
                response: {
                    commands: Z.map((F) => ({
                        name: F.userFacingName(),
                        description: F.description,
                        argumentHint: F.argumentHint || ""
                    })),
                    output_style: V,
                    available_output_styles: Object.keys(H),
                    models: Y,
                    account: {
                        email: D?.email,
                        organization: D?.organization,
                        subscriptionType: D?.subscription,
                        tokenSource: D?.tokenSource,
                        apiKeySource: D?.apiKeySource
                    }
                }
            }
        }), X) {
        let E = iE.getInstance().getStatus();
        if (E) G.enqueue({
            type: "auth_status",
            isAuthenticating: E.isAuthenticating,
            output: E.output,
            error: E.error,
            uuid: eD1(),
            session_id: h0()
        })
    }
}
