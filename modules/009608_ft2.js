function ft2(A, Q, B, G, Z, Y, J) {
    let X = J !== void 0 ? Date.now() - J : void 0;
    switch (Y.type) {
        case "user":
            n(Y.permanent ? "tengu_tool_use_granted_in_prompt_permanent" : "tengu_tool_use_granted_in_prompt_temporary", {
                messageID: G,
                toolName: A.name,
                sandboxEnabled: _B.isSandboxingEnabled(),
                ...X !== void 0 && {
                    waiting_for_user_permission_ms: X
                }
            });
            break;
        case "hook":
            n("tengu_tool_use_granted_by_permission_hook", {
                messageID: G,
                toolName: A.name,
                sandboxEnabled: _B.isSandboxingEnabled(),
                permanent: Y.permanent ?? !1,
                ...X !== void 0 && {
                    waiting_for_user_permission_ms: X
                }
            });
            break
    }
    let I = e17(Y);
    if (mK1(A.name)) {
        let W = pK1(A, Q, "accept", I);
        TEA()?.add(1, W)
    }
    dK1(B, Z, "accept", I), cK1(A.name, "accept", I)
}

